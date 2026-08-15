import { Router } from "express";
import { getDb, saveDb, newId } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", (req, res) => {
  const db = getDb();
  const list = [...db.categories].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0),
  );
  res.json(list);
});

router.post("/", requireAuth, (req, res) => {
  const db = getDb();
  const name = String(req.body?.name || "").trim();
  if (!name) {
    return res.status(400).json({ error: "Tên danh mục là bắt buộc" });
  }
  if (db.categories.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
    return res.status(400).json({ error: "Danh mục đã tồn tại" });
  }
  const category = {
    id: newId(),
    name,
    order: Number(req.body?.order) || db.categories.length + 1,
  };
  db.categories.push(category);
  saveDb();
  res.status(201).json(category);
});

router.put("/:id", requireAuth, (req, res) => {
  const db = getDb();
  const category = db.categories.find((c) => c.id === req.params.id);
  if (!category) {
    return res.status(404).json({ error: "Không tìm thấy danh mục" });
  }
  const oldName = category.name;
  if (req.body?.name !== undefined) {
    const name = String(req.body.name).trim();
    if (!name) {
      return res.status(400).json({ error: "Tên danh mục là bắt buộc" });
    }
    category.name = name;
    // Keep products in sync with the renamed category.
    db.products.forEach((p) => {
      if (p.category === oldName) {
        p.category = name;
      }
    });
  }
  if (req.body?.order !== undefined) {
    category.order = Number(req.body.order) || category.order;
  }
  saveDb();
  res.json(category);
});

router.delete("/:id", requireAuth, (req, res) => {
  const db = getDb();
  const index = db.categories.findIndex((c) => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Không tìm thấy danh mục" });
  }
  const [removed] = db.categories.splice(index, 1);
  saveDb();
  res.json(removed);
});

export default router;
