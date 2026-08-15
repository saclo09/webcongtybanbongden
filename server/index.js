import fs from "node:fs";
import path from "node:path";
import express from "express";
import cors from "cors";
import { config } from "./config.js";
import { getDb } from "./db.js";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import categoryRoutes from "./routes/categories.js";
import orderRoutes from "./routes/orders.js";
import settingRoutes from "./routes/settings.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Initialize / seed the database on boot.
getDb();

app.get("/api/health", (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/settings", settingRoutes);

app.use("/api", (req, res) => {
  res.status(404).json({ error: "Không tìm thấy API endpoint" });
});

// Serve the built frontend in production (single-port deployment).
const indexHtml = path.join(config.distDir, "index.html");
if (fs.existsSync(indexHtml)) {
  app.use(express.static(config.distDir));
  app.use((req, res, next) => {
    if (req.method !== "GET") return next();
    res.sendFile(indexHtml);
  });
}

app.listen(config.port, () => {
  console.log(`[server] API listening on http://localhost:${config.port}`);
  if (fs.existsSync(indexHtml)) {
    console.log(`[server] Serving built frontend from ${config.distDir}`);
  } else {
    console.log(
      "[server] No production build found — run `npm run build` to serve the UI from this port.",
    );
  }
});
