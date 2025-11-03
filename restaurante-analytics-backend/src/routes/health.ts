import { Router } from "express";
import { pool } from "../db/db";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW() AS current_time");
    res.json({
      status: "ok",
      database_time: result.rows[0].current_time,
    });
  } catch (error) {
    console.error("Erro ao conectar ao banco:", error);
    res.status(500).json({
      status: "error",
      message: "Falha ao conectar ao banco de dados",
    });
  }
});

export default router;
