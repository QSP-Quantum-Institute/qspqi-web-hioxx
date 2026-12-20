import { describe, expect, it } from "vitest";
import {
  decideGate,
  isAllowedParentOrigin,
  isEmbedded,
  readTokenFromHash,
  stripTokenFromHash,
} from "./access";

describe("iframe access gate", () => {
  it("treats a top-level window as not embedded", () => {
    const win = {} as { parent: unknown };
    win.parent = win;
    expect(isEmbedded(win)).toBe(false);
  });

  it("treats a nested window as embedded", () => {
    const parent = {};
    const child = { parent };
    expect(isEmbedded(child)).toBe(true);
  });

  it("denies direct navigation even with a valid token", () => {
    expect(
      decideGate({
        embedded: false,
        parentOriginAllowed: true,
        tokenOk: true,
      })
    ).toBe("blank");
  });

  it("denies an iframe whose postMessage origin is not the portal", () => {
    expect(isAllowedParentOrigin("https://evil.example", "http://localhost:5173")).toBe(
      false
    );
    expect(
      decideGate({
        embedded: true,
        parentOriginAllowed: false,
        tokenOk: true,
      })
    ).toBe("blank");
  });

  it("grants only when embedded, parent origin matches, and JWT verifies", () => {
    expect(
      decideGate({
        embedded: true,
        parentOriginAllowed: true,
        tokenOk: true,
      })
    ).toBe("granted");
  });

  it("reads and strips a hash fragment token without leaving it in the URL", () => {
    const hash = "#hioxx_token=abc.def.ghi&keep=1";
    expect(readTokenFromHash(hash, "hioxx_token")).toBe("abc.def.ghi");
    expect(stripTokenFromHash(hash, "hioxx_token")).toBe("#keep=1");
  });
});
