import { buildProductWhere } from "../utils/productQueryBuilder";
import { buildSalesWhere } from "../utils/salesQueryBuilder";
import {
  fetchProducts,
  fetchTopProducts,
} from "../repositories/productRepository";

export async function listProducts(filters: any) {
  const where = buildProductWhere(filters);
  const limit = Number((filters || {}).limit) || 50;
  return await fetchProducts(where, limit);
}

export async function topProducts(filters: any) {
  // Para top products, usamos filtros de vendas
  const whereSales = buildSalesWhere(filters);
  const limit = Number((filters || {}).limit) || 5;
  return await fetchTopProducts(whereSales, limit);
}
