import { buildPaymentWhere } from "../utils/paymentQueryBuilder";
import {
  fetchPaymentsSummary,
  fetchPaymentsByType,
} from "../repositories/paymentRepository";

export async function getSummary(filters: any) {
  const where = buildPaymentWhere(filters);
  return await fetchPaymentsSummary(where);
}

export async function getByType(filters: any) {
  const where = buildPaymentWhere(filters);
  return await fetchPaymentsByType(where);
}
