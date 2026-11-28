import type { FastifyRequest } from "fastify";
import jwt from "jsonwebtoken";
import { InvalidAccessTokenError, MissingAccessTokenError } from "@/errors";
import { AccessDeniedError } from "@/errors/access-denied-error";
import { AuthenticatedHeaderSchema } from "@/schemas";

interface PayloadJwt extends jwt.JwtPayload {
  sub: string;
}

export const authenticationMiddleware = async (req: FastifyRequest) => {
  const { data, success } = AuthenticatedHeaderSchema.safeParse(req.headers);

  if (!success) {
    throw new AccessDeniedError();
  }

  const [, accessToken] = data.authorization.split(" ");

  if (!accessToken) {
    throw new MissingAccessTokenError();
  }

  try {
    const payload = jwt.verify(
      accessToken,
      String(process.env.JWT_SECRET),
    ) as PayloadJwt;

    req.userId = payload.sub;
  } catch {
    throw new InvalidAccessTokenError();
  }
};
