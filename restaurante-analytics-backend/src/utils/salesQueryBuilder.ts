import { SalesFilters } from "../types/filters";
import { buildBaseWhereClause } from "./queryBuilder";

export function buildSalesWhere(filters: SalesFilters): string {
  const f = filters || {};
  let where = buildBaseWhereClause(f, "s");
  const extra: string[] = [];
  if (f.channel_id) extra.push(`s.channel_id = ${f.channel_id}`);
  if (f.customer_id) extra.push(`s.customer_id = ${f.customer_id}`);
  if (f.sale_status_desc)
    extra.push(`s.sale_status_desc = '${f.sale_status_desc}'`);
  if (f.origin) extra.push(`s.origin = '${f.origin}'`);
  if (f.min_total_amount) extra.push(`s.total_amount >= ${f.min_total_amount}`);
  if (f.max_total_amount) extra.push(`s.total_amount <= ${f.max_total_amount}`);
  if (extra.length > 0)
    where += where
      ? " AND " + extra.join(" AND ")
      : "WHERE " + extra.join(" AND ");
  return where;
}
