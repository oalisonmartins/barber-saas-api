import "dotenv/config";

import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";

import Fastify from "fastify";
import fastifyCors from "@fastify/cors";
import { router } from "./routes.js";

const app = Fastify({ logger: true });

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(router, { prefix: "/health" });

await app.register(fastifyCors, {
  origin: ["http://localhost:3333"],
  credentials: true,
});

try {
  await app.listen({
    port: Number(process.env.PORT) || 3333,
  });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
