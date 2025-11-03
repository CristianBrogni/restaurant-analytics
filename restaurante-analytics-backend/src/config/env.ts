import dotenv from "dotenv";
dotenv.config();

export const ENV = {
  PG_HOST: process.env.PG_HOST!,
  PG_PORT: Number(process.env.PG_PORT!),
  PG_USER: process.env.PG_USER!,
  PG_PASSWORD: process.env.PG_PASSWORD!,
  PG_DATABASE: process.env.PG_DATABASE!,
  PORT: Number(process.env.PORT || 3000),
};
