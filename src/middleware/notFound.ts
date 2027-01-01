import type { NextFunction, Request, Response } from "express";

export default function notFound(req: Request, res: Response, _next: NextFunction) {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}
