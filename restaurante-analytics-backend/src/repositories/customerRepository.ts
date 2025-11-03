import { pool } from "../db/db";

export async function fetchCustomerStats(where: string) {
  const query = `
    SELECT
      COUNT(c.id)::int AS total_customers,
      SUM(CASE WHEN r.cnt > 1 THEN 1 ELSE 0 END)::int AS repeat_customers
    FROM customers c
    LEFT JOIN (
      SELECT customer_id, COUNT(*) AS cnt
      FROM sales
      WHERE customer_id IS NOT NULL
      GROUP BY customer_id
    ) r ON r.customer_id = c.id
    ${where};
  `;
  const { rows } = await pool.query(query);
  return rows[0];
}

export async function fetchCustomers(where: string, limit = 50, offset = 0) {
  const query = `
    SELECT c.id, c.customer_name, c.email, c.phone_number, c.gender, c.created_at
    FROM customers c
    ${where}
    ORDER BY c.created_at DESC
    LIMIT ${limit} OFFSET ${offset};
  `;
  const { rows } = await pool.query(query);
  return rows;
}

export async function fetchCustomersCount(where: string): Promise<number> {
  const query = `
    SELECT COUNT(*)::int as total
    FROM customers c
    ${where};
  `;
  const { rows } = await pool.query(query);
  return rows[0]?.total || 0;
}
