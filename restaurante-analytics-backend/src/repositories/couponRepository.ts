import { pool } from "../db/db";

export async function fetchCouponSummary(where: string) {
  const query = `
    SELECT COUNT(c.id)::int AS total_coupons,
           SUM(CASE WHEN c.is_active THEN 1 ELSE 0 END)::int AS active_coupons
    FROM coupons c
    ${where};
  `;
  const { rows } = await pool.query(query);
  return rows[0];
}

export async function fetchCouponUsage(whereSales: string) {
  const query = `
    SELECT c.code, COUNT(cs.id)::int AS uses, COALESCE(SUM(cs.value), 0)::float8 AS total_discount
    FROM coupon_sales cs
    JOIN coupons c ON c.id = cs.coupon_id
    JOIN sales s ON s.id = cs.sale_id
    ${whereSales}
    GROUP BY c.code
    ORDER BY uses DESC;
  `;
  const { rows } = await pool.query(query);
  return rows;
}
