import { CouponFilters } from "../types/filters";
import { buildBaseWhereClause } from "./queryBuilder";

export function buildCouponWhere(filters: CouponFilters): string {
  const f = filters || {};
  let where = buildBaseWhereClause(f, "c");
  const extra: string[] = [];
  if (typeof f.is_active === "boolean")
    extra.push(`c.is_active = ${f.is_active ? "true" : "false"}`);
  if (f.valid_from) extra.push(`c.valid_from >= '${f.valid_from}'`);
  if (f.valid_until) extra.push(`c.valid_until <= '${f.valid_until}'`);
  if (extra.length > 0)
    where += where
      ? " AND " + extra.join(" AND ")
      : "WHERE " + extra.join(" AND ");
  return where;
}
