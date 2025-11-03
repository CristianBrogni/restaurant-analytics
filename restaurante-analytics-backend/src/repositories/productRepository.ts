import { pool } from "../db/db";

export async function fetchProducts(where: string, limit = 50) {
  const query = `
    SELECT p.id, p.name, p.category_id, p.deleted_at
    FROM products p
    ${where}
    ORDER BY p.id DESC
    LIMIT ${limit};
  `;
  const { rows } = await pool.query(query);
  return rows;
}

export async function fetchTopProducts(whereSales: string, limit = 5) {
  const query = `
    SELECT p.name AS product, SUM(ps.quantity)::float8 AS total_qty, SUM(ps.total_price)::float8 AS revenue
    FROM sales s
    JOIN product_sales ps ON ps.sale_id = s.id
    JOIN products p ON p.id = ps.product_id
    ${whereSales}
    GROUP BY p.name
    ORDER BY revenue DESC
    LIMIT ${limit};
  `;
  const { rows } = await pool.query(query);
  return rows;
}
