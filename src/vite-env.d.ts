/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** ID do Google Analytics 4 (opcional). Sem ele, o GA4 e o aviso de cookies ficam desativados. */
  readonly VITE_GA4_ID?: string;
}
