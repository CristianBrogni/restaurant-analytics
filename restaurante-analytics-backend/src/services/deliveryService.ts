import { buildDeliveryWhere } from "../utils/deliveryQueryBuilder";
import {
  fetchDeliverySummary,
  fetchDeliveryByStatus,
  fetchCouriers,
} from "../repositories/deliveryRepository";

export async function summary(filters: any) {
  const where = buildDeliveryWhere(filters);
  return await fetchDeliverySummary(where);
}

export async function byStatus(filters: any) {
  const where = buildDeliveryWhere(filters);
  return await fetchDeliveryByStatus(where);
}

export async function couriers(filters: any) {
  const where = buildDeliveryWhere(filters);
  return await fetchCouriers(where);
}
