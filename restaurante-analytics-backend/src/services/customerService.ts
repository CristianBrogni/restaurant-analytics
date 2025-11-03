import { buildCustomerWhere } from "../utils/customerQueryBuilder";
import {
  fetchCustomerStats,
  fetchCustomers,
  fetchCustomersCount,
} from "../repositories/customerRepository";

export async function getCustomerStats(filters: any) {
  const where = buildCustomerWhere(filters);
  return await fetchCustomerStats(where);
}

export async function listCustomers(filters: any) {
  const where = buildCustomerWhere(filters);
  const limit = Number((filters || {}).limit) || 50;
  const page = Number((filters || {}).page) || 1;
  const offset = (page - 1) * limit;

  const [data, total] = await Promise.all([
    fetchCustomers(where, limit, offset),
    fetchCustomersCount(where),
  ]);

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}
