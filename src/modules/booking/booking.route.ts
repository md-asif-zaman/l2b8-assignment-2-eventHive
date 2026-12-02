import { Router } from "express";
import { bookingController } from "./booking.controller";
import auth from "../../middleware/auth.middleware";
import { User_ROLE } from "../../types/authType";

const router = Router();

router.post(
  "/",
  auth(User_ROLE.attendee, User_ROLE.organizer),
  bookingController.createBooking,
);
router.get(
  "/",
  auth(User_ROLE.attendee, User_ROLE.organizer),
  bookingController.getUserBookings,
);
router.patch(
  "/:id/cancel",
  auth(User_ROLE.attendee, User_ROLE.organizer),
  bookingController.cancelBooking,
);

export const bookingRouter = router;
