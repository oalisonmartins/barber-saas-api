import jwt from "jsonwebtoken";
import { getJwtSecret } from "./get-jwt-secret";

export function issueAccessToken(barbershopId: string): string {
  return jwt.sign({ sub: barbershopId }, getJwtSecret(), {
    algorithm: "HS256",
    expiresIn: "30d",
  });
}
