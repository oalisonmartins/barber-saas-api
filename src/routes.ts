import { Router } from "express";
import { isAuthenticated } from "@/middlewares/is-authenticated";
import { AppointmentController } from "./controllers/appointment/AppointmentController";
import { HaircutController } from "./controllers/haircut/HaircutController";
import { SubscriptionController } from "./controllers/subscription/SubscriptionController";
import { UserController } from "./controllers/user/UserController";
import { AppointmentService } from "./services/appointment/AppointmentService";
import { HaircutService } from "./services/haircut/HaircutService";
import { SubscriptionService } from "./services/subscription/SubscriptionService";
import { UserService } from "./services/user/UserService";

export const router = Router();

const userController = new UserController(new UserService());
router.post("/users", userController.create);
router.post("/session", userController.auth);
router.get("/users/me", isAuthenticated, userController.getDetails);
router.patch("/users", isAuthenticated, userController.update);

const haircutController = new HaircutController(new HaircutService());
router.post("/haircuts", isAuthenticated, haircutController.create);
router.patch("/haircuts/:haircutId", isAuthenticated, haircutController.update);
router.get("/haircuts/:haircutId", isAuthenticated, haircutController.getDetails);
router.get("/haircuts/count", isAuthenticated, haircutController.getCount);
router.get("/haircuts", isAuthenticated, haircutController.getList);

const subscriptionController = new SubscriptionController(new SubscriptionService());
router.get("/subscription", isAuthenticated, subscriptionController.get);

const appointmentController = new AppointmentController(new AppointmentService());
router.post("/appointments", isAuthenticated, appointmentController.create);
router.patch("/appointments/:appointmentId", isAuthenticated, appointmentController.update);
router.get("/appointments", isAuthenticated, appointmentController.getList);
