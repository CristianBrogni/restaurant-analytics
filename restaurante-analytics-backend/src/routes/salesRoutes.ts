import { Router } from "express";
import {
  getRevenueByDay,
  getRevenueByChannel,
  getTicketAverage,
  getTopProducts,
  getRevenueByStore,
  getRevenueBySubBrand,
  getRevenueByCategory,
} from "../controllers/salesController";

const router = Router();

router.get("/revenue-daily", getRevenueByDay);
router.get("/revenue-by-channel", getRevenueByChannel);
router.get("/revenue-by-store", getRevenueByStore);
router.get("/revenue-by-sub-brand", getRevenueBySubBrand);
router.get("/revenue-by-category", getRevenueByCategory);
router.get("/ticket-average", getTicketAverage);
router.get("/top-products", getTopProducts);

export default router;
