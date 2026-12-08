import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { AccessTokenSubjectMissingError } from "@/errors/application/auth/access-token-subject-missing-error";
import { getJwtSecret } from "@/helpers/get-jwt-secret";

export function isAuthenticated(req: Request, res: Response, next: NextFunction) {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader) return res.status(401).end();

  const accessToken = authorizationHeader.split(" ")[1];

  if (!accessToken) return res.status(401).end();

  const secret = getJwtSecret();
  let payload: string | jwt.JwtPayload;

  try {
    payload = jwt.verify(accessToken, secret);
  } catch {
    return res.status(401).end();
  }

  const { sub } = payload;

  if (!sub || typeof sub !== "string") throw new AccessTokenSubjectMissingError();

  req.userId = sub;

  return next();
}
