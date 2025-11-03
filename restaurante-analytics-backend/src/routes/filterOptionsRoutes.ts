import { Router } from "express";
import {
  getBrands,
  getSubBrands,
  getStores,
  getChannels,
  getPaymentTypes,
  getCustomers,
  getSalesStatuses,
  getSalesOrigins,
  getCategories,
  getProducts,
} from "../controllers/filterOptionsController";

const router = Router();

router.get("/brands", getBrands);
router.get("/sub-brands", getSubBrands);
router.get("/stores", getStores);
router.get("/channels", getChannels);
router.get("/payment-types", getPaymentTypes);
router.get("/customers", getCustomers);
router.get("/sales-statuses", getSalesStatuses);
router.get("/sales-origins", getSalesOrigins);
router.get("/categories", getCategories);
router.get("/products", getProducts);

export default router;
