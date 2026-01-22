import { Router } from "express";
import { Providers } from "../controllers/provider.controller.js";
import { Bookings } from "../controllers/bookings.controller.js";

const router = Router();

router.get("/providers", Providers.getProviders);

router.get("/providers/bookings", Bookings.getProviderJobs);

router.patch("/bookings/:id/accept", Bookings.acceptJob);

router.patch("/bookings/:id/complete", Bookings.completeJob);

router.patch("/bookings/:id/reject", Bookings.rejectJob);

export default router;
