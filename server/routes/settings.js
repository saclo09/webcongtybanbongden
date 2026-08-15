import { Router } from "express";
import { getDb, saveDb } from "../db.js";
import { requireAuth } from "../middleware/auth.js";
import { defaultSettings } from "../seed.js";

const router = Router();

router.get("/", (req, res) => {
  const db = getDb();
  res.json(db.settings);
});

// Replace the whole settings object (admin edits everything in one form).
router.put("/", requireAuth, (req, res) => {
  const db = getDb();
  const incoming = req.body || {};
  // Shallow-merge top-level sections so a partial update never wipes others.
  db.settings = {
    ...db.settings,
    ...incoming,
  };
  saveDb();
  res.json(db.settings);
});

router.post("/reset", requireAuth, (req, res) => {
  const db = getDb();
  db.settings = structuredClone(defaultSettings);
  saveDb();
  res.json(db.settings);
});

export default router;
