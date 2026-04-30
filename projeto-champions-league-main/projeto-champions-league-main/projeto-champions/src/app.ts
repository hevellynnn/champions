import express, { Request, Response, NextFunction } from "express";
import router from "./routes";
import cors from "cors";

function createApp() {
  const app = express();

  app.use(express.json());

  const corsOptions = {
    origin: ["http://felipao.sistem.com", "http://gov.br", "http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true
  };

  app.use(cors(corsOptions));

  // Middleware de log
  app.use((req: Request, res: Response, next: NextFunction) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
  });

  app.use("/api", router);

  // Handler para rotas não encontradas (404)
  app.use((req: Request, res: Response) => {
    res.status(404).json({ error: 'Endpoint não encontrado' });
  });

  // Middleware de tratamento de erro global
  app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Erro interno do servidor' });
  });

  return app;
}

export default createApp;
