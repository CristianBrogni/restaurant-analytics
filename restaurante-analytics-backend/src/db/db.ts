import { Pool } from "pg";
import { ENV } from "../config/env";

export const pool = new Pool({
  host: ENV.PG_HOST,
  port: ENV.PG_PORT,
  user: ENV.PG_USER,
  password: ENV.PG_PASSWORD,
  database: ENV.PG_DATABASE,
});
