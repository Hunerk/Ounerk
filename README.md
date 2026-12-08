# Ounerk OCI 云管理面板

**Ounerk** 是独立的 Oracle Cloud Infrastructure（OCI）管理面板，部署在自己的 Cloudflare Workers + D1 中。OCI 请求只使用 Oracle 官方 API Key 签名，不使用 Oracle 控制台网页登录、Cookie、MFA 代填或浏览器自动化。

## 功能

- **多账号**：多 OCI Profile、Region、Compartment 管理，API Key 私钥独立加密保存。
- **实例**：实例列表与详情、创建、启动、停止、重启、规格调整、终止（默认保留启动卷）、批量创建任务。
- **启动参数**：镜像、Shape、可用域、子网、CPU、内存、启动卷容量和 SSH 公钥。
- **网络**：VCN、子网、安全列表、VNIC 挂载、VNIC 信息、私网 IP、公网 IPv4、IPv6。
- **公网 IP**：临时 IPv4 更换、预留 IPv4 申请/绑定/释放、OCI 官方 CIDR 范围过滤、失败后退避重试。
- **存储**：启动卷/数据卷查询、数据卷挂载/卸载、容量与 VPU 调整。
- **租户与权限**：租户信息、Region 订阅、Compartment、Shape/配额查询、IAM 用户查询/创建/修改/删除。
- **串行控制台**：OCI 串行控制台连接的创建、查询和删除。
- **自动任务**：实例创建、批量创建、换 IPv4、换 IPv6、规格调整；Cloudflare Cron 每分钟调度，容量不足和临时错误自动退避重试，任务有状态与日志。
- **流量与费用**：OCI Monitoring 流量统计、Usage API 费用查询、实例停机通知/保活、流量阈值提醒或自动停止。
- **对象存储**：Namespace、Bucket、对象列表；Bucket 创建/删除；对象上传、下载和删除（单次上传上限 4 MB）。
- **DNS 与通知**：Cloudflare DNS Zone/记录 CRUD、换 IP 后同步 A/AAAA 记录；Telegram 通知。
- **域名监控**：RDAP 域名到期与证书到期检查，按 30/14/7/1 天提醒。
- **安全与备份**：面板 TOTP 双重验证、CSRF、HttpOnly/Secure 会话、登录失败限流、操作审计、加密配置备份/恢复。

自动任务按容量错误与临时错误进行退避重试，不会无限高频请求 OCI。自动流量停止功能必须由用户显式创建对应规则。

## 安全设计

- 不收集 Oracle 登录密码、Oracle MFA 验证码、Cookie 或浏览器会话。
- 只使用 OCI 官方 API Key 签名。私钥在 Worker 内解密后签名，D1 只保存 AES-256-GCM 密文。
- 面板密码、会话密钥和私钥加密密钥必须配置为 **Cloudflare Worker Secrets**，不能配置为普通 Variables。
- `SESSION_SECRET` 与 `KEY_ENCRYPTION_SECRET` 必须是两个不同的随机值，各至少 32 字节。
- 终止实例、释放 IP、删除卷、删除网络和 IAM 用户均有显式确认保护。
- 不使用 `manage all-resources`；OCI IAM 权限应按实际功能、目标 Compartment 最小化授予。

这些措施能降低凭据泄露和误操作风险，但不能保证 Oracle 永不暂停账号或回收资源。账号状态、免费资源政策和容量回收由 Oracle 决定。

## 当前 Cloudflare 部署

- GitHub：<https://github.com/Hunerk/Ounerk>
- Worker：`ounerk`
- 访问地址：<https://ounerk.njinji007.workers.dev>
- D1：`Ounerk`
- D1 ID：`a8401e63-9c0f-41f9-8015-17ee260f7738`
- Cron：每分钟执行任务调度与监控检查。

本仓库已经绑定专用 D1。不要在当前 Cloudflare 账号重复创建数据库，也不要修改 `wrangler.toml` 中的数据库 ID。将仓库 Fork 到另一个 Cloudflare 账号时，才需要新建 D1 并替换 ID。

