export function getHioxxIframeConfig(): {
  secret: string;
  allowedParentOrigin: string;
} {
  return {
    secret: String(import.meta.env.VITE_HIOXX_JWT_SECRET ?? ""),
    allowedParentOrigin: String(import.meta.env.VITE_ALLOWED_PARENT_ORIGIN ?? ""),
  };
}
