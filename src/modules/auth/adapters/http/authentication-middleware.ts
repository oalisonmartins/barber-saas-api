import type { FastifyRequest } from "fastify";
import {
  InvalidAccessTokenError,
  MissingAccessTokenError,
  UnauthenticatedProfessionalError,
} from "../../application/errors";
import type { AccessTokenService } from "../../application/ports";
import { AuthenticatedHeaderSchema } from "./schemas";

export function makeAuthenticationMiddleware(tokens: AccessTokenService) {
  return async function authenticate(req: FastifyRequest) {
    const { data, success } = AuthenticatedHeaderSchema.safeParse(req.headers);

    if (!success) {
      throw new UnauthenticatedProfessionalError();
    }

    const [, accessToken] = data.authorization.split(" ");

    if (!accessToken) {
      throw new MissingAccessTokenError();
    }

    try {
      req.professionalId = tokens.verify(accessToken);
    } catch {
      throw new InvalidAccessTokenError();
    }
  };
}
