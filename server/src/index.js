import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import authRouter from "./routes/auth.js";
import shipmentsRouter from "./routes/shipments.js";
import trackingRouter from "./routes/tracking.js";
import quotesRouter from "./routes/quotes.js";
import { errorHandler } from "./middleware/error.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") ?? "*" }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.use(rateLimit({ windowMs: 60_000, max: 120 }));

app.get("/api/health", (_req, res) =>
  res.json({ ok: true, service: "charter-nexus-api", time: new Date().toISOString() })
);

app.use("/api/auth", authRouter);
app.use("/api/shipments", shipmentsRouter);
app.use("/api/tracking", trackingRouter);
app.use("/api/quotes", quotesRouter);

app.use((_req, res) => res.status(404).json({ error: "Not found" }));
app.use(errorHandler);

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`🚀 Charter Nexus API on http://localhost:${PORT}`);
});
