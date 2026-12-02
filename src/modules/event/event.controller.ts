import type { Request, Response } from "express";
import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";
import type { JWT_User } from "../../types/authType";

const createEvent = async (req: Request, res: Response) => {
  const result = await eventService.createEventToDB(
    req.user as JWT_User,
    req.body,
  );

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Event created successfully",
    data: result?.rows[0],
  });
};

const getAllEvents = async (req: Request, res: Response) => {
  const result = await eventService.getAllEventsFromDB();

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Events retrieved successfully",
    data: result?.rows,
  });
};

const getSingleEvent = async (req: Request, res: Response) => {
  const result = await eventService.getSingleEventFromDB(
    req.params?.id as string,
  );

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Event retrieved successfully",
    data: result,
  });
};

const updateEvent = async (req: Request, res: Response) => {
  const result = await eventService.updateEventFromDB(
    req.params?.id as string,
    req.body,
  );

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Event updated successfully",
    data: result?.rows[0],
  });
};

const deleteEvent = async (req: Request, res: Response) => {
  await eventService.deleteEventFromDB(
    req.params.id as string,
    req.user as JWT_User,
  );

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Event deleted successfully",
    data: null,
  });
};

export const eventController = {
  createEvent,
  getAllEvents,
  getSingleEvent,
  deleteEvent,
  updateEvent,
};
