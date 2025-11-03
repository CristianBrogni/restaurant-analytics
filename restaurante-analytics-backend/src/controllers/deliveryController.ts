import { Request, Response } from "express";
import * as DeliveryService from "../services/deliveryService";

export async function getSummary(req: Request, res: Response) {
  try {
    const data = await DeliveryService.summary(req.query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar resumo de entregas" });
  }
}

export async function getByStatus(req: Request, res: Response) {
  try {
    const data = await DeliveryService.byStatus(req.query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar entregas por status" });
  }
}

export async function getCouriers(req: Request, res: Response) {
  try {
    const data = await DeliveryService.couriers(req.query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar entregadores" });
  }
}
