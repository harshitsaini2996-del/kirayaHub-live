const configuredApiUrl = import.meta.env.VITE_API_URL;

export const API_BASE_URL = (
  typeof configuredApiUrl === "string" && configuredApiUrl.trim()
    ? configuredApiUrl.trim()
    : "http://localhost:5000"
).replace(/\/+$/, "");