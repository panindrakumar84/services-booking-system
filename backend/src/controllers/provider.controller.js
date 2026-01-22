import { pool } from "../config/db.js";
import { sendError, sendSuccess } from "../utils/response.js";

export const Providers = {
  getProviders: async (req, res, next) => {
    try {
      const query = `select id, name, email, phone_number from providers`;

      const result = await pool.query(query);

      if (result.rows.length === 0) {
        sendError(res, 404, "No providers found");
      }

      sendSuccess(res, result.rows, 200, "Providers fetched successfully");
    } catch (error) {
      next(error);
    }
  },
};
