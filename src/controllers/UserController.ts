import type { Request, Response } from "express";
import { UserService } from "@/services/UserService";

const userService = new UserService();

export class UserController {
  async getDetails(req: Request, res: Response) {
    const user = await userService.getDetails(req.userId);

    if (!user) {
      res.status(404).json({ message: "Usuário não encontrado." });
      return;
    }

    res.status(200).json({ user });
  }
}
