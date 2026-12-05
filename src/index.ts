import "dotenv/config";

import cors from "cors";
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
  if (error instanceof Error) {
    return res.status(400).json({
      statusCode: 400,
      message: error.message,
      path: `${req.method} ${req.url}`,
    });
  }

  return res.status(500).json({
    statusCode: 500,
    message: "Internal server error.",
    path: `${req.method} ${req.url}`,
  });
});

const port = process.env.PORT ?? 3333;

app.listen(port, () => {
  console.log(`API rodando na porta ${port}!!`);
});
