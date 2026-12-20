/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_HIOXX_JWT_SECRET?: string;
  readonly VITE_ALLOWED_PARENT_ORIGIN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
