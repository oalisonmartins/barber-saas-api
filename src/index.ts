import "dotenv/config";

import fastifyCors from "@fastify/cors";
import { serializerCompiler, validatorCompiler } from "@fastify/type-provider-zod";
import Fastify from "fastify";
import { errorHandler } from "./middlewares/error-handler";
import { router } from "./routes";

const app = Fastify();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(fastifyCors, {
  methods: ["GET", "HEAD", "PUT", "POST", "PATCH", "DELETE"],
});

app.register(router);

app.setErrorHandler(errorHandler);

const port = Number(process.env.PORT ?? 3333);

app.listen({ port, host: "0.0.0.0" }, (error) => {
  if (error) {
    console.error(error);
    process.exit(1);
  }
  console.log(`API rodando na porta ${port}!!`);
});
