import { CustomerFilters } from "../types/filters";
import { buildBaseWhereClause } from "./queryBuilder";

export function buildCustomerWhere(filters: CustomerFilters): string {
  const f = filters || {};
  let where = buildBaseWhereClause(f, "c");
  const extra: string[] = [];
  if (f.gender) extra.push(`c.gender = '${f.gender}'`);
  if (f.min_birth_date) extra.push(`c.birth_date >= '${f.min_birth_date}'`);
  if (f.max_birth_date) extra.push(`c.birth_date <= '${f.max_birth_date}'`);
  if (f.has_multiple_purchases)
    extra.push(
      `c.id IN (SELECT customer_id FROM sales GROUP BY customer_id HAVING COUNT(*) > 1)`
    );
  if (f.channel_id) {
    const saleConditions: string[] = [
      `channel_id = ${f.channel_id}`,
      `customer_id IS NOT NULL`,
    ];
    if (f.start_date)
      saleConditions.push(`DATE(created_at) >= '${f.start_date}'`);
    if (f.end_date) saleConditions.push(`DATE(created_at) <= '${f.end_date}'`);
    extra.push(
      `c.id IN (SELECT DISTINCT customer_id FROM sales WHERE ${saleConditions.join(
        " AND "
      )})`
    );
  }
  if (extra.length > 0)
    where += where
      ? " AND " + extra.join(" AND ")
      : "WHERE " + extra.join(" AND ");
  return where;
}
