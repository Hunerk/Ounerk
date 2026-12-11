# Ounerk

Oracle Cloud（OCI）无服务器管理面板：一个 Cloudflare Worker + D1 数据库 + 静态前端，没有服务器、没有 Docker。

在浏览器里完成：多账号管理、抢机/换 IP 任务、实例与网络与存储管理、流量与费用统计、IAM、对象存储、Cloudflare DNS 联动、**网页 SSH / SFTP**、**VNC / 串行控制台**、监控与 Telegram 通知。

> 功能与部署方式对标 `oci-helper-serverless`，代码为独立实现（TypeScript 后端 + 无构建步骤的原生 ES Module 前端）。

## 功能

| 模块 | 说明 |
| --- | --- |
| OCI 账号 | 多账号、API 私钥 AES-256-GCM 加密入库；测试连通性；**克隆到其他已订阅区域**；选择默认区间；套餐类型标记 |
| 实例 | 列表（含公网 IPv4 / 内网 / IPv6）、开关机/重启/强制重启、重命名、调整规格、终止（需输入名称确认）、网卡 VNIC 增删 |
| 创建实例 | 按系统/Shape 筛选镜像；Flex 规格 OCPU/内存；启动卷大小；SSH 公钥（可一键生成 Ed25519/RSA 密钥对）；**root 密码（cloud-init）**；IPv6；**一键自动创建 VCN + 子网 + 网关** |
| 抢机任务 | Cron 每分钟调度，容量不足（Out of host capacity）按设定间隔稳定重试，间隔 ≤30 秒时每分钟尝试 2 次；成功后 Telegram 通知；支持暂停/继续/立即执行/实时日志 |
| 换 IP | 立即换 / 循环任务直到命中目标 CIDR；可绑定预留 IP；换成功后自动更新 Cloudflare DNS 记录；IPv6 开关 |
| 网络 | VCN / 子网 / 安全列表规则编辑；**一键放行所有端口**（二次确认） |
| 存储 | 启动卷与块存储卷调整容量/性能、挂载/分离、删除 |
| 预留 IP | 创建、绑定到实例、删除 |
| 统计 | **流量**：按区域/区间/实例/VNIC 筛选，1 分钟~1 天间隔趋势图、出站/入站/峰值/平均速率、本月 10 TB 出站额度进度与月底预测、按网卡明细、CSV 导出；**费用**：按服务/SKU/区间/资源/区域汇总，按天/按月/区间汇总，费用或用量，堆叠趋势图、占比明细、CSV 导出；服务限额/配额查询 |
| 租户 / IAM | 区域订阅、用户增删、重置密码、清除 MFA、API Key 管理、解除锁定 |
| 对象存储 | Bucket / 对象管理，上传（≤4 MB）/下载/删除 |
| **网页 SSH / SFTP** | xterm.js 终端；文件浏览、上传、下载、在线编辑、重命名、递归删除；凭据加密保存；**主机指纹首次记录、变化即拒绝** |
| **VNC / 串行控制台** | 通过 OCI Instance Console Connection（SSH 套 SSH）连接实例屏幕/串口，noVNC + xterm.js；一次性 RSA 密钥，会话 30 分钟自动清理 |
| Cloudflare DNS | Zone / 记录增删改 |
| 监控 | 实例停机提醒/自动开机、月流量阈值、域名与证书到期 |
| 安全 | 面板密码 + 可选 TOTP；HttpOnly 会话 Cookie + CSRF；登录限速；WebSocket 严格校验 Origin；高危操作二次确认；操作审计日志；备份导出/恢复 |

## 部署

需要：Cloudflare 账号（免费即可）、Node.js 22+。

### 方式一：命令行（推荐）

```bash
git clone https://github.com/Hunerk/Ounerk.git && cd Ounerk
npm install                              # 会自动给 ssh2 打 Workers 兼容补丁（postinstall）
npx wrangler d1 create Ounerk            # 记下输出的 database_id，写入 wrangler.toml 的 [[d1_databases]]
npx wrangler secret put KEY_ENCRYPTION_SECRET    # 必填：任意随机字符串（建议足够长）；务必备份
# 以下两项可选，见下方「三个 Secret」：
npx wrangler secret put PANEL_PASSWORD           # 可选：不设置则自动生成初始密码（见下）
npx wrangler secret put SESSION_SECRET           # 可选：不设置则由面板密码自动派生
npx wrangler deploy
```

**不需要手动执行数据库迁移**：Worker 首次收到请求时会自动 `CREATE TABLE IF NOT EXISTS`。
随机字符串可用 `openssl rand -hex 32` 生成。

### 部署后必做

1. **设置 `KEY_ENCRYPTION_SECRET`（必填）**：未设置时所有 API 返回 503。它用于加密已录入的敏感配置（OCI 私钥、SSH 凭据等），经 HKDF 派生 AES-256 密钥。**设置后请勿随意更改：改后已录入的敏感配置将无法解密，需重新添加**；请离线备份该值。
2. **获取并修改初始面板密码**：未设置 `PANEL_PASSWORD` 时，Worker 首次运行会自动生成随机初始密码并输出到 Worker 日志（Cloudflare 控制台 → Workers → ounerk → Logs，搜索「初始面板密码」）。用它登录后，请尽快在「系统设置 → 安全」中修改面板密码。
3. **按需设置 `SESSION_SECRET`（可选）**：任意随机字符串即可，无长度要求；未设置时自动由有效面板密码派生（登录限流哈希保持稳定）。

### 方式二：Cloudflare 控制台连接 Git 仓库

Workers & Pages → Create → Import a repository，选择本仓库。Build command 留空，Deploy command 为 `npx wrangler deploy`。
然后在 Settings → Variables and Secrets 以 **Secret** 类型添加 `KEY_ENCRYPTION_SECRET`（必填），`PANEL_PASSWORD`、`SESSION_SECRET` 可选（见下），并确认 D1 绑定 `DB` 指向你的数据库。