## 本地部署 / 更新

需要 Node.js 20+、npm 和 Cloudflare 账号。

```bash
git clone https://github.com/Hunerk/Ounerk.git
cd Ounerk
npm install
npx wrangler login
npm run deploy
```

`npm run deploy` 会应用 `migrations/` 中的 D1 迁移并部署 Worker。

### Worker Secrets

分别生成两条互不相同的随机密钥：

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

然后设置三个 Worker Secrets：

```bash
npx wrangler secret put PANEL_PASSWORD
npx wrangler secret put SESSION_SECRET
npx wrangler secret put KEY_ENCRYPTION_SECRET
```

按提示分别输入：
- `PANEL_PASSWORD`：面板登录密码。
- `SESSION_SECRET`：第一条随机值。
- `KEY_ENCRYPTION_SECRET`：第二条随机值。

**必须使用 Secrets，不是 Settings → Variables 里的普通变量。** `KEY_ENCRYPTION_SECRET` 一旦更换，旧的 OCI 私钥密文将无法解密；更换前先导出备份，并确保旧密钥仍可恢复。

不要把密钥写入 GitHub、`.env`、`.dev.vars` 或公开日志。

## OCI API Key 配置

1. 在 Oracle Cloud 创建专用 IAM 用户和用户组。
2. 在该用户的 API Keys 页面添加 API Key，下载 PEM 私钥并记下 Fingerprint。
3. 记录 Tenancy OCID、User OCID、Fingerprint、Region 和目标 Compartment OCID。
4. 登录 Ounerk，在 OCI Profile 管理中新增账号，填写这些信息和 PEM 私钥。
5. 点击“测试所选账号”，认证成功后即可使用 OCI 管理功能。

不要把 OCI 私钥发给任何人，也不要提交到 GitHub。

## IAM 最小权限建议

实例查询和电源操作可使用较窄的权限。创建、规格调整、终止、网络、卷、IAM、配额等功能需要各自对应权限。建议只授权目标 Compartment，并按需添加规则，例如：

```text
Allow group OunerkGroup to inspect instances in compartment <你的Compartment名称>
Allow group OunerkGroup to use instances in compartment <你的Compartment名称>
```

以上仅是实例查看/电源操作示例，不覆盖创建、终止、网络、卷或 IAM 管理。请按实际启用的 OCI 资源类型补充规则；不要授予 `manage all-resources`。

## 外部集成

- **Cloudflare DNS**：创建 API Token，授予目标 Zone 的 Zone Read 与 DNS Edit 权限；在面板“Cloudflare DNS / Telegram 通知”中填写，Token 会使用 `KEY_ENCRYPTION_SECRET` 加密保存。
- **Telegram**：创建 Bot 并取得 Bot Token 和接收消息的 Chat ID；填写后可测试通知。任务完成、实例异常、流量阈值和域名/证书到期会按规则通知。
- **TOTP**：登录后在“面板双重验证”生成密钥，添加到验证器，再输入 6 位动态码启用。启用后登录必须输入动态码。

## 数据、备份与密钥轮换

- D1 保存登录会话、审计、任务、监控规则、加密后的 OCI Profile 和集成密钥。
- “备份/恢复”导出的是加密数据。恢复时必须使用原来的 `KEY_ENCRYPTION_SECRET`。
- 丢失 `KEY_ENCRYPTION_SECRET` 后，已存储的 OCI 私钥和集成密钥无法解密。
- 如果怀疑 OCI API Key 泄露，应立即在 OCI 撤销该 API Key；如果怀疑 Cloudflare 账号或 Worker 泄露，应轮换面板密码和 Worker Secrets。

## 功能边界

Ounerk 专注 OCI 云资源管理，不包含网页 SSH、Cloud Shell、其他云厂商管理或 Oracle 控制台自动登录。OCI 串行控制台连接管理不等同于网页 SSH 终端。OCI API 的具体可用性仍取决于租户权限、区域、容量、资源状态和 Oracle 服务端限制。
