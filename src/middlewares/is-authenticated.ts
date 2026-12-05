import "dotenv/config";

import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export function isAuthenticated(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader) {
    return res.status(401).end();
  }

  const accessToken = authorizationHeader.split(" ")[1];

  if (!accessToken) {
    return res.status(401).end();
  }

  try {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT secret is not provided.");
    }

    const { sub } = jwt.verify(accessToken, secret);

    if (!sub || typeof sub !== "string") {
      throw new Error("'sub' is missing on access token payload.");
    }

    req.userId = sub;

    return next();
  } catch {
    return res.status(401).end();
  }
}
