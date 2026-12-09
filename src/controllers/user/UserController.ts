import type { FastifyReply, FastifyRequest } from "fastify";
import type { UserService } from "@/services/user/UserService";

export class UserController {
  constructor(private readonly userService: UserService) {}

  create = async (
    req: FastifyRequest<{ Body: { name: string; email: string; password: string } }>,
    reply: FastifyReply,
  ) => {
    const { name, email, password } = req.body;

    const user = await this.userService.create({ name, email, password });

    return reply.status(201).send({ user });
  };

  auth = async (
    req: FastifyRequest<{ Body: { email: string; password: string } }>,
    reply: FastifyReply,
  ) => {
    const { email, password } = req.body;

    const session = await this.userService.auth({ email, password });

    return reply.status(200).send({ session });
  };

  getDetails = async (req: FastifyRequest, reply: FastifyReply) => {
    const userId = req.userId;

    const user = await this.userService.getDetails({ userId });

    return reply.status(200).send({ user });
  };

  update = async (
    req: FastifyRequest<{ Body: { name: string; address: string } }>,
    reply: FastifyReply,
  ) => {
    const userId = req.userId;
    const { name, address } = req.body;

    const updatedUser = await this.userService.update({
      userId,
      name,
      address,
    });

    return reply.status(200).send({ updatedUser });
  };
}
