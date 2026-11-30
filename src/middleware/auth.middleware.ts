import type { NextFunction, Request, Response } from "express";
import type { TUserRole } from "../types/authType";
import jwt, { type JwtPayload } from "jsonwebtoken";
import env from "../config/env";
import { pool } from "../config/db";
import sendResponse from "../utils/sendResponse";

const auth = (...roles: TUserRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization;

      if (!token) {
        return sendResponse(res, {
          statusCode: 401,
          success: false,
          message: "Access token not found.",
        });
      }

      let accessToken;

      if (token.includes("Bearer")) {
        accessToken = token.split(" ")[1];
      } else {
        accessToken = token;
      }

      const decode = jwt.verify(
        accessToken as string,
        env.jwt_secret,
      ) as JwtPayload;

      if (roles.length && !roles.includes(decode.role)) {
        return sendResponse(res, {
          statusCode: 401,
          success: false,
          message: "You are not Authorized.",
        });
      }

      req.user = decode;

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default auth;
