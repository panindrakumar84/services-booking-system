import { Router } from "express";
import { Bookings } from "../controllers/bookings.controller.js";
import { BookingEvents } from "../controllers/booking-events.controller.js";

const router = Router();

// get all bookings
router.get("/admin/bookings", Bookings.getAllBookings);

// get single booking details
router.get("/admin/bookings/:id", Bookings.getBooking);

// get single booking event logs
router.get("/admin/bookings/:id/events", BookingEvents.getBookingEvents);

// update the status of a booking
router.patch("/admin/bookings/:id", Bookings.updateBooking);

export default router;
