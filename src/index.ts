import "dotenv/config";

import { NeonDbError } from "@neondatabase/serverless";
import cors from "cors";
import { DrizzleQueryError } from "drizzle-orm";
import Express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { router } from "./routes";

const app = Express();

app.use(Express.json());
app.use(cors());

app.use(router);

app.use((error: Error, req: Request, res: Response, _next: NextFunction) => {
  const errorPath = req.url;

  const send = (statusCode: number, message: string) => {
    return res.status(statusCode).send({
      statusCode,
      message,
      path: errorPath,
    });
  };

  if (error instanceof DrizzleQueryError) {
    if (error.cause instanceof NeonDbError) {
      switch (error.cause.code) {
        case "23505":
          return send(409, "Resource already exists.");
        case "23503":
          return send(409, `${error.cause.constraint} constraint violated.`);
        case "22P02":
          return send(409, "Invalid input format.");
      }
    }

    console.error(error.cause);
    return send(500, "Internal Server Error.");
  }

  if (error instanceof Error) {
    return send(400, error.message);
  }

  return send(500, "Internal Server Error.");
});

const port = process.env.PORT ?? 3333;

app.listen(port, () => {
  console.log(`API rodando na porta ${port}!!`);
});
