import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const config = {
  port: Number(process.env.PORT) || 3001,
  jwtSecret:
    process.env.JWT_SECRET ||
    "denviet-dev-secret-change-me-in-production-0e7d0216e441",
  tokenTtl: "7d",
  dataFile: process.env.DATA_FILE || path.join(__dirname, "data", "db.json"),
  distDir: path.join(__dirname, "..", "dist"),
  defaultAdmin: {
    username: process.env.ADMIN_USERNAME || "admin",
    password: process.env.ADMIN_PASSWORD || "admin123",
  },
};
