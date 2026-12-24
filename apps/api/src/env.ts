import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

/** One optional .env file at the repository's root, shared by every app. */
const file = fileURLToPath(new URL("../../../.env", import.meta.url));
if (existsSync(file)) process.loadEnvFile(file);

const list = (value: string) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export const env = {
  port: Number(process.env.API_PORT ?? 8000),
  corsOrigins: list(process.env.CORS_ORIGINS ?? "http://localhost:3000,http://localhost:3001"),
  webUrl: (process.env.WEB_URL ?? "http://localhost:3000").replace(/\/$/, ""),
};
