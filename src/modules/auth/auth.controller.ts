import type { Request, Response } from "express";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";

const signUpUser = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const result = await authService.createUserIntoDB(payload);

    console.log(result);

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

export const authController = {
  signUpUser,
};
