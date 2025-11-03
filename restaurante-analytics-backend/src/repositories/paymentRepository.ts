import { pool } from "../db/db";

export async function fetchPaymentsSummary(where: string) {
  const query = `
    SELECT COALESCE(SUM(p.value), 0)::float8 AS total_value
    FROM payments p
    INNER JOIN sales s ON s.id = p.sale_id
    ${where};
  `;
  const { rows } = await pool.query(query);
  return rows[0];
}

export async function fetchPaymentsByType(where: string) {
  const query = `
    SELECT pt.description AS payment_type, COALESCE(SUM(p.value), 0)::float8 AS total
    FROM payments p
    INNER JOIN sales s ON s.id = p.sale_id
    LEFT JOIN payment_types pt ON pt.id = p.payment_type_id
    ${where}
    GROUP BY pt.description
    ORDER BY total DESC;
  `;
  const { rows } = await pool.query(query);
  return rows;
}
