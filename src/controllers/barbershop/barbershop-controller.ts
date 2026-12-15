import type { FastifyReply, FastifyRequest } from "fastify";
import type {
  AuthBarbershopBody,
  AuthBarbershopResponse,
  CreateBarbershopBody,
  CreateBarbershopResponse,
  GetBarbershopDetailsResponse,
  UpdateBarbershopBody,
  UpdateBarbershopResponse,
} from "@/schemas";
import type { BarbershopService } from "@/services/barbershop/barbershop-service";

export class BarbershopController {
  constructor(private readonly barbershopService: BarbershopService) {}

  async create(
    request: FastifyRequest<{
      Body: CreateBarbershopBody;
    }>,
    reply: FastifyReply<{
      Reply: CreateBarbershopResponse;
    }>,
  ) {
    const { name, email, password } = request.body;

    const { barbershop } = await this.barbershopService.create({
      name,
      email,
      password,
    });

    return reply.status(201).send({ barbershop });
  }

  async auth(
    request: FastifyRequest<{
      Body: AuthBarbershopBody;
    }>,
    reply: FastifyReply<{
      Reply: AuthBarbershopResponse;
    }>,
  ) {
    const { email, password } = request.body;

    const { session } = await this.barbershopService.auth({ email, password });

    return reply.status(200).send({ session });
  }

  async getDetails(
    request: FastifyRequest,
    reply: FastifyReply<{
      Reply: GetBarbershopDetailsResponse;
    }>,
  ) {
    const barbershopId = request.barbershopId;

    const { barbershop } = await this.barbershopService.getDetails({ barbershopId });

    return reply.status(200).send({ barbershop });
  }

  async update(
    request: FastifyRequest<{
      Body: UpdateBarbershopBody;
    }>,
    reply: FastifyReply<{
      Reply: UpdateBarbershopResponse;
    }>,
  ) {
    const barbershopId = request.barbershopId;

    const { name, address } = request.body;

    const { barbershop } = await this.barbershopService.update({
      barbershopId,
      name,
      address,
    });

    return reply.status(200).send({ barbershop });
  }
}
