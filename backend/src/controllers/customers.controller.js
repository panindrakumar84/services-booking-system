import { pool } from "../config/db.js";
import { sendError, sendSuccess } from "../utils/response.js";

export const Customers = {
  getCustomers: async (req, res, next) => {
    try {
      const query = `select id, name, email, phone_number from customers `;
      const result = await pool.query(query);

      if (result.rowCount === 0) {
        return sendError(res, 404, "No users found");
      }

      sendSuccess(res, result.rows, 200, "Users fetched successfully");
    } catch (error) {
      next(error);
    }
  },
};
