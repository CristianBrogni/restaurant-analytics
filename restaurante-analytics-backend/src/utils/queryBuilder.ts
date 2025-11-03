export function buildBaseWhereClause(filters: any, tableAlias = "t"): string {
  const conditions: string[] = [];
  if (filters.start_date)
    conditions.push(
      `DATE(${tableAlias}.created_at) >= '${filters.start_date}'`
    );
  if (filters.end_date)
    conditions.push(`DATE(${tableAlias}.created_at) <= '${filters.end_date}'`);
  if (filters.brand_id) {
    conditions.push(`${tableAlias}.sub_brand_id IN (
      SELECT id FROM sub_brands WHERE brand_id = ${filters.brand_id}
    )`);
  }
  if (filters.sub_brand_id)
    conditions.push(`${tableAlias}.sub_brand_id = ${filters.sub_brand_id}`);
  if (filters.store_id)
    conditions.push(`${tableAlias}.store_id = ${filters.store_id}`);
  return conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
}
