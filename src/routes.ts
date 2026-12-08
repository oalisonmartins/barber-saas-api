import { Router } from "express";
import { AuthUserController } from "@/controllers/user/AuthUserController";
import { GetUserDetailsController } from "@/controllers/user/GetUserDetailsController";
import { isAuthenticated } from "@/middlewares/is-authenticated";
import { AppointmentController } from "./controllers/appointment/AppointmentController";
import { HaircutController } from "./controllers/haircut/HaircutController";
import { SubscriptionController } from "./controllers/subscription/SubscriptionController";
import { CreateUserController } from "./controllers/user/CreateUserController";
import { UpdateUserController } from "./controllers/user/UpdateUserController";
import { CreateAppointmentService } from "./services/appointment/CreateAppointmentService";
import { GetAppointmentsListService } from "./services/appointment/GetAppointmentsListService";
import { UpdateAppointmentService } from "./services/appointment/UpdateAppointmentService";
import { CreateHaircutService } from "./services/haircut/CreateHaircutService";
import { GetHaircutDetailsService } from "./services/haircut/GetHaircutDetailsService";
import { GetHaircutsCountService } from "./services/haircut/GetHaircutsCountService";
import { GetHaircutsListService } from "./services/haircut/GetHaircutsListService";
import { UpdateHaircutService } from "./services/haircut/UpdateHaircutService";
import { GetSubscriptionService } from "./services/subscription/GetSubscriptionService";

export const router = Router();

router.post("/users", new CreateUserController().handle);
router.post("/session", new AuthUserController().handle);
router.get("/users/me", isAuthenticated, new GetUserDetailsController().handle);
router.patch("/users", isAuthenticated, new UpdateUserController().handle);

const haircutController = new HaircutController(
  new CreateHaircutService(),
  new UpdateHaircutService(),
  new GetHaircutDetailsService(),
  new GetHaircutsCountService(),
  new GetHaircutsListService(),
);

router.post("/haircuts", isAuthenticated, haircutController.create);
router.patch("/haircuts/:haircutId", isAuthenticated, haircutController.update);
router.get("/haircuts/:haircutId", isAuthenticated, haircutController.getDetails);
router.get("/haircuts/count", isAuthenticated, haircutController.getCount);
router.get("/haircuts", isAuthenticated, haircutController.getList);

const subscriptionController = new SubscriptionController(new GetSubscriptionService());

router.get("/subscription", isAuthenticated, subscriptionController.get);

const appointmentController = new AppointmentController(
  new CreateAppointmentService(),
  new GetAppointmentsListService(),
  new UpdateAppointmentService(),
);

router.post("/appointments", isAuthenticated, appointmentController.create);
router.patch("/appointments/:appointmentId", isAuthenticated, appointmentController.update);
router.get("/appointments", isAuthenticated, appointmentController.getList);
