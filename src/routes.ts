import type { FastifyPluginAsyncZod } from "@fastify/type-provider-zod";
import { isAuthenticated } from "@/middlewares/is-authenticated";
import { AppointmentController } from "./controllers/appointment/AppointmentController";
import { HaircutController } from "./controllers/haircut/HaircutController";
import { SubscriptionController } from "./controllers/subscription/SubscriptionController";
import { UserController } from "./controllers/user/UserController";
import { AppointmentService } from "./services/appointment/AppointmentService";
import { HaircutService } from "./services/haircut/HaircutService";
import { SubscriptionService } from "./services/subscription/SubscriptionService";
import { UserService } from "./services/user/UserService";

export const router: FastifyPluginAsyncZod = async (app) => {
  const userController = new UserController(new UserService());
  app.post("/users", userController.create);
  app.post("/session", {
    handler: userController.auth,
  });
  app.get("/users/me", {
    preHandler: isAuthenticated,
    handler: userController.getDetails,
  });
  app.patch("/users", {
    preHandler: isAuthenticated,
    handler: userController.update,
  });

  const haircutController = new HaircutController(new HaircutService());
  app.post("/haircuts", {
    preHandler: isAuthenticated,
    handler: haircutController.create,
  });
  app.patch("/haircuts/:haircutId", {
    preHandler: isAuthenticated,
    handler: haircutController.update,
  });
  app.get("/haircuts/count", {
    preHandler: isAuthenticated,
    handler: haircutController.getCount,
  });
  app.get("/haircuts/:haircutId", {
    preHandler: isAuthenticated,
    handler: haircutController.getDetails,
  });
  app.get("/haircuts", {
    preHandler: isAuthenticated,
    handler: haircutController.getList,
  });

  const subscriptionController = new SubscriptionController(new SubscriptionService());
  app.get("/subscription", {
    preHandler: isAuthenticated,
    handler: subscriptionController.get,
  });

  const appointmentController = new AppointmentController(new AppointmentService());
  app.post("/appointments", {
    preHandler: isAuthenticated,
    handler: appointmentController.create,
  });
  app.patch("/appointments/:appointmentId", {
    preHandler: isAuthenticated,
    handler: appointmentController.update,
  });
  app.get("/appointments", {
    preHandler: isAuthenticated,
    handler: appointmentController.getList,
  });
};
