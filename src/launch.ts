import { b64e, seal, unseal } from "./oci-features";
import type { AccountConfig, FeatureEnv } from "./oci-features";

export type LaunchPayload = {
  availabilityDomain?: string; faultDomain?: string; shape?: string; imageId?: string; subnetId?: string; displayName?: string;
  ocpus?: number | string; memoryInGBs?: number | string; bootVolumeSizeInGBs?: number | string;
  sshPublicKey?: string; assignPublicIp?: boolean; assignIpv6?: boolean; compartmentId?: string;
  rootPassword?: string; rootPasswordEnc?: { ciphertext: string; iv: string };
};

const PASSWORD_RE = /^[A-Za-z0-9!@#%^*_+=.,:-]{6,64}$/;

export function validRootPassword(p: string) {
  return PASSWORD_RE.test(p);
}

/** 把明文 rootPassword 替换为加密后的 rootPasswordEnc，避免明文写入 D1 的任务 payload。 */
export async function sealLaunchPayload(env: FeatureEnv, payload: Record<string, any>) {
  if (payload && typeof payload.rootPassword === "string" && payload.rootPassword) {
    if (!validRootPassword(payload.rootPassword)) throw new Error("root 密码需 6-64 位，仅允许字母数字及 !@#%^*_+=.,:-");
    payload.rootPasswordEnc = await seal(env, payload.rootPassword);
  }
  delete payload.rootPassword;
  return payload;
}

function cloudInit(password: string): string {
  // 密码已通过正则校验，仅含 YAML 单引号内安全的字符
  return [
    "#cloud-config",
    "ssh_pwauth: true",
    "disable_root: false",
    "chpasswd:",
    "  expire: false",
    "  users:",
    "    - {name: root, password: '" + password + "', type: text}",
    "runcmd:",
    "  - [ sh, -c, \"rm -f /etc/ssh/sshd_config.d/*cloud*.conf /etc/ssh/sshd_config.d/60-cloudimg-settings.conf\" ]",
    "  - [ sh, -c, \"sed -i -E 's/^#?PermitRootLogin.*/PermitRootLogin yes/; s/^#?PasswordAuthentication.*/PasswordAuthentication yes/' /etc/ssh/sshd_config\" ]",
    "  - [ sh, -c, \"systemctl restart sshd || systemctl restart ssh || service sshd restart\" ]",
    ""
  ].join("\n");
}

export async function buildLaunchBody(env: FeatureEnv, c: AccountConfig, p: LaunchPayload, fallbackName: string) {
  if (!p.availabilityDomain || !p.shape || !p.imageId || !p.subnetId) throw new Error("可用域、Shape、镜像、子网必填");
  const flex = /\.Flex$/i.test(p.shape);
  const boot = Number(p.bootVolumeSizeInGBs || 50);
  if (boot < 47 || boot > 32768) throw new Error("启动卷容量需在 47–32768 GB 之间");
  const body: Record<string, any> = {
    availabilityDomain: p.availabilityDomain,
    compartmentId: p.compartmentId || c.compartmentOCID,
    displayName: String(p.displayName || fallbackName).slice(0, 100),
    shape: p.shape,
    sourceDetails: { sourceType: "image", imageId: p.imageId, bootVolumeSizeInGBs: boot },
    createVnicDetails: { subnetId: p.subnetId, assignPublicIp: p.assignPublicIp !== false },
    metadata: {} as Record<string, string>
  };
  if (p.faultDomain) body.faultDomain = p.faultDomain;
  if (p.assignIpv6) body.createVnicDetails.assignIpv6Ip = true;
  if (flex) {
    const ocpus = Number(p.ocpus || 1), mem = Number(p.memoryInGBs || ocpus * 6);
    if (!(ocpus > 0 && ocpus <= 128) || !(mem >= 1 && mem <= 2048)) throw new Error("CPU 或内存超出范围");
    body.shapeConfig = { ocpus, memoryInGBs: mem };
  }
  if (p.sshPublicKey) body.metadata.ssh_authorized_keys = String(p.sshPublicKey).trim();
  let password = p.rootPassword || "";
  if (!password && p.rootPasswordEnc) password = await unseal(env, p.rootPasswordEnc.ciphertext, p.rootPasswordEnc.iv);
  if (password) {
    if (!validRootPassword(password)) throw new Error("root 密码需 6-64 位，仅允许字母数字及 !@#%^*_+=.,:-");
    body.metadata.user_data = b64e(new TextEncoder().encode(cloudInit(password)));
    // 与参考实现一致：把 root 密码写入实例自由标签，方便在 OCI 控制台核对。
    body.freeformTags = { ...(body.freeformTags || {}), "root-password": password };
  }
  if (!Object.keys(body.metadata).length) delete body.metadata;
  return body;
}
