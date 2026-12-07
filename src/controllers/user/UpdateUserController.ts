import type { Request, Response } from "express";
import { UpdateUserService } from "@/services/user/UpdateUserService";

export class UpdateUserController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;
    const { name, address } = req.body;

    const updateUserService = new UpdateUserService();
    const updatedUser = await updateUserService.execute({
      userId,
      name,
      address,
    });

    return res.status(200).json({ updatedUser });
  }
}
