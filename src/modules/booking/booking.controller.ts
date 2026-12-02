import type { Request, Response } from "express";
import type { JWT_User } from "../../types/authType";
import { bookingService } from "./booking.service";
import sendResponse from "../../utils/sendResponse";

const createBooking = async (req: Request, res: Response) => {
  const result = await bookingService.createBookingToDB(
    req.user as JWT_User,
    req.body,
  );

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Tickets booked successfully",
    data: result.rows[0],
  });
};

const getUserBookings = async (req: Request, res: Response) => {
  const result = await bookingService.getUserBookingsFromDB(
    req.user as JWT_User,
  );

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Bookings retrieved successfully",
    data: result,
  });
};

const cancelBooking = async (req: Request, res: Response) => {
  const result = await bookingService.cancelBookingFromDB(
    req.params.id as string,
    req.user as JWT_User,
  );

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Booking cancelled successfully",
    data: result.rows[0],
  });
};

export const bookingController = {
  createBooking,
  getUserBookings,
  cancelBooking,
};
