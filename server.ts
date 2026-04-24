import express from "express";
import { createServer as createViteServer } from "vite";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cors from "cors";
import hpp from "hpp";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Trust proxy is required if running behind a reverse proxy (like in Cloud Run or AI Studio)
  // to correctly determine the client's IP address for rate limiting
  app.set('trust proxy', 1);

  // 1. Security Headers (Helmet)
  // Disable Content Security Policy temporarily config complexity in dev mode,
  // but enable all other protections (HSTS, clickjacking, XSS filters, etc.)
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
    })
  );

  // 2. Prevent HTTP Parameter Pollution
  app.use(hpp());

  // 3. Cross-Origin Resource Sharing
  app.use(cors());

  // 4. Rate Limiting (Anti-DDoS & Brute Force Protection)
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 500, // Limit each IP to 500 requests per `window` (here, per 15 minutes)
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    message: "Terlalu banyak permintaan dari IP ini, silakan coba lagi setelah 15 menit.",
  });
  // Apply the rate limiting middleware to all requests
  app.use(limiter);

  // Parse JSON payloads (with size limit to prevent payload-based DoS)
  app.use(express.json({ limit: "10kb" }));

  // API Routes (if any)
  app.get("/api/health", (req, res) => {
    res.json({ status: "Secure", message: "Server is protected." });
  });

  // Vite middleware for development or Static files for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Security] Anti-DDoS and Server-Side Protections Enabled.`);
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
