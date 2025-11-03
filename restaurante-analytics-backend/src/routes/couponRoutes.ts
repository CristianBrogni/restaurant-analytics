import { Router } from "express";
import { summary, usage } from "../controllers/couponController";

const router = Router();

router.get("/summary", summary);
router.get("/usage", usage);

export default router;
