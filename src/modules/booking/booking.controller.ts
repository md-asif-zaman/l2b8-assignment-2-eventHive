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

const getUserBookings = async (req: Request, res: Response) => {
  try {
    const result = await bookingService.getUserBookingsFromDB(
      req.user as JWT_User,
    );

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Bookings retrieved successfully",
      data: result.rows,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: "Can not get bookings",
      error,
    });
  }
};

const cancelBooking = async (req: Request, res: Response) => {
  try {
    const result = await bookingService.cancelBookingFromDB(
      req.params.id as string,
      req.user as JWT_User,
    );

    console.log(result);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Booking cancelled successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: "Can not Cancel bookings",
      error,
    });
  }
};

export const bookingController = {
  createBooking,
  getUserBookings,
  cancelBooking,
};
