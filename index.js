import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Basic hardening + CORS + JSON body parsing
app.use(helmet());
app.use(cors());
app.use(express.json());

// Tiny request logger
app.use(morgan(process.env.LOG_FORMAT || "dev"));

// Simple rate limit (per IP)
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  limit: 60,           // 60 requests per minute
  standardHeaders: true,
  legacyHeaders: false
});
app.use(limiter);

// Routes
app.get("/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.get("/time", (_req, res) => {
  res.json({ now: new Date().toISOString() });
});

app.post("/echo", (req, res) => {
  res.json({
    received: req.body ?? null,
    headers: req.headers,
    method: req.method
  });
});

// 404 fallback
app.use((_req, res) => res.status(404).json({ error: "Not found" }));

// Only start server if not under test
if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`tiny-node-api listening on http://localhost:${PORT}`);
  });
}

export default app; // exported for tests
