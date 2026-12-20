export type GateState = "blank" | "granted";

export function isEmbedded(win: { parent: unknown }): boolean {
  return win.parent !== win;
}

export function isAllowedParentOrigin(
  eventOrigin: string,
  allowedOrigin: string
): boolean {
  return allowedOrigin.length > 0 && eventOrigin === allowedOrigin;
}

export function decideGate(input: {
  embedded: boolean;
  parentOriginAllowed: boolean;
  tokenOk: boolean;
}): GateState {
  if (!input.embedded) {
    return "blank";
  }
  if (!input.parentOriginAllowed) {
    return "blank";
  }
  if (!input.tokenOk) {
    return "blank";
  }
  return "granted";
}

export function readTokenFromHash(hash: string, key: string): string | null {
  const trimmed = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!trimmed) {
    return null;
  }
  const params = new URLSearchParams(trimmed);
  const token = params.get(key);
  return token && token.length > 0 ? token : null;
}

export function stripTokenFromHash(hash: string, key: string): string {
  const trimmed = hash.startsWith("#") ? hash.slice(1) : hash;
  const params = new URLSearchParams(trimmed);
  params.delete(key);
  const next = params.toString();
  return next.length > 0 ? `#${next}` : "";
}
