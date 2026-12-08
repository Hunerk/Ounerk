interface Env {
  DB: D1Database;
  PANEL_PASSWORD: string;
  SESSION_SECRET: string;
  APP_ENV?: string;
}

const SESSION_TTL_SECONDS = 8 * 60 * 60;
const LOGIN_WINDOW_SECONDS = 15 * 60;
const LOGIN_MAX_ATTEMPTS = 8;
const LOGIN_BLOCK_SECONDS = 15 * 60;

function json(data: unknown, status = 200, headers: HeadersInit = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
}

function cookieValue(request: Request, name: string): string | null {
  const cookie = request.headers.get("Cookie") ?? "";
  for (const part of cookie.split(";")) {
    const index = part.indexOf("=");
    if (index < 0) continue;
    if (part.slice(0, index).trim() === name) return decodeURIComponent(part.slice(index + 1).trim());
  }
  return null;
}

function randomToken(bytes = 32): string {
  const data = new Uint8Array(bytes);
  crypto.getRandomValues(data);
  return Array.from(data, (v) => v.toString(16).padStart(2, "0")).join("");
}

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (v) => v.toString(16).padStart(2, "0")).join("");
}

function constantTimeEqual(a: string, b: string): boolean {
  const length = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < length; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

async function clientKey(request: Request, secret: string): Promise<string> {
  const address = request.headers.get("CF-Connecting-IP") ?? "unknown";
  return sha256(secret + ":" + address);
}

async function isRateLimited(request: Request, env: Env): Promise<boolean> {
  const now = Math.floor(Date.now() / 1000);
  const key = await clientKey(request, env.SESSION_SECRET);
  const row = await env.DB.prepare("SELECT window_started_at, attempts, blocked_until FROM login_limits WHERE ip_hash = ?")
    .bind(key).first<{ window_started_at: number; attempts: number; blocked_until: number }>();

  if (row?.blocked_until && row.blocked_until > now) return true;
  if (!row || now - row.window_started_at >= LOGIN_WINDOW_SECONDS) {
    await env.DB.prepare(
      "INSERT INTO login_limits (ip_hash, window_started_at, attempts, blocked_until) VALUES (?, ?, 0, 0) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at = excluded.window_started_at, attempts = 0, blocked_until = 0",
    ).bind(key, now).run();
    return false;
  }
  return row.attempts >= LOGIN_MAX_ATTEMPTS;
}

async function recordFailedLogin(request: Request, env: Env): Promise<void> {
  const now = Math.floor(Date.now() / 1000);
  const key = await clientKey(request, env.SESSION_SECRET);
  await env.DB.prepare(
    "INSERT INTO login_limits (ip_hash, window_started_at, attempts, blocked_until) VALUES (?, ?, 1, 0) ON CONFLICT(ip_hash) DO UPDATE SET attempts = attempts + 1, blocked_until = CASE WHEN attempts + 1 >= ? THEN ? ELSE blocked_until END",
  ).bind(key, now, LOGIN_MAX_ATTEMPTS, now + LOGIN_BLOCK_SECONDS).run();
}

async function clearFailedLogins(request: Request, env: Env): Promise<void> {
  const key = await clientKey(request, env.SESSION_SECRET);
  await env.DB.prepare("DELETE FROM login_limits WHERE ip_hash = ?").bind(key).run();
}

async function getSession(request: Request, env: Env) {
  const token = cookieValue(request, "__Host-ounerk_session");
  if (!token) return null;
  const hash = await sha256(token);
  const now = Math.floor(Date.now() / 1000);
  const session = await env.DB.prepare("SELECT token_hash, csrf_hash, expires_at FROM sessions WHERE token_hash = ? AND expires_at > ?")
    .bind(hash, now).first<{ token_hash: string; csrf_hash: string; expires_at: number }>();
  return session ?? null;
}

function setSessionCookies(session: string, csrf: string): string[] {
  const secure = "; Secure; SameSite=Strict; Path=/";
  return [
    `__Host-ounerk_session=${session}; HttpOnly${secure}; Max-Age=${SESSION_TTL_SECONDS}`,
    `ounerk_csrf=${csrf}${secure}; Max-Age=${SESSION_TTL_SECONDS}`,
  ];
}

function clearSessionCookies(): string[] {
  const secure = "; Secure; SameSite=Strict; Path=/; Max-Age=0";
  return [`__Host-ounerk_session=${secure}; HttpOnly`, `ounerk_csrf=${secure}`];
}

async function requireCsrf(request: Request, session: { csrf_hash: string }): Promise<boolean> {
  const header = request.headers.get("X-CSRF-Token");
  const cookie = cookieValue(request, "ounerk_csrf");
  if (!header || !cookie || !constantTimeEqual(header, cookie)) return false;
  return constantTimeEqual(await sha256(header), session.csrf_hash);
}

async function handle(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  if (request.method === "GET" && url.pathname === "/api/health") {
    return json({ ok: true, name: "Ounerk OCI Manager", status: "security-foundation" });
  }

  if (!env.DB || !env.PANEL_PASSWORD || !env.SESSION_SECRET || env.SESSION_SECRET.length < 32) {
    return json({ error: "Panel authentication is not configured." }, 503);
  }

  if (request.method === "POST" && url.pathname === "/api/auth/login") {
    if (await isRateLimited(request, env)) return json({ error: "Too many attempts. Try again later." }, 429);
    let body: { password?: unknown };
    try { body = await request.json() as { password?: unknown }; } catch { return json({ error: "Invalid request." }, 400); }
    const supplied = typeof body.password === "string" ? body.password : "";
    const matches = constantTimeEqual(await sha256(supplied), await sha256(env.PANEL_PASSWORD));
    if (!matches) {
      await recordFailedLogin(request, env);
      return json({ error: "Invalid credentials." }, 401);
    }

    await clearFailedLogins(request, env);
    const session = randomToken();
    const csrf = randomToken(24);
    const now = Math.floor(Date.now() / 1000);
    await env.DB.prepare("INSERT INTO sessions (token_hash, csrf_hash, created_at, expires_at) VALUES (?, ?, ?, ?)")
      .bind(await sha256(session), await sha256(csrf), now, now + SESSION_TTL_SECONDS).run();
    const headers = new Headers();
    for (const value of setSessionCookies(session, csrf)) headers.append("Set-Cookie", value);
    return json({ ok: true, expiresIn: SESSION_TTL_SECONDS }, 200, headers);
  }

  if (request.method === "GET" && url.pathname === "/api/auth/me") {
    const session = await getSession(request, env);
    return session ? json({ authenticated: true, expiresAt: session.expires_at }) : json({ authenticated: false }, 401);
  }

  if (request.method === "POST" && url.pathname === "/api/auth/logout") {
    const session = await getSession(request, env);
    if (session && !(await requireCsrf(request, session))) return json({ error: "CSRF validation failed." }, 403);
    if (session) await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(session.token_hash).run();
    const headers = new Headers();
    for (const value of clearSessionCookies()) headers.append("Set-Cookie", value);
    return json({ ok: true }, 200, headers);
  }

  return json({ error: "Not found." }, 404);
}

export default {
  fetch(request: Request, env: Env): Promise<Response> {
    return handle(request, env);
  },
};
