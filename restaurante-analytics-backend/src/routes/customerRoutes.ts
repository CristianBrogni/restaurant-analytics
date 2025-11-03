import { Router } from "express";
import { getStats, list } from "../controllers/customerController";

const router = Router();

router.get("/stats", getStats);
router.get("/list", list);

export default router;
