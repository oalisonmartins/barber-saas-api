import "dotenv/config";

import jwt from "jsonwebtoken";

export function issueAccessToken(userId: string): string {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT secret is not provided.");
  }

  return jwt.sign({ sub: userId }, secret, {
    algorithm: "HS256",
    expiresIn: "30d",
  });
}
