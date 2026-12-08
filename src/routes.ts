import { Router } from "express";
import { AuthUserController } from "@/controllers/user/AuthUserController";
import { GetUserDetailsController } from "@/controllers/user/GetUserDetailsController";
import { isAuthenticated } from "@/middlewares/is-authenticated";
import { AppointmentController } from "./controllers/appointment/AppointmentController";
import { CreateHaircutController } from "./controllers/haircut/CreateHaircutController";
import { GetHaircutDetailsController } from "./controllers/haircut/GetHaircutDetailsController";
import { GetHaircutsCountController } from "./controllers/haircut/GetHaircutsCountController";
import { GetHaircutsListController } from "./controllers/haircut/GetHaircutsListController";
import { UpdateHaircutController } from "./controllers/haircut/UpdateHaircutController";
import { GetSubscriptionController } from "./controllers/subscription/GetSubscriptionController";
import { CreateUserController } from "./controllers/user/CreateUserController";
import { UpdateUserController } from "./controllers/user/UpdateUserController";
import { CreateAppointmentService } from "./services/appointment/CreateAppointmentService";
import { GetAppointmentsListService } from "./services/appointment/GetAppointmentsListService";
import { UpdateAppointmentService } from "./services/appointment/UpdateAppointmentService";

export const router = Router();

router.post("/users", new CreateUserController().handle);
router.post("/session", new AuthUserController().handle);
router.get("/users/me", isAuthenticated, new GetUserDetailsController().handle);
router.patch("/users", isAuthenticated, new UpdateUserController().handle);

router.post("/haircuts", isAuthenticated, new CreateHaircutController().handle);
router.get(
  "/haircuts",
  isAuthenticated,
  new GetHaircutsListController().handle,
);
router.patch(
  "/haircuts/:haircutId",
  isAuthenticated,
  new UpdateHaircutController().handle,
);
router.get(
  "/haircuts/count",
  isAuthenticated,
  new GetHaircutsCountController().handle,
);
router.get(
  "/haircuts/:haircutId",
  isAuthenticated,
  new GetHaircutDetailsController().handle,
);

router.get(
  "/subscription",
  isAuthenticated,
  new GetSubscriptionController().handle,
);

const appointmentController = new AppointmentController(
  new CreateAppointmentService(),
  new GetAppointmentsListService(),
  new UpdateAppointmentService(),
);

router.post("/appointments", isAuthenticated, appointmentController.create);
router.patch(
  "/appointments/:appointmentId",
  isAuthenticated,
  appointmentController.update,
);
router.get("/appointments", isAuthenticated, appointmentController.getList);
