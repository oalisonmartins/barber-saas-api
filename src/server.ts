import "dotenv/config";

import { buildApp } from "./app";

const app = buildApp();

try {
  await app.listen({
    port: Number(process.env.PORT),
    host: "localhost",
  });

  console.log(`App rodando na porta ${process.env.PORT}`);
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
