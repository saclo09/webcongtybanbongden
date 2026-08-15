import { Router } from "express";
import bcrypt from "bcryptjs";
import { getDb, saveDb } from "../db.js";
import { signToken, requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body || {};
  const db = getDb();
  const ok =
    username === db.admin.username &&
    bcrypt.compareSync(String(password || ""), db.admin.passwordHash);
  if (!ok) {
    return res
      .status(401)
      .json({ error: "Tên đăng nhập hoặc mật khẩu không đúng" });
  }
  const token = signToken({ username: db.admin.username, role: "admin" });
  res.json({ token, user: { username: db.admin.username } });
});

router.get("/me", requireAuth, (req, res) => {
  const db = getDb();
  res.json({ user: { username: db.admin.username } });
});

router.put("/account", requireAuth, (req, res) => {
  const { username, currentPassword, newPassword } = req.body || {};
  const db = getDb();

  if (newPassword) {
    if (!bcrypt.compareSync(String(currentPassword || ""), db.admin.passwordHash)) {
      return res.status(400).json({ error: "Mật khẩu hiện tại không đúng" });
    }
    if (String(newPassword).length < 6) {
      return res
        .status(400)
        .json({ error: "Mật khẩu mới phải có ít nhất 6 ký tự" });
    }
    db.admin.passwordHash = bcrypt.hashSync(String(newPassword), 10);
  }

  if (username && String(username).trim()) {
    db.admin.username = String(username).trim();
  }

  saveDb();
  const token = signToken({ username: db.admin.username, role: "admin" });
  res.json({ token, user: { username: db.admin.username } });
});

export default router;
