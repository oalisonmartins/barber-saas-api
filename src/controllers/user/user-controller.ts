import type { FastifyReply, FastifyRequest } from "fastify";
import type {
  AuthUserBody,
  AuthUserResponse,
  CreateUserBody,
  CreateUserResponse,
  GetUserDetailsResponse,
  UpdateUserBody,
  UpdateUserResponse,
} from "@/schemas";
import type { UserService } from "@/services/user/user-service";

export class UserController {
  constructor(private readonly userService: UserService) {}

  async create(
    request: FastifyRequest<{
      Body: CreateUserBody;
    }>,
    reply: FastifyReply<{
      Reply: CreateUserResponse;
    }>,
  ) {
    const { name, email, password } = request.body;

    const user = await this.userService.create({
      name,
      email,
      password,
    });

    return reply.status(201).send({ user });
  }

  async auth(
    request: FastifyRequest<{
      Body: AuthUserBody;
    }>,
    reply: FastifyReply<{
      Reply: AuthUserResponse;
    }>,
  ) {
    const { email, password } = request.body;

    const session = await this.userService.auth({ email, password });

    return reply.status(200).send({ session });
  }

  async getDetails(
    request: FastifyRequest,
    reply: FastifyReply<{
      Reply: GetUserDetailsResponse;
    }>,
  ) {
    const userId = request.userId;

    const user = await this.userService.getDetails({ userId });

    return reply.status(200).send({ user });
  }

  async update(
    request: FastifyRequest<{
      Body: UpdateUserBody;
    }>,
    reply: FastifyReply<{
      Reply: UpdateUserResponse;
    }>,
  ) {
    const userId = request.userId;

    const { name, address } = request.body;

    const user = await this.userService.update({
      userId,
      name,
      address,
    });

    return reply.status(200).send({ user });
  }
}
