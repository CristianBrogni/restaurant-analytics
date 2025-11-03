import { PaymentFilters } from "../types/filters";
import { buildBaseWhereClause } from "./queryBuilder";

export function buildPaymentWhere(filters: PaymentFilters): string {
  const f = filters || {};
  let where = buildBaseWhereClause(f, "s");
  const extra: string[] = [];
  if (f.payment_type_id) extra.push(`p.payment_type_id = ${f.payment_type_id}`);
  if (typeof f.is_online === "boolean")
    extra.push(`p.is_online = ${f.is_online ? "true" : "false"}`);
  if (f.channel_id) extra.push(`s.channel_id = ${f.channel_id}`);
  if (extra.length > 0)
    where += where
      ? " AND " + extra.join(" AND ")
      : "WHERE " + extra.join(" AND ");
  return where;
}
