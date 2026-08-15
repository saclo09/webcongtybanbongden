import { Router } from "express";
import { getDb, saveDb, newId } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

export const ORDER_STATUSES = [
  "new",
  "confirmed",
  "shipping",
  "done",
  "cancelled",
];

// Public: create an order from the storefront checkout.
router.post("/", (req, res) => {
  const db = getDb();
  const { customer, items } = req.body || {};

  if (!customer?.name || !customer?.phone || !customer?.address) {
    return res
      .status(400)
      .json({ error: "Vui lòng nhập đầy đủ họ tên, số điện thoại và địa chỉ" });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Giỏ hàng trống" });
  }

  const lines = [];
  for (const item of items) {
    const product = db.products.find((p) => p.id === item.productId);
    if (!product) {
      return res
        .status(400)
        .json({ error: `Sản phẩm không tồn tại: ${item.productId}` });
    }
    const quantity = Math.max(1, Number(item.quantity) || 1);
    const unitPrice = product.salePrice ?? product.price;
    lines.push({
      productId: product.id,
      name: product.name,
      unitPrice,
      quantity,
      lineTotal: unitPrice * quantity,
    });
  }

  const total = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const seq = db.orders.length + 1;
  const order = {
    id: newId(),
    code: "DV" + String(Date.now()).slice(-8),
    seq,
    customer: {
      name: String(customer.name).trim(),
      phone: String(customer.phone).trim(),
      address: String(customer.address).trim(),
      note: String(customer.note || "").trim(),
    },
    items: lines,
    total,
    status: "new",
    createdAt: new Date().toISOString(),
  };
  db.orders.push(order);
  saveDb();
  res.status(201).json({ id: order.id, code: order.code, total: order.total });
});

// Admin
router.get("/", requireAuth, (req, res) => {
  const db = getDb();
  const list = [...db.orders].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );
  res.json(list);
});

router.patch("/:id/status", requireAuth, (req, res) => {
  const db = getDb();
  const order = db.orders.find((o) => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: "Không tìm thấy đơn hàng" });
  }
  const status = String(req.body?.status || "");
  if (!ORDER_STATUSES.includes(status)) {
    return res.status(400).json({ error: "Trạng thái không hợp lệ" });
  }
  order.status = status;
  saveDb();
  res.json(order);
});

router.delete("/:id", requireAuth, (req, res) => {
  const db = getDb();
  const index = db.orders.findIndex((o) => o.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Không tìm thấy đơn hàng" });
  }
  const [removed] = db.orders.splice(index, 1);
  saveDb();
  res.json(removed);
});

export default router;
