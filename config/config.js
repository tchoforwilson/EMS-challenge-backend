import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

const DatabaseConfig = {
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USERNAME,
  port: process.env.DATABASE_PORT,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE,
  dialect: process.env.DIALECT,
  pool: {
    max: 8,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
};

export default DatabaseConfig;
