import type { Request, Response } from "express";
import type { UserService } from "@/services/user/UserService";

export class UserController {
  constructor(private readonly userService: UserService) {}

  create = async (req: Request, res: Response) => {
    const { name, email, password } = req.body;

    const user = await this.userService.create({ name, email, password });

    return res.status(201).json({ user });
  };

  auth = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    const session = await this.userService.auth({ email, password });

    return res.status(200).json({ session });
  };

  getDetails = async (req: Request, res: Response) => {
    const userId = req.userId;

    const user = await this.userService.getDetails({ userId });

    return res.status(200).json({ user });
  };

  update = async (req: Request, res: Response) => {
    const userId = req.userId;
    const { name, address } = req.body;

    const updatedUser = await this.userService.update({
      userId,
      name,
      address,
    });

    return res.status(200).json({ updatedUser });
  };
}
