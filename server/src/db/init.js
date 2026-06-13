import "dotenv/config";
import { pool } from "./pool.js";

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role ENUM('user','admin') NOT NULL DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB;`,

  `CREATE TABLE IF NOT EXISTS shipments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    tracking_id VARCHAR(32) NOT NULL UNIQUE,
    origin VARCHAR(120) NOT NULL,
    destination VARCHAR(120) NOT NULL,
    mode ENUM('ocean','air','road','rail') NOT NULL,
    status ENUM('pending','in_transit','customs','delivered','cancelled') NOT NULL DEFAULT 'pending',
    weight_kg DECIMAL(10,2) DEFAULT 0,
    eta DATE NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user (user_id),
    INDEX idx_tracking (tracking_id),
    CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  ) ENGINE=InnoDB;`,

  `CREATE TABLE IF NOT EXISTS quotes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(255) NOT NULL,
    company VARCHAR(180),
    origin VARCHAR(120) NOT NULL,
    destination VARCHAR(120) NOT NULL,
    mode ENUM('ocean','air','road','rail','multimodal') NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email)
  ) ENGINE=InnoDB;`,
];

(async () => {
  try {
    for (const sql of SCHEMA) await pool.query(sql);
    // eslint-disable-next-line no-console
    console.log("✅ Database initialized");
    process.exit(0);
  } catch (err) {
    console.error("❌ DB init failed:", err);
    process.exit(1);
  }
})();
