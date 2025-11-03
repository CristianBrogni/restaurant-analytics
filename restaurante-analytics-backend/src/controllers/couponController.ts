import { Request, Response } from "express";
import * as CouponService from "../services/couponService";

export async function summary(req: Request, res: Response) {
  try {
    const data = await CouponService.summary(req.query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar resumo de cupons" });
  }
}

export async function usage(req: Request, res: Response) {
  try {
    const data = await CouponService.usage(req.query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar uso de cupons" });
  }
}
