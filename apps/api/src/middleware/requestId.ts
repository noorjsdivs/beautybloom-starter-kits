import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

/** Every answer carries an id a customer can quote, and how long it took. */
export function requestId(_req: Request, res: Response, next: NextFunction) {
  const started = performance.now();
  res.locals.requestId = randomUUID();
  res.setHeader("X-Request-Id", res.locals.requestId);
  const writeHead = res.writeHead.bind(res) as (...args: unknown[]) => Response;
  res.writeHead = ((...args: unknown[]) => {
    res.setHeader("Server-Timing", `total;dur=${(performance.now() - started).toFixed(1)}`);
    return writeHead(...args);
  }) as typeof res.writeHead;
  next();
}
