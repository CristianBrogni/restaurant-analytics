import { Router } from "express";
import {
  getSummary,
  getByStatus,
  getCouriers,
} from "../controllers/deliveryController";

const router = Router();

router.get("/summary", getSummary);
router.get("/by-status", getByStatus);
router.get("/couriers", getCouriers);

export default router;
