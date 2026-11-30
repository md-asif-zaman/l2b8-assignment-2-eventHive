import type { Request, Response } from "express";
import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";
import type { TJwtUser } from "../../types/authType";

const createEvent = async (req: Request, res: Response) => {
  try {
    const result = await eventService.createEventToDB(
      req.user as TJwtUser,
      req.body,
    );

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Event created successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: "validation failure",
      error,
    });
  }
};

export const eventController = {
  createEvent,
};
