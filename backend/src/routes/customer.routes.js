import { Router } from "express";

import { Bookings } from "../controllers/bookings.controller.js";
import { Customers } from "../controllers/customers.controller.js";

const router = Router();

router.get("/customers", Customers.getCustomers);

router.get("/customers/bookings", Bookings.getCustomerBookings);

router.post("/bookings", Bookings.createBooking);

router.patch("/bookings/:id/cancel", Bookings.cancelBooking);

export default router;
