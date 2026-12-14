import "dotenv/config";

import fastifyCors from "@fastify/cors";
import { serializerCompiler, validatorCompiler } from "@fastify/type-provider-zod";
import Fastify from "fastify";
import { errorHandler } from "./middlewares/error-handler";
import { appointmentRoutes } from "./routes/appointment";
import { haircutRoutes } from "./routes/haircut";
import { subscriptionRoutes } from "./routes/subscription";
import { userRoutes } from "./routes/user";

const app = Fastify();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(fastifyCors, {
  methods: ["GET", "HEAD", "PUT", "POST", "PATCH", "DELETE"],
});

app.register(userRoutes);
app.register(haircutRoutes);
app.register(appointmentRoutes);
app.register(subscriptionRoutes);

app.setErrorHandler(errorHandler);

const port = Number(process.env.PORT ?? 3333);

app.listen({ port, host: "0.0.0.0" }, (error) => {
  if (error) {
    console.error(error);
    process.exit(1);
  }
  console.log(`API rodando na porta ${port}!!`);
});
