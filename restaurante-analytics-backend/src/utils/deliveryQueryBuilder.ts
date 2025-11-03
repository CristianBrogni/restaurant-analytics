import { DeliveryFilters } from "../types/filters";
import { buildBaseWhereClause } from "./queryBuilder";

export function buildDeliveryWhere(filters: DeliveryFilters): string {
  const f = filters || {};
  let where = buildBaseWhereClause(f, "s");
  const extra: string[] = [];
  if (f.courier_name) extra.push(`d.courier_name = '${f.courier_name}'`);
  if (f.status) extra.push(`d.status = '${f.status}'`);
  if (extra.length > 0)
    where += where
      ? " AND " + extra.join(" AND ")
      : "WHERE " + extra.join(" AND ");
  return where;
}
