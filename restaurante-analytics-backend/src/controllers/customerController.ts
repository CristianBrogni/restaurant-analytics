import { Request, Response } from "express";
import * as CustomerService from "../services/customerService";

export async function getStats(req: Request, res: Response) {
  try {
    const data = await CustomerService.getCustomerStats(req.query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar estatísticas de clientes" });
  }
}

export async function list(req: Request, res: Response) {
  try {
    const data = await CustomerService.listCustomers(req.query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Erro ao listar clientes" });
  }
}
