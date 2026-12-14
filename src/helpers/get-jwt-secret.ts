import "dotenv/config";

import { JwtSecretNotProvidedError } from "@/errors/application/auth/jwt-secret-not-provided-error";

export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new JwtSecretNotProvidedError();
  }

  return secret;
}
