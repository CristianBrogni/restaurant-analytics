import { buildSalesWhere } from "../utils/salesQueryBuilder";
import {
  fetchRevenueByDay,
  fetchRevenueByChannel,
  fetchTicketAverage,
  fetchTopProducts,
  fetchTopProductsCount,
  fetchRevenueByStore,
  fetchRevenueBySubBrand,
  fetchRevenueByCategory,
} from "../repositories/salesRepository";

export async function revenueByDay(filters: any) {
  const where = buildSalesWhere(filters);
  return await fetchRevenueByDay(where);
}

export async function revenueByChannel(filters: any) {
  const where = buildSalesWhere(filters);
  return await fetchRevenueByChannel(where);
}

export async function ticketAverage(filters: any) {
  const where = buildSalesWhere(filters);
  return await fetchTicketAverage(where);
}

function buildProductAdditionalConditions(filters: any): string {
  let conditions = "";
  if (filters.category_id) {
    conditions += ` AND p.category_id = ${filters.category_id}`;
  }
  if (filters.product_id) {
    conditions += ` AND p.id = ${filters.product_id}`;
  }
  return conditions;
}

export async function topProducts(filters: any) {
  const where = buildSalesWhere(filters);
  const limit = Number((filters as any).limit) || 10;
  const page = Number((filters as any).page) || 1;
  const offset = (page - 1) * limit;

  const additionalConditions = buildProductAdditionalConditions(filters);

  const [rows, total] = await Promise.all([
    fetchTopProducts(where, additionalConditions, limit, offset),
    fetchTopProductsCount(where, additionalConditions),
  ]);

  return {
    data: rows,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

function addBrandConditionToWhere(
  where: string,
  brandId: number,
  condition: string
): string {
  if (!brandId) return where;
  const brandCondition = `(${condition})`;
  return where ? `${where} AND ${brandCondition}` : `WHERE ${brandCondition}`;
}

export async function revenueByStore(filters: any) {
  // Build base where clause without brand_id filter first
  const filtersWithoutBrand = { ...filters };
  delete filtersWithoutBrand.brand_id;
  let where = buildSalesWhere(filtersWithoutBrand);

  // Add brand_id condition that checks both sub_brand_id and store's brand_id
  if (filters.brand_id) {
    const condition = `s.sub_brand_id IN (SELECT id FROM sub_brands WHERE brand_id = ${filters.brand_id}) OR st.brand_id = ${filters.brand_id}`;
    where = addBrandConditionToWhere(where, filters.brand_id, condition);
  }

  return await fetchRevenueByStore(where);
}

export async function revenueBySubBrand(filters: any) {
  // Build base where clause without brand_id filter first
  const filtersWithoutBrand = { ...filters };
  delete filtersWithoutBrand.brand_id;
  let where = buildSalesWhere(filtersWithoutBrand);

  // Add brand_id condition that checks both sub_brand_id and store's brand_id
  if (filters.brand_id) {
    const condition = `s.sub_brand_id IN (SELECT id FROM sub_brands WHERE brand_id = ${filters.brand_id}) OR EXISTS (SELECT 1 FROM stores st2 WHERE st2.id = s.store_id AND st2.brand_id = ${filters.brand_id})`;
    where = addBrandConditionToWhere(where, filters.brand_id, condition);
  }

  return await fetchRevenueBySubBrand(where);
}

export async function revenueByCategory(filters: any) {
  const where = buildSalesWhere(filters);
  const additionalConditions = buildProductAdditionalConditions(filters);

  return await fetchRevenueByCategory(where, additionalConditions);
}
