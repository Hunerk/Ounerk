# Security policy

## Scope

Ounerk manages OCI resources using an OCI API signing key. A compromise of the panel or its Cloudflare account could expose that key or permit resource operations.

## Non-negotiable requirements

1. Never collect Oracle Console passwords, MFA codes, session cookies, recovery codes, or browser profiles.
2. Never send OCI private keys to a third-party API, analytics service, notification bot, or external build service.
3. Encrypt private keys at rest with authenticated encryption (AES-256-GCM) using a secret supplied only through the operator's Cloudflare Worker secrets. Use unique nonces and versioned ciphertext formats.
4. Never log credentials, private keys, authorization headers, signed request headers, or decrypted key material.
5. Verify panel authentication and authorization on every state-changing route. Protect cookie sessions with Secure, HttpOnly, SameSite settings and CSRF defenses.
6. OCI request signing must follow Oracle's documented signing specification. Do not implement Console login or scrape Console pages.
7. Recommend a dedicated OCI IAM user and group with the minimum policies needed for enabled features. Explain each additional permission before requiring it.
8. Destructive actions must require an authenticated, explicit user confirmation. No automated termination or account-level destructive operation.
9. No third-party GitHub Actions, upstream sync, remote scripts, dynamic code loading, or unreviewed dependency install hooks.
10. Security-sensitive changes require review and tests before deployment.

## Operator responsibilities

- Use a dedicated OCI IAM user/API key for Ounerk, not the tenancy administrator's key.
- Keep Cloudflare and GitHub accounts protected with MFA.
- Store Worker secrets only in Cloudflare secrets; never commit them.
- Restrict repository access and review every dependency and deployment change.
- Rotate the OCI API key and Ounerk encryption/authentication secrets if compromise is suspected.

## Disclosure

Report vulnerabilities privately to the repository owner. Do not publish credentials, OCIDs tied to a private tenancy, signed requests, or exploit details in public issues.

## Limitations

These controls reduce the chance and impact of credential compromise. They cannot guarantee that Oracle will not suspend an account, reclaim free-tier capacity, or terminate resources under Oracle's policies.
