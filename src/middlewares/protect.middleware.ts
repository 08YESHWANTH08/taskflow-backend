import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../utils/AppError";

export const protect = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
console.log("HEADERS RECEIVED:", req.headers);

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AppError("Not authorized", 401);
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, env.jwtSecret) as JwtPayload;

    if (!decoded || typeof decoded !== "object" || !decoded.id) {
      throw new AppError("Invalid token", 401);
    }

    // ✅ assign ONLY what Request.user expects
    req.user = {
      id: decoded.id as string
    };

    next();
  } catch (err) {
    throw new AppError("Invalid token", 401);
  }
};
