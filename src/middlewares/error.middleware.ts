import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";

export const globalErrorHandler = (
  err: any, // use 'any' to catch all types of errors
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  // 1️⃣ Log the error for debugging
  console.error("Global Error:", err);

  // 2️⃣ Handle known AppError
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  // 3️⃣ Handle unknown errors
  return res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};
