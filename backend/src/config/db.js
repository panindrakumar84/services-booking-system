import { Pool } from "pg";
import { config } from "./index.js";

export const pool = new Pool({
  connectionString: config.DATABASE_URL,
});

export const testDBConnection = async () => {
  try {
    const result = await pool.query("SELECT NOW()");
    console.log("Database connection successful", result.rows[0].now);
    return true;
  } catch (error) {
    console.log("DB connection failed: ", error.message);
    return false;
  }
};
