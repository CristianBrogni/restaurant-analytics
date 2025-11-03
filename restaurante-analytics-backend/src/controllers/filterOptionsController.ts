import { Request, Response } from "express";
import { pool } from "../db/db";

export async function getBrands(_req: Request, res: Response) {
  try {
    const query = "SELECT id, name FROM brands ORDER BY name";
    const { rows } = await pool.query(query);
    res.json(rows || []);
  } catch (err) {
    console.error("Erro ao buscar marcas:", err);
    res.status(500).json({ error: "Erro ao buscar marcas" });
  }
}

export async function getSubBrands(req: Request, res: Response) {
  try {
    let query = "SELECT id, name, brand_id FROM sub_brands";
    const params: any[] = [];

    if (req.query.brand_id) {
      query += " WHERE brand_id = $1";
      params.push(req.query.brand_id);
    }

    query += " ORDER BY name";
    const { rows } = await pool.query(query, params);
    res.json(rows || []);
  } catch (err) {
    console.error("Erro ao buscar sub-marcas:", err);
    res.status(500).json({ error: "Erro ao buscar sub-marcas" });
  }
}

export async function getStores(req: Request, res: Response) {
  try {
    let query =
      "SELECT id, name, sub_brand_id, brand_id FROM stores WHERE is_active = true";
    const params: any[] = [];
    let paramCount = 0;

    if (req.query.brand_id) {
      paramCount++;
      query += ` AND brand_id = $${paramCount}`;
      params.push(req.query.brand_id);
    }

    if (req.query.sub_brand_id) {
      paramCount++;
      query += ` AND sub_brand_id = $${paramCount}`;
      params.push(req.query.sub_brand_id);
    }

    query += " ORDER BY name";
    const { rows } = await pool.query(query, params);
    res.json(rows || []);
  } catch (err) {
    console.error("Erro ao buscar lojas:", err);
    res.status(500).json({ error: "Erro ao buscar lojas" });
  }
}

export async function getChannels(req: Request, res: Response) {
  try {
    let query = "SELECT id, name, brand_id FROM channels";
    const params: any[] = [];

    if (req.query.brand_id) {
      query += " WHERE brand_id = $1";
      params.push(req.query.brand_id);
    }

    query += " ORDER BY name";
    const { rows } = await pool.query(query, params);
    res.json(rows || []);
  } catch (err) {
    console.error("Erro ao buscar canais:", err);
    res.status(500).json({ error: "Erro ao buscar canais" });
  }
}

export async function getPaymentTypes(req: Request, res: Response) {
  try {
    let query = "SELECT id, description FROM payment_types";
    const params: any[] = [];

    if (req.query.brand_id) {
      query += " WHERE brand_id = $1";
      params.push(req.query.brand_id);
    }

    query += " ORDER BY description";
    const { rows } = await pool.query(query, params);
    res.json(rows || []);
  } catch (err) {
    console.error("Erro ao buscar tipos de pagamento:", err);
    res.status(500).json({ error: "Erro ao buscar tipos de pagamento" });
  }
}

export async function getCustomers(req: Request, res: Response) {
  try {
    let query = `
      SELECT DISTINCT c.id, 
             COALESCE(c.customer_name, CONCAT('Cliente #', c.id)) AS name,
             c.email, c.phone_number
      FROM customers c
      WHERE c.id IS NOT NULL
    `;
    const params: any[] = [];
    let paramCount = 0;

    if (req.query.store_id) {
      paramCount++;
      query += ` AND c.store_id = $${paramCount}`;
      params.push(req.query.store_id);
    }

    if (req.query.sub_brand_id) {
      paramCount++;
      query += ` AND c.sub_brand_id = $${paramCount}`;
      params.push(req.query.sub_brand_id);
    }

    if (req.query.brand_id) {
      paramCount++;
      query += ` AND c.sub_brand_id IN (SELECT id FROM sub_brands WHERE brand_id = $${paramCount})`;
      params.push(req.query.brand_id);
    }

    query += " ORDER BY c.customer_name NULLS LAST, c.id";
    query += " LIMIT 500"; // Limitar para não sobrecarregar o dropdown

    const { rows } = await pool.query(query, params);
    res.json(rows || []);
  } catch (err) {
    console.error("Erro ao buscar clientes:", err);
    res.status(500).json({ error: "Erro ao buscar clientes" });
  }
}

