import type { Request, Response } from "express";
import { GetUserDetailsService } from "@/services/user/GetUserDetailsService";

export class GetUserDetailsController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;

    const getuserDetailsService = new GetUserDetailsService();
    const user = await getuserDetailsService.execute({ userId });

    return res.status(200).json({ user });
  }
}
