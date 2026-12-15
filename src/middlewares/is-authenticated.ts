import type { FastifyReply, FastifyRequest } from "fastify";
import jwt from "jsonwebtoken";
import { AccessTokenSubjectMissingError } from "@/errors/application/auth/access-token-subject-missing-error";
import { AuthenticatedBarbershopNotFoundError } from "@/errors/application/barbershop/authenticated-barbershop-not-found-error";
import { getJwtSecret } from "@/helpers/get-jwt-secret";

export async function isAuthenticated(req: FastifyRequest, _reply: FastifyReply) {
  const authorization = req.headers.authorization;

  if (!authorization) {
    throw new AuthenticatedBarbershopNotFoundError();
  }

  const accessToken = authorization.split(" ")[1];

  if (!accessToken) {
    throw new AuthenticatedBarbershopNotFoundError();
  }

  const secret = getJwtSecret();
  let payload: string | jwt.JwtPayload;

  try {
    payload = jwt.verify(accessToken, secret);
  } catch {
    throw new AuthenticatedBarbershopNotFoundError();
  }

  if (typeof payload === "string" || !payload.sub) {
    throw new AccessTokenSubjectMissingError();
  }

  req.userId = payload.sub;
}
