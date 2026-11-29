import type { FastifyRequest } from "fastify";
import jwt from "jsonwebtoken";
import {
  InvalidAccessTokenError,
  MissingAccessTokenError,
  UnauthenticatedProfessionalError,
} from "@/errors";
import { AuthenticatedHeaderSchema } from "@/schemas";

interface PayloadJwt extends jwt.JwtPayload {
  sub: string;
}

export const authenticationMiddleware = async (req: FastifyRequest) => {
  const { data, success } = AuthenticatedHeaderSchema.safeParse(req.headers);

  if (!success) {
    throw new UnauthenticatedProfessionalError();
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

    req.professionalId = payload.sub;
  } catch {
    throw new InvalidAccessTokenError();
  }
};
