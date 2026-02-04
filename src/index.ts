import express, { Request, Response } from "express";
import { pool } from "../config/database";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Rota de health check
app.get("/api/health", async (_req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      status: "OK",
      database: "Conectado",
      timestamp: result.rows[0].now,
    });
  } catch (error) {
    res.status(500).json({
      status: "Erro",
      database: "Desconectado",
      error: error instanceof Error ? error.message : "Erro desconhecido",
    });
  }
});

// Exemplo de rota que consulta o banco
app.get("/api/exemplo", async (_req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT 1 as id, $1 as mensagem", [
      "API funcionando!",
    ]);
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : "Erro desconhecido",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
