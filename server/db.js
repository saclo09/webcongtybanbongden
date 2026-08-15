import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { config } from "./config.js";
import {
  defaultSettings,
  defaultCategories,
  defaultProducts,
} from "./seed.js";

let cache = null;

function ensureDir() {
  const dir = path.dirname(config.dataFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function seedData() {
  const now = new Date().toISOString();
  const products = defaultProducts.map((p, index) => ({
    id: crypto.randomUUID(),
    order: index + 1,
    createdAt: now,
    ...p,
  }));
  return {
    admin: {
      username: config.defaultAdmin.username,
      passwordHash: bcrypt.hashSync(config.defaultAdmin.password, 10),
    },
    settings: defaultSettings,
    categories: defaultCategories,
    products,
    orders: [],
    meta: { seededAt: now, version: 1 },
  };
}

function load() {
  ensureDir();
  if (fs.existsSync(config.dataFile)) {
    try {
      const raw = fs.readFileSync(config.dataFile, "utf-8");
      cache = JSON.parse(raw);
      return cache;
    } catch (err) {
      console.error("Failed to parse data file, re-seeding:", err.message);
    }
  }
  cache = seedData();
  persist();
  console.log(
    `[db] Seeded new database at ${config.dataFile} ` +
      `(admin user: "${cache.admin.username}")`,
  );
  return cache;
}

function persist() {
  ensureDir();
  const tmp = config.dataFile + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(cache, null, 2), "utf-8");
  fs.renameSync(tmp, config.dataFile);
}

export function getDb() {
  if (!cache) {
    load();
  }
  return cache;
}

export function saveDb() {
  persist();
}

export function newId() {
  return crypto.randomUUID();
}
