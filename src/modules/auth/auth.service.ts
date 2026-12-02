import { pool } from "../../config/db";
import env from "../../config/env";
import AppError from "../../middleware/AppError";
import type { TLoginUser, TSignUpUser } from "./auth.interface";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const createUserIntoDB = async (payload: TSignUpUser) => {
  const hashedPassword = await bcrypt.hash(payload.password, 10);

  const userFromDatabase = await pool.query(
    `
       SELECT * from users WHERE email = $1
        `,
    [payload?.email],
  );

  if (userFromDatabase?.rowCount === 1) {
    throw new AppError(409, "email already registered");
  }
  const result = await pool.query(
    `
        INSERT INTO users(name, email, password, role)
        VALUES
        ($1, $2, $3, COALESCE($4, 'attendee'))
        RETURNING *
        `,
    [payload.name, payload.email, hashedPassword, payload.role],
  );
  delete result.rows[0].password;
  return result;
};

const loginUserFromDB = async (payload: TLoginUser) => {
  const { email, password } = payload;

  const result = await pool.query(
    `
       SELECT * from users WHERE email = $1
        `,
    [email],
  );

  if (result.rowCount === 0) {
    throw new AppError(401, "invalid email or password");
  }

  const matchPassword = await bcrypt.compare(password, result.rows[0].password);

  if (!matchPassword) {
    throw new AppError(401, "invalid email or password");
  }

  const jwtPayload = {
    id: result.rows[0].id,
    role: result.rows[0].role,
  };

  const accessToken = jwt.sign(jwtPayload, env.jwt_secret, { expiresIn: "7d" });

  delete result.rows[0].password;
  delete result.rows[0].created_at;
  delete result.rows[0].updated_at;

  return { token: accessToken, user: result.rows[0] };
};

export const authService = {
  createUserIntoDB,
  loginUserFromDB,
};
