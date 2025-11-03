import { pool } from "../db/db";

export async function fetchDeliverySummary(where: string) {
  const query = `
    SELECT COUNT(d.id)::int AS total_deliveries
    FROM delivery_sales d
    INNER JOIN sales s ON s.id = d.sale_id
    ${where};
  `;
  const { rows } = await pool.query(query);
  return rows[0];
}

export async function fetchDeliveryByStatus(where: string) {
  const query = `
    SELECT d.status, COUNT(d.id)::int AS count
    FROM delivery_sales d
    INNER JOIN sales s ON s.id = d.sale_id
    ${where}
    GROUP BY d.status
    ORDER BY count DESC;
  `;
  const { rows } = await pool.query(query);
  return rows;
}

export async function fetchCouriers(where: string) {
  const query = `
    SELECT d.courier_name, COUNT(d.id)::int AS qty
    FROM delivery_sales d
    INNER JOIN sales s ON s.id = d.sale_id
    ${where}
    GROUP BY d.courier_name
    ORDER BY qty DESC;
  `;
  const { rows } = await pool.query(query);
  return rows;
}
