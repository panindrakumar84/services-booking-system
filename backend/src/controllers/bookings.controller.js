import { pool } from "../config/db.js";
import { logEvent } from "../utils/logEvent.js";
import { sendError, sendSuccess } from "../utils/response.js";

export const Bookings = {
  getAllBookings: async (req, res, next) => {
    try {
      const query = `select id, customer_id, provider_id, service_type, description, scheduled_time, address, status, retry_count, created_at, updated_at from bookings order by created_at desc`;

      const result = await pool.query(query);
      console.log(result);

      sendSuccess(res, result.rows, 200, "All bookings fetched successfully");
    } catch (error) {
      next(error);
    }
  },

  getBooking: async (req, res, next) => {
    try {
      const id = req.params.id;

      const query = `select id, customer_id, provider_id, service_type, description, scheduled_time, address, status, retry_count, created_at, updated_at from bookings
      where id = $1`;

      const result = await pool.query(query, [id]);

      if (!result.rowCount) {
        throw new Error("Booking not found");
      }

      sendSuccess(res, result.rows[0], 200, "Booking fetched successfully");
    } catch (error) {
      next(error);
    }
  },

  getCustomerBookings: async (req, res, next) => {
    try {
      const { customerId } = req.query;

      if (!customerId) {
        throw new Error("customerId query param is required");
      }
      const query = `
    select id, customer_id, provider_id, service_type, description, scheduled_time, address, status, retry_count, created_at, updated_at from bookings where customer_id = $1 order by created_at desc`;

      const result = await pool.query(query, [customerId]);

      sendSuccess(
        res,
        result.rows,
        200,
        "Customer bookings fetched successfully",
      );
    } catch (error) {
      next(error);
    }
  },

  getProviderJobs: async (req, res, next) => {
    try {
      const { providerId } = req.query;
      if (!providerId) {
        throw new Error("providerId query params is required");
      }
      const query = `
      select id, customer_id, provider_id, service_type, description, scheduled_time, address, status, retry_count, created_at, updated_at from bookings where provider_id = $1 order by scheduled_time asc
      `;
      const result = await pool.query(query, [providerId]);

      sendSuccess(res, result.rows, 200, "Provider jobs fetched successfully");
    } catch (error) {
      next(error);
    }
  },

  createBooking: async (req, res, next) => {
    const client = await pool.connect();

    try {
      const { customerId, serviceType, description, scheduledTime, address } =
        req.body || {};

      if (
        !customerId ||
        !serviceType ||
        !description ||
        !scheduledTime ||
        !address
      ) {
        return sendError(res, 400, "All booking fields are required");
      }
      const query = `
      insert into bookings (customer_id, service_type, description, scheduled_time, address, status) values ($1, $2, $3, $4, $5, 'pending') returning *
      `;
      const params = [
        customerId,
        serviceType,
        description,
        scheduledTime,
        address,
      ];

      await client.query("begin");

      const result = await client.query(query, params);

      const newBooking = result.rows[0];

      await logEvent(
        client,
        newBooking.id,
        "unassigned",
        "pending",
        "customer",
        "Booking created",
      );

      await client.query("commit");

      sendSuccess(res, newBooking, 201, "Booking created successfully");
    } catch (error) {
      await client.query("rollback");
      next(error);
    } finally {
      client.release();
    }
  },

  cancelBooking: async (req, res, next) => {
    const client = await pool.connect();
    try {
      const { id } = req.params;
      if (!id) {
        throw new Error("Booking Id is required");
      }
      await client.query("begin");
      const currentBookingQuery = `select status from bookings where id = $1 for update`;

      const currentResult = await client.query(currentBookingQuery, [id]);

      if (currentResult.rows.length === 0) {
        await client.query("rollback");
        throw new Error("Booking not found");
      }
      const currentStatus = currentResult.rows[0].status;

      if (currentStatus === "completed" || currentStatus === "in_progress") {
        await client.query("rollback");
        throw new Error("Cannot cancel completed or in_progress bookings");
      }

      const updateQuery = `
      update bookings set status = 'canceled', updated_at = now()
      where id = $1 returning id, customer_id, provider_id, service_type, status, updated_at
      `;
      const updateResult = await client.query(updateQuery, [id]);

      await logEvent(
        client,
        id,
        currentStatus,
        "canceled",
        "customer",
        "Customer cancelled booking",
      );

      await client.query("commit");

      sendSuccess(
        res,
        updateResult.rows[0],
        200,
        "Booking cancelled successfully",
      );
    } catch (error) {
      await client.query("rollback");
      next(error);
    } finally {
      client.release();
    }
  },

  acceptJob: async (req, res, next) => {
    const client = await pool.connect();
    try {
      const { id } = req.params;

      if (!id) {
        throw new Error("Booking id is required");
      }
      await client.query("begin");

      const booking = await client.query(
        `select status, provider_id from bookings where id = $1 for update `,
        [id],
      );

      if (booking.rowCount === 0) {
        await client.query("rollback");
        throw new Error("Booking not found");
      }

      const { status: currentStatus, provider_id: currentProviderId } =
        booking.rows[0];

      if (!currentProviderId) {
        await client.query("rollback");
        throw new Error("Booking not assigned to any provider");
      }

      if (currentStatus !== "assigned" && currentStatus !== "pending") {
        await client.query("rollback");
        throw new Error("Can only accept assigned or pending booking");
      }

      const updateQuery = `
      update bookings set status = 'in_progress', updated_at = now() where id = $1 returning id, customer_id, provider_id, service_type, status, updated_at
      `;
      const updateResult = await client.query(updateQuery, [id]);

      await client.query(
        "update providers set available = false where id = $1",
        [booking.rows[0].provider_id],
      );

      await logEvent(
        client,
        id,
        currentStatus,
        "in_progress",
        "provider",
        "Provider accepted the job",
      );

      await client.query("commit");

      sendSuccess(res, updateResult.rows[0], 200, "Job accepted successfully");
    } catch (error) {
      await client.query("rollback");
      next(error);
    } finally {
      client.release();
    }
  },

  rejectJob: async (req, res, next) => {
    const client = await pool.connect();
    try {
      const { id } = req.params;
      const booking = await pool.query("select * from bookings where id = $1", [
        id,
      ]);

      if (booking.rows.length === 0) {
        throw new Error("Booking not found");
      }

      const currentBooking = booking.rows[0];
      // console.log(currentBooking);

      if (currentBooking.status !== "assigned") {
        return sendError(res, 400, "Can only reject assigned bookings");
      }

      const provider = await pool.query(
        "select id, name from providers where id = $1",
        [currentBooking.provider_id],
      );
      console.log(provider.rows[0]);

      await client.query("begin");

      const updateResult = await client.query(
        `update bookings set status = 'rejected', provider_id = null, updated_at = now() where id = $1`,
        [id],
      );

      await logEvent(
        client,
        id,
        "assigned",
        "rejected",
        "provider",
        `Provider ${provider.rows[0].name} rejected `,
      );

      await client.query(
        `update providers set available = true where id = $1`,
        [currentBooking.provider_id],
      );

      await client.query("commit");

      sendSuccess(res, updateResult.rows[0], 200, "Job rejected successfully");
    } catch (error) {
      await client.query("rollback");
      next(error);
    } finally {
      client.release();
    }
  },

  completeJob: async (req, res, next) => {
    const client = await pool.connect();
    try {
      const { id } = req.params;
      const booking = await await pool.query(
        "select * from bookings where id = $1",
        [id],
      );

      if (booking.rows.length === 0) {
        throw new error("Booking not found ");
      }
      const currentBooking = booking.rows[0];

      if (currentBooking.status !== "in_progress") {
        return sendError(res, 400, "Can only complete in-progress booking");
      }

      const provider = await pool.query(
        "select id, name from providers where id = $1",
        [currentBooking.provider_id],
      );

      await client.query("begin");

      const updateResult = await client.query(
        `update bookings set status = 'completed', updated_at = now() where id = $1 returning *`,
        [id],
      );

      await logEvent(
        client,
        id,
        "in_progress",
        "completed",
        "provider",
        `Provider ${provider.rows[0].name} completed job`,
      );

      await client.query(
        "update providers set available = true where id = $1",
        [currentBooking.providerId],
      );

      await client.query("commit");

      sendSuccess(res, updateResult.rows[0], 200, "Job completed successfully");
    } catch (error) {
      await client.query("rollback");
      next(error);
    } finally {
      client.release();
    }
  },

  updateBooking: async (req, res, next) => {
    const client = await pool.connect();
    try {
      const { id } = req.params;
      const { status, provider_id } = req.body;

      const booking = await pool.query("select * from bookings where id = $1", [
        id,
      ]);

      if (booking.rowCount === 0) {
        throw new Error("Booking not found");
      }

      const currentBooking = booking.rows[0];

      const allowedStatuses = [
        "pending",
        "assigned",
        "in-progress",
        "completed",
        "cancelled",
        "rejected",
        "no-show",
        "unassigned",
      ];

      if (status && !allowedStatuses.includes(status)) {
        return sendError(res, 400, "invalid status");
      }
      if (status === "completed" && !currentBooking.provider_id) {
        return sendError(
          res,
          400,
          "Cannot complete status with out provider_id",
        );
      }

      await client.query("begin");

      if (provider_id !== undefined) {
        if (currentBooking.provider_id) {
          await client.query(
            "update providers set available = true where id = $1",
            [currentBooking.provider_id],
          );
        }

        const newProvider = await client.query(
          "select id, name from providers where id = $1",
          [provider_id],
        );

        if (newProvider.rows.length === 0) {
          return sendError(res, 400, "Provider not found");
        }

        await client.query(
          `update bookings set provider_id = $1, status = 'assigned', updated_at = now() where id = $2`,
          [provider_id, id],
        );

        await client.query(
          `update providers set available = false where id = $1`,
          [provider_id],
        );

        await logEvent(
          client,
          id,
          currentBooking.status,
          "assigned",
          "admin",
          `Admin reassigned to ${newProvider.rows[0].name}`,
        );
      } else if (status) {
        await client.query(
          `update bookings set status = $1, updated_at = now() where id = $2 returning *`,
          [status, id],
        );

        await logEvent(
          client,
          id,
          currentBooking.status,
          status,
          "admin",
          `Admin changed status to ${status}`,
        );
      } else {
        return sendError(res, 400, "Must provider status or provider_id");
      }
      await client.query("commit");

      const updateResult = await pool.query(
        "select * from bookings where id = $1",
        [id],
      );

      sendSuccess(
        res,
        updateResult.rows[0],
        200,
        "Booking updated successfully",
      );
    } catch (error) {
      await client.query("rollback");
      next(error);
    } finally {
      client.release();
    }
  },

  assignProvider: async (req, res, next) => {},
};
