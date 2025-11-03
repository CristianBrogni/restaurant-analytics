import { Request, Response } from "express";
import * as SalesService from "../services/salesService";
import { roundToDecimals } from "../utils/formatters";

export async function getRevenueByDay(req: Request, res: Response) {
  try {
    const data = await SalesService.revenueByDay(req.query);
    const formatted = data.map((row: any) => ({
      day: row.day,
      revenue: roundToDecimals(Number(row.revenue), 2),
    }));
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar faturamento diário" });
  }
}

export async function getRevenueByChannel(req: Request, res: Response) {
  try {
    const data = await SalesService.revenueByChannel(req.query);
    const formatted = data.map((row: any) => ({
      channel: row.channel,
      revenue: roundToDecimals(Number(row.revenue), 2),
    }));
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar faturamento por canal" });
  }
}

export async function getTicketAverage(req: Request, res: Response) {
  try {
    const data = await SalesService.ticketAverage(req.query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Erro ao calcular ticket médio" });
  }
}

export async function getTopProducts(req: Request, res: Response) {
  try {
    const result = await SalesService.topProducts(req.query);
    const formatted = result.data.map((row: any) => {
      const revenueRounded = roundToDecimals(Number(row.revenue), 2);
      return {
        product: row.product,
        total_qty: row.total_qty,
        revenue: revenueRounded,
      };
    });

    // If pagination info exists, return paginated response
    if (result.pagination) {
      res.json({
        data: formatted,
        pagination: result.pagination,
      });
    } else {
      // Backward compatibility: return just the array
      res.json(formatted);
    }
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar produtos mais vendidos" });
  }
}

export async function getRevenueByStore(req: Request, res: Response) {
  try {
    const data = await SalesService.revenueByStore(req.query);
    const formatted = data.map((row: any) => ({
      store: row.store,
      revenue: roundToDecimals(Number(row.revenue), 2),
    }));
    res.json(formatted);
  } catch (err) {
    console.error("Erro ao buscar faturamento por loja:", err);
    res.status(500).json({ error: "Erro ao buscar faturamento por loja" });
  }
}

export async function getRevenueBySubBrand(req: Request, res: Response) {
  try {
    const data = await SalesService.revenueBySubBrand(req.query);
    const formatted = data.map((row: any) => ({
      sub_brand: row.sub_brand,
      revenue: roundToDecimals(Number(row.revenue), 2),
    }));
    res.json(formatted);
  } catch (err) {
    console.error("Erro ao buscar faturamento por submarca:", err);
    res.status(500).json({ error: "Erro ao buscar faturamento por submarca" });
  }
}

export async function getRevenueByCategory(req: Request, res: Response) {
  try {
    const data = await SalesService.revenueByCategory(req.query);
    const formatted = data.map((row: any) => ({
      category: row.category,
      revenue: roundToDecimals(Number(row.revenue), 2),
    }));
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar faturamento por categoria" });
  }
}
