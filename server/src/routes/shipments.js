import { Router } from "express";
import { z } from "zod";
import crypto from "crypto";
import { pool } from "../db/pool.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", requireAuth, async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, tracking_id, origin, destination, mode, status, weight_kg, eta, created_at FROM shipments WHERE user_id = ? ORDER BY created_at DESC LIMIT 100",
      [req.user.id]
    );
    res.json({ shipments: rows });
  } catch (e) { next(e); }
});

const CreateSchema = z.object({
  origin: z.string().min(2).max(120),
  destination: z.string().min(2).max(120),
  mode: z.enum(["ocean", "air", "road", "rail"]),
  weight_kg: z.number().min(0).max(1_000_000).optional(),
  eta: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const data = CreateSchema.parse(req.body);
    const trackingId = "CN-" + crypto.randomBytes(5).toString("hex").toUpperCase();
    const [r] = await pool.query(
      "INSERT INTO shipments (user_id, tracking_id, origin, destination, mode, weight_kg, eta) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [req.user.id, trackingId, data.origin, data.destination, data.mode, data.weight_kg ?? 0, data.eta ?? null]
    );
    res.status(201).json({ id: r.insertId, tracking_id: trackingId });
  } catch (e) { next(e); }
});

export default router;
