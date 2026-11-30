import type { Request, Response } from "express";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";

const signUpUser = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const result = await authService.createUserIntoDB(payload);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "User registered successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    if (error.code === "23505") {
      return sendResponse(res, {
        statusCode: 409,
        success: false,
        message: "email already registered",
        error,
      });
    } else {
      return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: "validation failure",
        error,
      });
    }
  }
};

const loginUser = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const result = await authService.loginUserFromDB(payload);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error: any) {
    // if (error.code === "23505") {
    //   return sendResponse(res, {
    //     statusCode: 409,
    //     success: false,
    //     message: error.message || "email already registered",
    //     error,
    //   });
    // } else {
    //   return sendResponse(res, {
    //     statusCode: 400,
    //     success: false,
    //     message: error.message || "validation failure",
    //     error,
    //   });
    // }

    sendResponse(res, {
      statusCode: error.statusCode || 401,
      success: false,
      message: error.message,
      error,
    });
  }
};

export const authController = {
  signUpUser,
  loginUser,
};
