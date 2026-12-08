import crypto from "crypto";

const ADMIN_PASSKEY =
  process.env.ROYAL_ADMIN_KEY || "ROYAL-PQC-2026-AMIRSAM-09366681963";

function deriveQuantumSafeKey(salt: string): Buffer {
  // ترکیب SHA3-512 و SHAKE256 برای ایجاد کلید متقارن ۲۵۶ بیتی مقاوم در برابر جستجوی کوانتومی
  const stage1 = crypto
    .createHash("sha3-512")
    .update(`${ADMIN_PASSKEY}:${salt}`)
    .digest();
  return crypto
    .createHash("shake256", { outputLength: 32 })
    .update(stage1)
    .digest();
}

export function encryptAdminPayload(data: unknown): {
  cipherSuite: string;
  iv: string;
  authTag: string;
  ciphertext: string;
  integrityHash: string;
} {
  const iv = crypto.randomBytes(16);
  const key = deriveQuantumSafeKey(iv.toString("hex"));
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const plaintext = Buffer.from(JSON.stringify(data), "utf8");
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const authTag = cipher.getAuthTag();
  const integrityHash = crypto
    .createHash("sha3-384")
    .update(encrypted)
    .digest("hex");

  return {
    cipherSuite: "HYBRID-PQC-SHA3-512-SHAKE256-AES256-GCM",
    iv: iv.toString("hex"),
    authTag: authTag.toString("hex"),
    ciphertext: encrypted.toString("base64"),
    integrityHash,
  };
}

export function verifyAdminPasscode(inputCode: string): boolean {
  const clean = String(inputCode || "").trim();
  if (!clean) return false;
  const expectedDigest = crypto
    .createHash("sha3-256")
    .update(ADMIN_PASSKEY)
    .digest();
  const actualDigest = crypto.createHash("sha3-256").update(clean).digest();
  return crypto.timingSafeEqual(expectedDigest, actualDigest);
}
