import { Router } from "express";
import { z } from "zod";
import { pool } from "../db/pool.js";

const router = Router();

const QuoteSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  company: z.string().max(180).optional(),
  origin: z.string().min(2).max(120),
  destination: z.string().min(2).max(120),
  mode: z.enum(["ocean", "air", "road", "rail", "multimodal"]),
  notes: z.string().max(2000).optional(),
});

router.post("/", async (req, res, next) => {
  try {
    const d = QuoteSchema.parse(req.body);
    const [r] = await pool.query(
      "INSERT INTO quotes (name, email, company, origin, destination, mode, notes) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [d.name, d.email, d.company ?? null, d.origin, d.destination, d.mode, d.notes ?? null]
    );
    res.status(201).json({ id: r.insertId, ok: true });
  } catch (e) { next(e); }
});

export default router;
