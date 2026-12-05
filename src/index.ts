import "dotenv/config";

import cors from "cors";
import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { router } from "./routes";

const app = express();

app.use(cors({ origin: ["http://localhost:3333"], credentials: true }));
app.use(express.json());

app.use(router);

app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: "Rota não encontrada." });
});

app.use((error: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(error);
  res.status(500).json({ message: "Ops, ocorreu um erro inesperado." });
});

const port = Number(process.env.PORT) || 3333;

app.listen(port, () => console.log(`App rodando na porta ${port}`));
