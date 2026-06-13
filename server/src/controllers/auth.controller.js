import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { pool } from "../db/pool.js";
import path from "path";

// Register
export const register = async (req, res) => {
  try {
    const { email, password, name } = z.object({
      email: z.string().email(),
      password: z.string().min(8),
      name: z.string().min(1)
    }).parse(req.body);
    
    const hash = await bcrypt.hash(password, 12);
    const [result] = await pool.query(
      "INSERT INTO users (email, password_hash, name) VALUES (?, ?, ?)",
      [email, hash, name]
    );
    
    const token = jwt.sign({ id: result.insertId, email }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: result.insertId, email, name } });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") return res.status(409).json({ error: "Email exists" });
    res.status(500).json({ error: "Database error" });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = z.object({
      email: z.string().email(),
      password: z.string().min(1)
    }).parse(req.body);
    
    const [users] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    const user = users[0];
    
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
};

// Brochure
export const downloadBrochure = async (req, res) => {
  try {
    const { name, email } = z.object({
      name: z.string().min(1),
      email: z.string().email()
    }).parse(req.body);
    
    await pool.query("INSERT INTO brochure_requests (name, email) VALUES (?, ?)", [name, email]);
    res.download(path.join(process.cwd(), "public", "Charter_Nexus_Brochure.pdf"));
  } catch (error) {
    res.status(500).json({ error: "Failed to download brochure" });
  }
};