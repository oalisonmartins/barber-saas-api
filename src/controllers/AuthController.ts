import type { Request, Response } from "express";
import { AuthService } from "@/services/AuthService";

export class AuthController {
  async signUp(req: Request, res: Response) {
    const authService = new AuthService();
    const result = await authService.signUp(req.body);

    if (!result) {
      res.status(409).json({ message: "Usuário já existe." });
      return;
    }

    res.status(201).json(result);
  }

  async signIn(req: Request, res: Response) {
    const authService = new AuthService();
    const result = await authService.signIn(req.body);

    if (!result) {
      res.status(401).json({ message: "Credenciais inválidas." });
      return;
    }

    res.status(200).json(result);
  }
}
