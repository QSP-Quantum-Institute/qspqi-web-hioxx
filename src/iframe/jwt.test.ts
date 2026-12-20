import { describe, expect, it } from "vitest";
import { mintHioxxJwt, verifyHioxxJwt } from "./jwt";
import { HIOXX_JWT_AUD, HIOXX_JWT_ISS } from "./protocol";

const secret = "test-secret-do-not-use-in-prod";
const parent = "http://localhost:5173";

describe("HIOXX iframe JWT", () => {
  it("round-trips a short-lived token with iss, aud, exp, and parent origin", async () => {
    const now = 1_700_000_000;
    const token = await mintHioxxJwt({
      secret,
      parentOrigin: parent,
      nowSeconds: now,
      ttlSeconds: 300,
    });
    const payload = await verifyHioxxJwt({
      token,
      secret,
      expectedParentOrigin: parent,
      nowSeconds: now + 1,
    });
    expect(payload).toMatchObject({
      iss: HIOXX_JWT_ISS,
      aud: HIOXX_JWT_AUD,
      parent,
      iat: now,
      exp: now + 300,
    });
  });

  it("rejects an expired token", async () => {
    const now = 1_700_000_000;
    const token = await mintHioxxJwt({
      secret,
      parentOrigin: parent,
      nowSeconds: now,
      ttlSeconds: 60,
    });
    const payload = await verifyHioxxJwt({
      token,
      secret,
      expectedParentOrigin: parent,
      nowSeconds: now + 61,
    });
    expect(payload).toBeNull();
  });

  it("rejects a token with the wrong parent origin", async () => {
    const token = await mintHioxxJwt({ secret, parentOrigin: parent });
    const payload = await verifyHioxxJwt({
      token,
      secret,
      expectedParentOrigin: "https://evil.example",
    });
    expect(payload).toBeNull();
  });

  it("rejects a token signed with a different secret", async () => {
    const token = await mintHioxxJwt({ secret, parentOrigin: parent });
    const payload = await verifyHioxxJwt({
      token,
      secret: "other-secret",
      expectedParentOrigin: parent,
    });
    expect(payload).toBeNull();
  });

  it("rejects alg none", async () => {
    const header = btoa(JSON.stringify({ alg: "none", typ: "JWT" }))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
    const payload = btoa(
      JSON.stringify({
        iss: HIOXX_JWT_ISS,
        aud: HIOXX_JWT_AUD,
        parent,
        iat: 1,
        nbf: 1,
        exp: 9_999_999_999,
      })
    )
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
    const forged = `${header}.${payload}.`;
    const result = await verifyHioxxJwt({
      token: forged,
      secret,
      expectedParentOrigin: parent,
    });
    expect(result).toBeNull();
  });
});
