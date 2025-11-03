import { pool } from "../db/db";

export async function fetchRevenueByDay(where: string) {
  const query = `
    SELECT DATE(s.created_at) AS day, SUM(s.total_amount)::float8 AS revenue
    FROM sales s
    ${where}
    GROUP BY day
    ORDER BY day;
  `;
  const { rows } = await pool.query(query);
  return rows;
}

export async function fetchRevenueByChannel(where: string) {
  const query = `
    SELECT c.name AS channel, SUM(s.total_amount)::float8 AS revenue
    FROM sales s
    JOIN channels c ON s.channel_id = c.id
    ${where}
    GROUP BY c.name
    ORDER BY revenue DESC;
  `;
  const { rows } = await pool.query(query);
  return rows;
}

export async function fetchTicketAverage(where: string) {
  const query = `
    SELECT AVG(s.total_amount) AS average_ticket
    FROM sales s
    ${where};
  `;
  const { rows } = await pool.query(query);
  return rows[0];
}

export async function fetchTopProducts(
  where: string,
  additionalConditions: string,
  limit: number,
  offset: number
) {
  const query = `
    SELECT p.name AS product, SUM(ps.quantity)::float8 AS total_qty, SUM(ps.total_price)::float8 AS revenue
    FROM sales s
    JOIN product_sales ps ON ps.sale_id = s.id
    JOIN products p ON p.id = ps.product_id
    ${where}${additionalConditions}
    GROUP BY p.name
    ORDER BY revenue DESC
    LIMIT ${limit} OFFSET ${offset};
  `;
  const { rows } = await pool.query(query);
  return rows;
}

export async function fetchTopProductsCount(
  where: string,
  additionalConditions: string
) {
  const query = `
    SELECT COUNT(DISTINCT p.name) as total
    FROM sales s
    JOIN product_sales ps ON ps.sale_id = s.id
    JOIN products p ON p.id = ps.product_id
    ${where}${additionalConditions};
  `;
  const { rows } = await pool.query(query);
  return Number(rows[0]?.total || 0);
}

export async function fetchRevenueByStore(where: string) {
  const query = `
    SELECT 
      st.name AS store, 
      SUM(s.total_amount)::float8 AS revenue
    FROM sales s
    JOIN stores st ON s.store_id = st.id
    ${where}
    GROUP BY st.name
    ORDER BY revenue DESC;
  `;
  const { rows } = await pool.query(query);
  return rows;
}

export async function fetchRevenueBySubBrand(where: string) {
  const query = `
    SELECT 
      COALESCE(sb.name, 'Sem submarca') AS sub_brand, 
      SUM(s.total_amount)::float8 AS revenue
    FROM sales s
    LEFT JOIN sub_brands sb ON s.sub_brand_id = sb.id
    ${where}
    GROUP BY sb.name
    ORDER BY revenue DESC;
  `;
  const { rows } = await pool.query(query);
  return rows;
}

export async function fetchRevenueByCategory(
  where: string,
  additionalConditions: string
) {
  const query = `
    SELECT 
      COALESCE(c.name, 'Sem categoria') AS category, 
      SUM(ps.total_price)::float8 AS revenue
    FROM sales s
    JOIN product_sales ps ON ps.sale_id = s.id
    JOIN products p ON p.id = ps.product_id
    LEFT JOIN categories c ON c.id = p.category_id
    ${where}${additionalConditions}
    GROUP BY c.name
    ORDER BY revenue DESC;
  `;
  const { rows } = await pool.query(query);
  return rows;
}
