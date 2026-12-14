import type { FastifyReply, FastifyRequest } from "fastify";
import type { CreateHaircutBody, CreateHaircutResponse } from "@/schemas/haircut/create-haircut-schema";
import type { GetHaircutDetailsParams, GetHaircutDetailsResponse } from "@/schemas/haircut/get-haircut-details-schema";
import type { GetHaircutsCountResponse } from "@/schemas/haircut/get-haircuts-count-schema";
import type { GetHaircutsListQueryParams, GetHaircutsListResponse } from "@/schemas/haircut/get-haircuts-list-schema";
import type {
  UpdateHaircutBody,
  UpdateHaircutParams,
  UpdateHaircutResponse,
} from "@/schemas/haircut/update-haircut-schema";
import type { HaircutService } from "@/services/haircut/haircut-service";

export class HaircutController {
  constructor(private readonly haircutService: HaircutService) {}

  async create(
    request: FastifyRequest<{
      Body: CreateHaircutBody;
    }>,
    reply: FastifyReply<{
      Reply: CreateHaircutResponse;
    }>,
  ) {
    const userId = request.userId;

    const { name, priceInCents, durationInMinutes } = request.body;

    const { haircut } = await this.haircutService.create({
      name,
      userId,
      priceInCents,
      durationInMinutes,
    });

    return reply.status(201).send({ haircut });
  }

  async update(
    request: FastifyRequest<{
      Params: UpdateHaircutParams;
      Body: UpdateHaircutBody;
    }>,
    reply: FastifyReply<{
      Reply: UpdateHaircutResponse;
    }>,
  ) {
    const userId = request.userId;

    const { haircutId } = request.params;
    const { name, priceInCents, isActive, durationInMinutes } = request.body;

    const { haircut } = await this.haircutService.update({
      name,
      userId,
      isActive,
      haircutId,
      priceInCents,
      durationInMinutes,
    });

    return reply.status(200).send({ haircut });
  }

  async getCount(
    request: FastifyRequest,
    reply: FastifyReply<{
      Reply: GetHaircutsCountResponse;
    }>,
  ) {
    const userId = request.userId;

    const { haircutsCount } = await this.haircutService.getCount({ userId });

    return reply.status(200).send({ haircutsCount });
  }

  async getDetails(
    request: FastifyRequest<{
      Params: GetHaircutDetailsParams;
    }>,
    reply: FastifyReply<{
      Reply: GetHaircutDetailsResponse;
    }>,
  ) {
    const userId = request.userId;

    const { haircutId } = request.params;

    const { haircut } = await this.haircutService.getDetails({ userId, haircutId });

    return reply.status(200).send({ haircut });
  }

  async getList(
    request: FastifyRequest<{
      Querystring: GetHaircutsListQueryParams;
    }>,
    reply: FastifyReply<{
      Reply: GetHaircutsListResponse;
    }>,
  ) {
    const userId = request.userId;

    const { isActive } = request.query;

    const { haircuts } = await this.haircutService.getList({ userId, isActive });

    return reply.status(200).send({ haircuts });
  }
}
