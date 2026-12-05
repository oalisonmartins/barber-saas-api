import type { Request, Response } from "express";
import { UpdateUserService } from "@/services/user/UpdateUserService";

export class UpdateUserController {
  async handle(req: Request, res: Response) {
    const { name, address } = req.body;
    const userId = req.userId;

    const updateUserService = new UpdateUserService();
    const user = await updateUserService.execute({
      userId,
      data: { name, address },
    });

    return res.status(200).json({ user });
  }
}