export async function getSalesStatuses(req: Request, res: Response) {
  try {
    let query = `
      SELECT DISTINCT sale_status_desc AS name,
             ROW_NUMBER() OVER () AS id
      FROM sales
      WHERE sale_status_desc IS NOT NULL
    `;
    const params: any[] = [];
    let paramCount = 0;

    if (req.query.brand_id) {
      paramCount++;
      query = `
        SELECT DISTINCT s.sale_status_desc AS name,
               ROW_NUMBER() OVER () AS id
        FROM sales s
        WHERE s.sale_status_desc IS NOT NULL
          AND s.sub_brand_id IN (SELECT id FROM sub_brands WHERE brand_id = $${paramCount})
      `;
      params.push(req.query.brand_id);

      if (req.query.sub_brand_id) {
        paramCount++;
        query += ` AND s.sub_brand_id = $${paramCount}`;
        params.push(req.query.sub_brand_id);
      }

      if (req.query.store_id) {
        paramCount++;
        query += ` AND s.store_id = $${paramCount}`;
        params.push(req.query.store_id);
      }

      query += " ORDER BY s.sale_status_desc";
    } else {
      if (req.query.sub_brand_id) {
        paramCount++;
        query += ` AND sub_brand_id = $${paramCount}`;
        params.push(req.query.sub_brand_id);
      }

      if (req.query.store_id) {
        paramCount++;
        query += ` AND store_id = $${paramCount}`;
        params.push(req.query.store_id);
      }

      query += " ORDER BY sale_status_desc";
    }

    const { rows } = await pool.query(query, params);
    res.json(rows || []);
  } catch (err) {
    console.error("Erro ao buscar status de vendas:", err);
    res.status(500).json({ error: "Erro ao buscar status de vendas" });
  }
}

export async function getSalesOrigins(req: Request, res: Response) {
  try {
    let query = `
      SELECT DISTINCT origin AS name,
             ROW_NUMBER() OVER () AS id
      FROM sales
      WHERE origin IS NOT NULL
    `;
    const params: any[] = [];
    let paramCount = 0;

    if (req.query.brand_id) {
      paramCount++;
      query = `
        SELECT DISTINCT s.origin AS name,
               ROW_NUMBER() OVER () AS id
        FROM sales s
        WHERE s.origin IS NOT NULL
          AND s.sub_brand_id IN (SELECT id FROM sub_brands WHERE brand_id = $${paramCount})
      `;
      params.push(req.query.brand_id);

      if (req.query.sub_brand_id) {
        paramCount++;
        query += ` AND s.sub_brand_id = $${paramCount}`;
        params.push(req.query.sub_brand_id);
      }

      if (req.query.store_id) {
        paramCount++;
        query += ` AND s.store_id = $${paramCount}`;
        params.push(req.query.store_id);
      }

      query += " ORDER BY s.origin";
    } else {
      if (req.query.sub_brand_id) {
        paramCount++;
        query += ` AND sub_brand_id = $${paramCount}`;
        params.push(req.query.sub_brand_id);
      }

      if (req.query.store_id) {
        paramCount++;
        query += ` AND store_id = $${paramCount}`;
        params.push(req.query.store_id);
      }

      query += " ORDER BY origin";
    }

    const { rows } = await pool.query(query, params);
    res.json(rows || []);
  } catch (err) {
    console.error("Erro ao buscar origens de vendas:", err);
    res.status(500).json({ error: "Erro ao buscar origens de vendas" });
  }
}

export async function getCategories(req: Request, res: Response) {
  try {
    let query = `
      SELECT id, name, brand_id, sub_brand_id
      FROM categories
      WHERE deleted_at IS NULL
    `;
    const params: any[] = [];
    let paramCount = 0;

    if (req.query.brand_id) {
      paramCount++;
      query += ` AND brand_id = $${paramCount}`;
      params.push(req.query.brand_id);
    }

    if (req.query.sub_brand_id) {
      paramCount++;
      query += ` AND sub_brand_id = $${paramCount}`;
      params.push(req.query.sub_brand_id);
    }

    query += " ORDER BY name";

    const { rows } = await pool.query(query, params);
    res.json(rows || []);
  } catch (err) {
    console.error("Erro ao buscar categorias:", err);
    res.status(500).json({ error: "Erro ao buscar categorias" });
  }
}

export async function getProducts(req: Request, res: Response) {
  try {
    let query = `
      SELECT id, name, category_id
      FROM products
      WHERE deleted_at IS NULL
    `;
    const params: any[] = [];
    let paramCount = 0;

    if (req.query.brand_id) {
      paramCount++;
      query += ` AND brand_id = $${paramCount}`;
      params.push(req.query.brand_id);
    }

    if (req.query.sub_brand_id) {
      paramCount++;
      query += ` AND sub_brand_id = $${paramCount}`;
      params.push(req.query.sub_brand_id);
    }

    if (req.query.category_id) {
      paramCount++;
      query += ` AND category_id = $${paramCount}`;
      params.push(req.query.category_id);
    }

    if (req.query.name_search) {
      paramCount++;
      query += ` AND LOWER(name) LIKE LOWER($${paramCount})`;
      params.push(`%${req.query.name_search}%`);
    }

    query += " ORDER BY name";
    query += " LIMIT 500"; // Limitar para não sobrecarregar

    const { rows } = await pool.query(query, params);
    res.json(rows || []);
  } catch (err) {
    console.error("Erro ao buscar produtos:", err);
    res.status(500).json({ error: "Erro ao buscar produtos" });
  }
}
