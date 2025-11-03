import { ProductFilters } from "../types/filters";
import { buildBaseWhereClause } from "./queryBuilder";

export function buildProductWhere(filters: ProductFilters): string {
  const f = filters || {};
  let where = buildBaseWhereClause(f, "p");
  const extra: string[] = [];
  if (f.category_id) extra.push(`p.category_id = ${f.category_id}`);
  if (f.product_id) extra.push(`p.id = ${f.product_id}`);
  if (f.name_search)
    extra.push(`LOWER(p.name) LIKE LOWER('%${f.name_search}%')`);
  if (typeof f.is_deleted === "boolean") {
    if (f.is_deleted) extra.push(`p.deleted_at IS NOT NULL`);
    else extra.push(`p.deleted_at IS NULL`);
  }
  if (extra.length > 0)
    where += where
      ? " AND " + extra.join(" AND ")
      : "WHERE " + extra.join(" AND ");
  return where;
}
