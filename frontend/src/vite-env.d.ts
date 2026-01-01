/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ENDPOINT_ADDRESS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
