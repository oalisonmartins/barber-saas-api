import { Router } from "express";
import { AuthUserController } from "@/controllers/AuthUserController";
import { UserDetailController } from "@/controllers/UserDetailController";
import { isAuthenticated } from "@/middlewares/is-authenticated";
import { CreateUserController } from "./controllers/CreateUserController";

export const router = Router();

router.post("/users", new CreateUserController().handle);
router.post("/session", new AuthUserController().handle);
router.get("/me", isAuthenticated, new UserDetailController().handle);
