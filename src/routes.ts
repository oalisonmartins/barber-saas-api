import { Router } from "express";
import { AuthUserController } from "@/controllers/user/AuthUserController";
import { UserDetailController } from "@/controllers/user/UserDetailController";
import { isAuthenticated } from "@/middlewares/is-authenticated";
import { CreateUserController } from "./controllers/user/CreateUserController";

export const router = Router();

router.post("/users", new CreateUserController().handle);
router.post("/session", new AuthUserController().handle);
router.get("/me", isAuthenticated, new UserDetailController().handle);
