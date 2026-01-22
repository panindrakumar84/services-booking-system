import { pool } from "../config/db.js";
import { sendError, sendSuccess } from "../utils/response.js";

export const BookingEvents = {
  getBookingEvents: async (req, res, next) => {
    try {
      const id = req.params.id;
      const query = `
        select id, booking_id, old_status, new_status, change_by, notes from booking_events where booking_id = $1
        `;
      const result = await pool.query(query, [id]);

      // if (result.rows.length === 0) {
      //   return sendError(res, 404, "No events found");
      // }

      sendSuccess(res, result.rows, 200, "Booking events fetched successfully");
    } catch (error) {
      next(error);
    }
  },
};
