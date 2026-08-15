import { Router } from "express";
import { getDb, saveDb, newId } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

function normalize(body, existing = {}) {
  const num = (v, fallback = 0) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  };
  const salePriceRaw = body.salePrice;
  const salePrice =
    salePriceRaw === null || salePriceRaw === "" || salePriceRaw === undefined
      ? null
      : num(salePriceRaw, null);
  return {
    name: String(body.name ?? existing.name ?? "").trim(),
    category: String(body.category ?? existing.category ?? "").trim(),
    price: num(body.price, existing.price ?? 0),
    salePrice,
    wattage: num(body.wattage, existing.wattage ?? 0),
    lumens: num(body.lumens, existing.lumens ?? 0),
    colorTemp: String(body.colorTemp ?? existing.colorTemp ?? "").trim(),
    emoji: String(body.emoji ?? existing.emoji ?? "💡").trim() || "💡",
    imageUrl: String(body.imageUrl ?? existing.imageUrl ?? "").trim(),
    stock: num(body.stock, existing.stock ?? 0),
    featured: Boolean(body.featured ?? existing.featured ?? false),
    visible:
      body.visible === undefined ? existing.visible ?? true : Boolean(body.visible),
    description: String(body.description ?? existing.description ?? "").trim(),
    order: num(body.order, existing.order ?? 0),
  };
}

// Public: only visible products
router.get("/", (req, res) => {
  const db = getDb();
  const list = [...db.products]
    .filter((p) => p.visible)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  res.json(list);
});

// Admin: all products
router.get("/all", requireAuth, (req, res) => {
  const db = getDb();
  const list = [...db.products].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0),
  );
  res.json(list);
});

router.post("/", requireAuth, (req, res) => {
  const db = getDb();
  const data = normalize(req.body);
  if (!data.name) {
    return res.status(400).json({ error: "Tên sản phẩm là bắt buộc" });
  }
  const product = {
    id: newId(),
    createdAt: new Date().toISOString(),
    ...data,
    order: data.order || db.products.length + 1,
  };
  db.products.push(product);
  saveDb();
  res.status(201).json(product);
});

router.put("/:id", requireAuth, (req, res) => {
  const db = getDb();
  const product = db.products.find((p) => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Không tìm thấy sản phẩm" });
  }
  Object.assign(product, normalize(req.body, product));
  saveDb();
  res.json(product);
});

router.delete("/:id", requireAuth, (req, res) => {
  const db = getDb();
  const index = db.products.findIndex((p) => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Không tìm thấy sản phẩm" });
  }
  const [removed] = db.products.splice(index, 1);
  saveDb();
  res.json(removed);
});

export default router;
