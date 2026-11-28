import "dotenv/config";

import fastifyCors from "@fastify/cors";

import Fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { routes } from "./routes";

const app = Fastify({ logger: true });

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.setNotFoundHandler(() => ({
  statusCode: 404,
  code: "ROUTE_NOT_FOUND",
  message: "Rota não encontrada.",
}));

await app.register(fastifyCors, {
  origin: ["http://localhost:3333"],
  credentials: true,
});

app.register(routes);

try {
  await app.listen({
    port: Number(process.env.PORT) || 3333,
  });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
