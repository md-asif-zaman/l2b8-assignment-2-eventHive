import type { Request, Response } from "express";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";

const signUpUser = async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await authService.createUserIntoDB(payload);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "User registered successfully",
    data: result.rows[0],
  });
};

const loginUser = async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await authService.loginUserFromDB(payload);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Login successful",
    data: result,
  });
};

export const authController = {
  signUpUser,
  loginUser,
};
