import jwt from "jsonwebtoken";
import { getJwtSecret } from "./get-jwt-secret";

export function issueAccessToken(userId: string): string {
  return jwt.sign({ sub: userId }, getJwtSecret(), {
    algorithm: "HS256",
    expiresIn: "30d",
  });
}
