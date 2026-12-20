import { HIOXX_JWT_AUD, HIOXX_JWT_ISS, HIOXX_JWT_TTL_SECONDS } from "./protocol";

const textEncoder = new TextEncoder();

export type HioxxJwtPayload = {
  iss: string;
  aud: string;
  iat: number;
  nbf: number;
  exp: number;
  parent: string;
};

function bytesToB64url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function b64urlToBytes(value: string): Uint8Array {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  const withPad = padded + "=".repeat((4 - (padded.length % 4)) % 4);
  const binary = atob(withPad);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

function encodeJson(value: unknown): string {
  return bytesToB64url(textEncoder.encode(JSON.stringify(value)));
}

function decodeJson<T>(value: string): T {
  return JSON.parse(new TextDecoder().decode(b64urlToBytes(value))) as T;
}

async function hmacKey(secret: string, usages: KeyUsage[]): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    textEncoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    usages
  );
}

export async function mintHioxxJwt(input: {
  secret: string;
  parentOrigin: string;
  nowSeconds?: number;
  ttlSeconds?: number;
}): Promise<string> {
  const now = input.nowSeconds ?? Math.floor(Date.now() / 1000);
  const ttl = input.ttlSeconds ?? HIOXX_JWT_TTL_SECONDS;
  const header = { alg: "HS256", typ: "JWT" };
  const payload: HioxxJwtPayload = {
    iss: HIOXX_JWT_ISS,
    aud: HIOXX_JWT_AUD,
    iat: now,
    nbf: now,
    exp: now + ttl,
    parent: input.parentOrigin,
  };
  const unsigned = `${encodeJson(header)}.${encodeJson(payload)}`;
  const key = await hmacKey(input.secret, ["sign"]);
  const signature = new Uint8Array(
    await crypto.subtle.sign("HMAC", key, textEncoder.encode(unsigned))
  );
  return `${unsigned}.${bytesToB64url(signature)}`;
}

export async function verifyHioxxJwt(input: {
  token: string;
  secret: string;
  expectedParentOrigin: string;
  nowSeconds?: number;
}): Promise<HioxxJwtPayload | null> {
  const parts = input.token.split(".");
  if (parts.length !== 3) {
    return null;
  }
  const [headerPart, payloadPart, signaturePart] = parts;
  if (!headerPart || !payloadPart || !signaturePart) {
    return null;
  }

  let header: { alg?: string; typ?: string };
  let payload: HioxxJwtPayload;
  try {
    header = decodeJson(headerPart);
    payload = decodeJson(payloadPart);
  } catch {
    return null;
  }

  if (header.alg !== "HS256") {
    return null;
  }

  const unsigned = `${headerPart}.${payloadPart}`;
  let valid = false;
  try {
    const key = await hmacKey(input.secret, ["verify"]);
    const signature = new Uint8Array(b64urlToBytes(signaturePart));
    valid = await crypto.subtle.verify(
      "HMAC",
      key,
      signature,
      textEncoder.encode(unsigned)
    );
  } catch {
    return null;
  }
  if (!valid) {
    return null;
  }

  const now = input.nowSeconds ?? Math.floor(Date.now() / 1000);
  if (payload.iss !== HIOXX_JWT_ISS) {
    return null;
  }
  if (payload.aud !== HIOXX_JWT_AUD) {
    return null;
  }
  if (payload.parent !== input.expectedParentOrigin) {
    return null;
  }
  if (typeof payload.exp !== "number" || now >= payload.exp) {
    return null;
  }
  if (typeof payload.nbf === "number" && now < payload.nbf) {
    return null;
  }
  return payload;
}
