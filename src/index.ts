import "dotenv/config";

import cors from "cors";
import Express from "express";
import { errorHandler } from "./middlewares/error-handler";
import { router } from "./routes";

const app = Express();

app.use(Express.json());
app.use(cors());

app.use(router);

app.use(errorHandler);

const port = process.env.PORT ?? 3333;

app.listen(port, () => {
  console.log(`API rodando na porta ${port}!!`);
});
