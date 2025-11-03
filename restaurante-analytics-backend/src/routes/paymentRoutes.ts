import { Router } from "express";
import { summary, byType } from "../controllers/paymentController";

const router = Router();

router.get("/summary", summary);
router.get("/by-type", byType);

export default router;
