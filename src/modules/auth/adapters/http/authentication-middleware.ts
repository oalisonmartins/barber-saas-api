import type { FastifyRequest } from "fastify";
import type { AccessTokenService } from "@/modules/auth/application/ports/services/access-token-service";
import {
  InvalidAccessTokenError,
  MissingAccessTokenError,
  UnauthenticatedProfessionalError,
} from "../../application/errors";
import { AuthenticatedHeaderSchema } from "./schemas";

export function makeAuthenticationMiddleware(
  accessTokenService: AccessTokenService,
) {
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
      req.professionalId = accessTokenService.verify(accessToken);
    } catch {
      throw new InvalidAccessTokenError();
    }
  };
}
