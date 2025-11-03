import { Router } from "express";
import { list, top } from "../controllers/productController";

const router = Router();

router.get("/list", list);
router.get("/top", top);

export default router;
