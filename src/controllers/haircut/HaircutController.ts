import type { FastifyReply, FastifyRequest } from "fastify";
import type { HaircutService } from "@/services/haircut/HaircutService";

export class HaircutController {
  constructor(private readonly haircutService: HaircutService) {}

  create = async (
    req: FastifyRequest<{
      Body: {
        name: string;
        priceInCents: number;
        durationInMinutes: number;
      };
    }>,
    reply: FastifyReply,
  ) => {
    const userId = req.userId;
    const { name, priceInCents, durationInMinutes } = req.body;

    const createdHaircut = await this.haircutService.create({
      name,
      userId,
      priceInCents,
      durationInMinutes,
    });

    return reply.status(201).send({ createdHaircut });
  };

  update = async (
    req: FastifyRequest<{
      Params: { haircutId: string };
      Body: {
        name: string;
        priceInCents: number;
        isActive: boolean;
        durationInMinutes: number;
      };
    }>,
    reply: FastifyReply,
  ) => {
    const userId = req.userId;
    const { haircutId } = req.params;
    const { name, priceInCents, isActive, durationInMinutes } = req.body;

    const updatedHaircut = await this.haircutService.update({
      name,
      userId,
      isActive,
      haircutId,
      priceInCents,
      durationInMinutes,
    });

    return reply.status(200).send({ updatedHaircut });
  };

  getDetails = async (
    req: FastifyRequest<{
      Params: { haircutId: string };
    }>,
    reply: FastifyReply,
  ) => {
    const userId = req.userId;
    const haircutId = req.params.haircutId as string;

    const haircut = await this.haircutService.getDetails({
      userId,
      haircutId,
    });

    return reply.status(200).send({ haircut });
  };

  getCount = async (req: FastifyRequest, reply: FastifyReply) => {
    const userId = req.userId;

    const haircutsCount = await this.haircutService.getCount({
      userId,
    });

    return reply.status(200).send({ haircutsCount });
  };

  getList = async (
    req: FastifyRequest<{
      Querystring: {
        isActive: string;
      };
    }>,
    reply: FastifyReply,
  ) => {
    const userId = req.userId;
    const isActive = req.query.isActive;

    const haircuts = await this.haircutService.getList({
      userId,
      isActive,
    });

    return reply.status(200).send({ haircuts });
  };
}
