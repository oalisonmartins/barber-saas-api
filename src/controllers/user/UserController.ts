import type { Request, Response } from "express";
import type { AuthUserService } from "@/services/user/AuthUserService";
import type { CreateUserService } from "@/services/user/CreateUserService";
import type { GetUserDetailsService } from "@/services/user/GetUserDetailsService";
import type { UpdateUserService } from "@/services/user/UpdateUserService";

export class UserController {
  constructor(
    private readonly createUserService: CreateUserService,
    private readonly authUserService: AuthUserService,
    private readonly getUserDetailsService: GetUserDetailsService,
    private readonly updateUserService: UpdateUserService,
  ) {}

  create = async (req: Request, res: Response) => {
    const { name, email, password } = req.body;

    const user = await this.createUserService.execute({ name, email, password });

    return res.status(201).json({ user });
  };

  auth = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    const session = await this.authUserService.execute({ email, password });

    return res.status(200).json({ session });
  };

  getDetails = async (req: Request, res: Response) => {
    const userId = req.userId;

    const user = await this.getUserDetailsService.execute({ userId });

    return res.status(200).json({ user });
  };

  update = async (req: Request, res: Response) => {
    const userId = req.userId;
    const { name, address } = req.body;

    const updatedUser = await this.updateUserService.execute({
      userId,
      name,
      address,
    });

    return res.status(200).json({ updatedUser });
  };
}
