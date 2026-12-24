import type { NextFunction, Request, Response } from "express";

/** Throw it anywhere: `throw new HttpError(404, "Product not found")`. */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

const CODES: Record<number, string> = { 400: "bad_request", 404: "not_found" };

/** The one error shape: `{ success: false, code, message, path, requestId }`. */
function send(req: Request, res: Response, status: number, code: string, message: string) {
  const { requestId } = res.locals;
  res.status(status).json({ success: false, code, message, path: req.originalUrl, requestId });
}

export function notFoundHandler(req: Request, res: Response) {
  send(req, res, 404, "not_found", `No route for ${req.method} ${req.originalUrl}`);
}

export function errorHandler(error: unknown, req: Request, res: Response, _next: NextFunction) {
  if (error instanceof HttpError) {
    return send(req, res, error.status, CODES[error.status] ?? "error", error.message);
  }
  if (error instanceof SyntaxError && "type" in error && error.type === "entity.parse.failed") {
    return send(req, res, 400, "bad_json", "The request body is not valid JSON.");
  }
  console.error(res.locals.requestId, error);
  return send(req, res, 500, "server_error", "Something went wrong.");
}
