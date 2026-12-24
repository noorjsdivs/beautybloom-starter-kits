import { Router } from "express";

export const healthRouter = Router();

healthRouter.get("/", (_req, res) => {
  res.json({
    ok: true,
    status: "healthy",
    // The full API answers "connected" here once PostgreSQL is up.
    db: "sample-data",
    version: "1.0.0",
    features: ["sample-catalog"],
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});
