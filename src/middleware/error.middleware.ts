import type { NextFunction, Request, Response } from "express";
import sendResponse from "../utils/sendResponse";

const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  sendResponse(res, {
    statusCode: statusCode,
    success: false,
    message,
    error: err,
  });
};

export default globalErrorHandler;
