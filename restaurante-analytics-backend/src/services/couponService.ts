import { buildCouponWhere } from "../utils/couponQueryBuilder";
import { buildSalesWhere } from "../utils/salesQueryBuilder";
import {
  fetchCouponSummary,
  fetchCouponUsage,
} from "../repositories/couponRepository";

export async function summary(filters: any) {
  const where = buildCouponWhere(filters);
  return await fetchCouponSummary(where);
}

export async function usage(filters: any) {
  const whereSales = buildSalesWhere(filters);
  return await fetchCouponUsage(whereSales);
}
