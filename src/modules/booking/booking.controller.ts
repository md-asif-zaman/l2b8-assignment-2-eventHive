import type { Request, Response } from "express";
import type { JWT_User } from "../../types/authType";
import { bookingService } from "./booking.service";
import sendResponse from "../../utils/sendResponse";

const createBooking = async (req: Request, res: Response) => {
  try {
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
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: "Ticket Booking Failed",
      error,
    });
  }
};

export const bookingController = {
  createBooking,
};
