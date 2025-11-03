import { Request, Response } from "express";
import * as PaymentService from "../services/paymentService";

export async function summary(req: Request, res: Response) {
  try {
    const data = await PaymentService.getSummary(req.query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar resumo de pagamentos" });
  }
}

export async function byType(req: Request, res: Response) {
  try {
    const data = await PaymentService.getByType(req.query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar pagamentos por tipo" });
  }
}