### 方式三：Deploy to Cloudflare 按钮（仓库为公开时可用）

`https://deploy.workers.cloudflare.com/?url=<你的仓库地址>`。向导会按 `wrangler.toml` 创建 Worker、D1、Durable Object，并提示填写 Secrets。

### 三个 Secret

| 名称 | 是否必填 | 作用 | 注意 |
| --- | --- | --- | --- |
| `KEY_ENCRYPTION_SECRET` | **必填** | 经 HKDF 派生密钥，加密 OCI 私钥、SSH 凭据等敏感配置 | 任意随机字符串（建议足够长）；未设置时所有 API 返回 503；**更换后已录入的敏感配置无法解密，需重新添加**，请离线备份 |
| `PANEL_PASSWORD` | 可选 | 面板登录密码 | 设置后以它为准（只能在 Cloudflare 修改）；未设置时自动生成随机初始密码输出到 Worker 日志，可在「系统设置 → 安全」修改。**修改面板密码后所有会话立即失效，需重新登录** |
| `SESSION_SECRET` | 可选 | 登录限流的 IP 哈希材料 | 任意随机字符串，无长度要求；未设置时由有效面板密码自动派生 |

三项之间没有长度下限，也没有「必须互不相同」的限制。`GET /api/health` 可查看三项的配置状态与来源（不返回任何密钥值）。

## 首次使用

1. 打开 `https://ounerk.<你的子域>.workers.dev`，用面板密码登录（未设置 `PANEL_PASSWORD` 时，初始密码在 Worker 日志中，见上方「部署后必做」）。
2. 若用的是自动生成的初始密码，先到「系统设置 → 安全」修改面板密码（修改后所有会话失效，需重新登录）。
3. 「OCI 账号」→ 添加：Tenancy / User OCID、API Key 指纹、Region、未加密的 PEM 私钥（OCI 控制台 → 用户设置 → API 密钥 → 添加，下载私钥）。点「测试」。
4. 「设置」里建议立刻启用 TOTP，并按需配置 Telegram（通知）与 Cloudflare Token（DNS）。
5. 「实例」→ 创建实例（立即创建，或选“抢机任务”）。

## 运行限制与已知事项（请阅读）

- **网页 SSH/SFTP/VNC 使用 Durable Object 与 `ssh2`**。运行于 Cloudflare 的出站 TCP，目标主机的 22 端口必须能被公网访问（安全列表/防火墙放行）。不能连接内网地址，也不能连接 Cloudflare 自己的 IP。
- 免费计划下 Worker 的 CPU 时间很短，SSH 握手这类加密运算较重；Durable Object 的 CPU 额度较宽松，因此隧道放在 DO 中。若仍遇到 1102（CPU 超限）等错误，请升级到 Workers Paid。
- SSH 只协商 AES 系列加密（`chacha20-poly1305` 在 Workers 中依赖 WASM，已禁用）；私钥支持 OpenSSH / PEM(RSA) / PKCS#8（RSA、Ed25519）格式，暂不支持带口令的 ECDSA PKCS#8。
- SFTP 单文件上传/下载上限 25 MB（在线查看 1 MB）；对象存储上传上限 4 MB。大文件请用 `scp`/`rsync`。
- VNC/串行控制台需要实例处于 RUNNING；OCI 对每个实例的控制台连接数有限，面板会在 30 分钟后清理自己创建的连接。
- Cron 最小粒度 1 分钟。
- 流量统计依赖 OCI Monitoring 指标，存在数分钟延迟。
- 本项目会对你的 OCI 账号执行真实的创建/删除/变更操作，请使用权限最小化的 API 用户。

## 安全说明

见 [SECURITY.md](SECURITY.md)。要点：所有机密都是 Worker Secret 或加密后入库；SSH 主机指纹采用首次信任（TOFU）；放行全部端口、终止实例、删除卷等操作需二次确认。

## 目录结构

```
src/index.ts         入口：鉴权、路由分发、Cron
src/oci-features.ts  OCI 请求签名与大部分 OCI/CF/备份/监控接口
src/launch.ts        开机请求构建（cloud-init root 密码等）
src/extras.ts        实例总览、镜像筛选、自动建网络、放行全部端口、IAM 操作、日志、工具
src/ssh.ts           SSH 连接管理 + SFTP + SshTunnel Durable Object
src/vnc.ts           控制台连接 + VncTunnel Durable Object
src/tunnel.ts        cloudflare:sockets → ssh2 适配、主机指纹校验
src/keys.ts          密钥生成与 PKCS#8 → ssh2 可读格式转换
src/schema*.ts       自动建表（由 migrations/*.sql 生成：npm run schema）
public/              前端（原生 ES Module，无需构建）；vendor/ 为 xterm.js 与 noVNC
migrations/          D1 表结构
scripts/             ssh2 兼容补丁、schema 生成
```

## 本地开发

```bash
npm install
cp .dev.vars.example .dev.vars   # 或手写 PANEL_PASSWORD / SESSION_SECRET / KEY_ENCRYPTION_SECRET
npm run dev                      # http://127.0.0.1:8787
npm run typecheck
```

修改 `migrations/*.sql` 后运行 `npm run schema` 重新生成内嵌建表语句。

## 升级

拉取最新代码后 `npx wrangler deploy`。表结构变更会在下次请求时自动补齐（只会新增表/索引，不会删除数据）。

## 许可与致谢

xterm.js（MIT）、noVNC（MPL-2.0）以原样放在 `public/vendor/`。灵感来自 `oci-helper` 与 `oci-helper-serverless`，本仓库代码为独立实现。
