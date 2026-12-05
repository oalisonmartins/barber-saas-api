import { Router } from "express";
import { AuthController } from "@/controllers/AuthController";
import { UserController } from "@/controllers/UserController";
import { authenticationMiddleware } from "@/middlewares/authenticationMiddleware";

export const router = Router();

router.post("/auth/sign-up", new AuthController().signUp);
router.post("/auth/sign-in", new AuthController().signIn);
router.get(
  "/users/me",
  authenticationMiddleware,
  new UserController().getDetails,
);
