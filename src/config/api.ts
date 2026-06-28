/**
 * URL base das chamadas de backend (VITE_BACKEND_URL)
 */
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_BACKEND_URL ?? import.meta.env.VITE_URL_SERVIDOR ?? 'http://localhost:8000/api',
  TIMEOUT: Number(import.meta.env.VITE_API_TIMEOUT_MS) || 60000,
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
  },
};
