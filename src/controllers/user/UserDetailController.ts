import type { Request, Response } from "express";
import { UserDetailService } from "@/services/user/UserDetailService";

export class UserDetailController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;

    const userDetailService = new UserDetailService();
    const user = await userDetailService.execute({ userId });

    return res.status(200).json({ user });
  }
}
