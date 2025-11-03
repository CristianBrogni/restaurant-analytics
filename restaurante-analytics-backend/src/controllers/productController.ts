import { Request, Response } from "express";
import * as ProductService from "../services/productService";

export async function list(req: Request, res: Response) {
  try {
    const data = await ProductService.listProducts(req.query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Erro ao listar produtos" });
  }
}

export async function top(req: Request, res: Response) {
  try {
    const data = await ProductService.topProducts(req.query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar top produtos" });
  }
}
