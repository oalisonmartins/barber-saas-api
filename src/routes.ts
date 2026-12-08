import { Router } from "express";
import { AuthUserController } from "@/controllers/user/AuthUserController";
import { UserDetailController } from "@/controllers/user/UserDetailController";
import { isAuthenticated } from "@/middlewares/is-authenticated";
import { CountHaircutsController } from "./controllers/haircut/CountHaircutsController";
import { CreateHaircutController } from "./controllers/haircut/CreateHaircutController";
import { ListHaircutsController } from "./controllers/haircut/ListHaircutsController";
import { UpdateHaircutController } from "./controllers/haircut/UpdateHaircutController";
import { GetSubscriptionController } from "./controllers/subscription/GetSubscriptionController";
import { CreateUserController } from "./controllers/user/CreateUserController";
import { UpdateUserController } from "./controllers/user/UpdateUserController";

export const router = Router();

router.post("/users", new CreateUserController().handle);
router.post("/session", new AuthUserController().handle);
router.get("/me", isAuthenticated, new UserDetailController().handle);
router.patch("/users", isAuthenticated, new UpdateUserController().handle);

router.post("/haircuts", isAuthenticated, new CreateHaircutController().handle);
router.get("/haircuts", isAuthenticated, new ListHaircutsController().handle);
router.patch(
  "/haircuts/:haircutId",
  isAuthenticated,
  new UpdateHaircutController().handle,
);
router.get(
  "/haircuts/count",
  isAuthenticated,
  new CountHaircutsController().handle,
);

router.get(
  "/subscription",
  isAuthenticated,
  new GetSubscriptionController().handle,
);
