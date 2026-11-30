import { pool } from "../../config/db";
import type { TSignUpUser } from "./auth.interface";
import bcrypt from "bcryptjs";

const createUserIntoDB = async (payload: TSignUpUser) => {
  const hashedPassword = await bcrypt.hash(payload.password, 10);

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

export const authService = {
  createUserIntoDB,
};
