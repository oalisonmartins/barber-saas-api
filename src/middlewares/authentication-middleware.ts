import type { FastifyReply, FastifyRequest } from "fastify";
import jwt from "jsonwebtoken";
import { AuthenticatedHeaderSchema } from "@/schemas";

interface JwtPayload {
  sub: string;
}

export const authenticationMiddleware = async (
  req: FastifyRequest,
  reply: FastifyReply,
) => {
  const { data, success } = AuthenticatedHeaderSchema.safeParse(req.headers);

  if (!success) {
    return reply.status(401).send({
      statusCode: 401,
      code: "USER_NOT_AUTHENTICATED",
      error: "Unauthorized",
      message: "Usuário não autenticado.",
    });
  }

  const [, accessToken] = data.authorization.split(" ");

  if (!accessToken) {
    return reply.status(401).send({
      statusCode: 401,
      code: "MISSING_ACCESS_TOKEN",
      error: "Unauthorized",
      message: "O token de acesso está faltando.",
    });
  }

  try {
    const { sub } = jwt.verify(
      accessToken,
      String(process.env.JWT_SECRET),
    ) as JwtPayload;

    req.userId = sub;
  } catch {
    return reply.status(401).send({
      statusCode: 401,
      code: "INVALID_ACCESS_TOKEN",
      error: "Unauthorized",
      message: "Token de acesso inválido.",
    });
  }
};
