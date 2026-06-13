import { Router } from "express";
import { pool } from "../db/pool.js";

const router = Router();

router.get("/:trackingId", async (req, res, next) => {
  try {
    const id = String(req.params.trackingId).toUpperCase().slice(0, 32);
    const [rows] = await pool.query(
      "SELECT tracking_id, origin, destination, mode, status, eta FROM shipments WHERE tracking_id = ? LIMIT 1",
      [id]
    );
    if (!rows[0]) return res.status(404).json({ error: "Tracking ID not found" });
    res.json(rows[0]);
  } catch (e) { next(e); }
});

export default router;
