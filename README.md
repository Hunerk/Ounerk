# Ounerk OCI 云管理面板

**Ounerk**（Oracle Cloud 云管理面板）部署在你自己的 Cloudflare Workers + D1 中，用于管理 Oracle Cloud Infrastructure（OCI）实例。

> 当前实现：面板登录、加密保存 OCI API Key、OCI 官方签名认证、实例列表与电源操作、实例创建、实例规格调整、实例终止（默认保留启动卷）、镜像/Shape/可用域/VCN/子网/卷/VNIC 资源查询、操作审计。自动抢机、Cloud Shell、SSH 终端、多云管理和 Cloudflare DNS/TG 集成不属于当前版本。

## 安全设计

- **不使用 Oracle 控制台网页登录**：不收集 Oracle 登录密码、MFA 验证码、Cookie 或浏览器会话。
- **只使用 OCI 官方 API 签名**：由 Worker 使用 OCI API 私钥对请求签名。
- **私钥加密存储**：D1 中只保存 AES-256-GCM 密文；加密密钥由 Cloudflare Worker Secret KEY_ENCRYPTION_SECRET 通过 HKDF 派生。
- **独立面板登录**：HttpOnly + Secure + SameSite 会话 Cookie、CSRF 校验、登录失败限流。
- **最小 OCI 权限**：当前功能只需要查看和启停已有实例，推荐仅授予 use instances，不要授予 manage all-resources 或 manage instance-family。
- **没有自动删除**：当前版本没有终止实例功能，也没有自动抢机循环、远程代码加载、上游自动同步或第三方遥测。

这些措施能降低凭据泄露和误操作风险，但不能保证 Oracle 永不暂停账号或回收资源。账号状态、免费资源政策和容量回收由 Oracle 决定。

## Cloudflare 部署方法

需要 Node.js 20+、npm 和一个 Cloudflare 账号。建议在自己的电脑本地部署，不需要把 OCI 私钥放进 GitHub。

### 1. 下载项目

~~~bash
git clone https://github.com/Hunerk/Ounerk.git
cd Ounerk
npm install
npx wrangler login
~~~

### 2. 创建 D1 数据库

~~~bash
npx wrangler d1 create ounerk
~~~

命令会返回一个 database_id。打开项目根目录的 wrangler.toml，把下面这一行：

~~~toml
database_id = "a8401e63-9c0f-41f9-8015-17ee260f7738"
~~~

替换成刚刚创建的真实 ID。不要使用其他项目的数据库 ID。

### 3. 首次部署并初始化数据库

~~~bash
npm run deploy
~~~

该命令会先把 migrations/ 中的表结构应用到远程 D1，再部署 Worker。首次部署时尚未设置登录 Secret，登录接口会暂时返回配置未完成，这是正常的。

### 4. 设置面板安全密钥

先生成两条互不相同的随机密钥：

~~~bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
~~~

分别保存好输出。然后设置三个 Worker Secrets：

~~~bash
npx wrangler secret put PANEL_PASSWORD
npx wrangler secret put SESSION_SECRET
npx wrangler secret put KEY_ENCRYPTION_SECRET
~~~

每条命令执行后，按提示输入对应值。Secret 设置成功后 Cloudflare 会创建新版本并部署：
- PANEL_PASSWORD：你自己设置的高强度面板登录密码。
- SESSION_SECRET：第一条随机密钥。
- KEY_ENCRYPTION_SECRET：第二条随机密钥。**以后更换会导致原来保存的 OCI 私钥无法解密，必须重新录入 OCI 配置。**

不要把这三个值写进 .env、.dev.vars、GitHub 文件或公开日志。

部署完成后，终端会显示 Worker 地址，例如：

~~~text
https://ounerk.<你的 Cloudflare 子域>.workers.dev
~~~

打开地址，使用刚才设置的 PANEL_PASSWORD 登录。

### 5. 创建 OCI API Key 并配置面板

在 Oracle Cloud 控制台：

1. 创建一个专门给 Ounerk 使用的 IAM 用户，并加入单独的用户组。
2. 在该用户的 API Keys 页面添加 API Key，下载 PEM 私钥并记下 Fingerprint。
3. 记录 Tenancy OCID、User OCID、Fingerprint 和目标 Region。
4. 在 Ounerk 面板填写这些信息、目标 Compartment OCID 和 PEM 私钥，点击“加密保存”。
5. 点击“测试 OCI 连接”，认证成功后即可刷新实例列表。

**只使用 API Key，不要向面板输入 Oracle 控制台密码或 MFA 验证码。** OCI 私钥不要发给任何人，也不要提交到 GitHub。

## OCI 最小权限策略

实例列表和电源操作可以使用较窄的实例权限；创建、规格调整和终止需要额外的实例管理权限。仅在确实需要创建/调整/终止时，才按 OCI 官方策略文档授予对应的 manage instance-family 权限。建议策略只限定到放置目标实例的 Compartment：

~~~text
Allow group OunerkGroup to use instances in compartment <你的Compartment名称>
~~~

创建、调整或终止实例时，需要另行评估并授予对应管理权限；不要为了方便直接授予 manage all-resources。

把 OunerkGroup 换成你创建的组名，把 Compartment 名称换成实际名称。此策略允许对已有实例执行实例电源操作，但不授予创建或删除实例的权限。不要为了省事改成 manage all-resources。

如果以后启用创建实例、网络或卷管理，需要根据新增功能单独评估权限，不能直接扩大为全租户管理员权限。

## 数据与密钥

- D1 保存登录会话、登录限流记录和加密后的 OCI 配置。
- OCI 私钥不会通过配置读取接口返回，也不会写入应用日志。
- 请备份并妥善保管 KEY_ENCRYPTION_SECRET。丢失后，已存储的私钥密文无法恢复。
- 如果怀疑 Cloudflare 账号、Worker 或 API Key 泄露，应立即在 OCI 撤销该 API Key，并轮换面板密码及相关 Worker Secrets。

## 更新

从 GitHub 拉取更新后执行：

~~~bash
git pull
npm install
npm run deploy
~~~

本仓库没有配置自动同步其他上游仓库的 GitHub Actions。

## 说明

OCI API 要求请求签名并通过 HTTPS 发送。Oracle 账号是否符合免费层规则、实例是否因容量或政策被回收，不受本项目控制。


## 当前功能边界

- 实例：列表、启动、停止、软重启、创建、规格调整、终止（默认保留启动卷）。
- 资源查询：镜像、Shape、可用域、VCN、子网、启动卷、数据卷、VNIC 挂载。
- 安全：创建实例只接受 SSH 公钥，不提供 root 密码注入；重要实例变更写入 D1 审计记录。
- 当前不包含自动抢机/无限重试、Cloud Shell、网页 SSH、Oracle 网页登录/MFA 代填、多云管理和自动 DNS 修改。不会通过模拟登录、抓取 Cookie 或读取浏览器会话访问 OCI。
- 实例创建可能产生费用；是否成功取决于 OCI 返回结果、IAM 权限、区域容量以及镜像与 Shape 兼容性。
