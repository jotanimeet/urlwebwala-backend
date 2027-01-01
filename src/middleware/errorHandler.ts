import type { NextFunction, Request, Response } from "express";

export default function errorHandler(
  err: { statusCode?: number; message?: string },
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    message: statusCode === 500 ? "Internal server error" : err.message,
  });
}
