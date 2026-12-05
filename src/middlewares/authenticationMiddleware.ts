import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export function authenticationMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const [scheme, accessToken] = req.headers.authorization?.split(" ") ?? [];

  if (scheme !== "Bearer" || !accessToken) {
    res.status(401).json({ message: "Token de acesso ausente." });
    return;
  }

  try {
    const { sub } = jwt.verify(accessToken, String(process.env.JWT_SECRET));

    if (typeof sub !== "string") {
      throw new Error("Token sem subject.");
    }

    req.userId = sub;
    next();
  } catch {
    res.status(401).json({ message: "Token de acesso inválido." });
  }
}
