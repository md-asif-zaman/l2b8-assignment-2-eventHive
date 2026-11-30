import { pool } from "../../config/db";
import type { TJwtUser } from "../../types/authType";
import type { TEvent } from "./event.interface";

const createEventToDB = async (user: TJwtUser, payload: TEvent) => {
  const result = await pool.query(
    `
        INSERT INTO events(title, description, category, date, location, total_seats, available_seats, price, organizer_id)
        VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) Returning *
    `,
    [
      payload.title,
      payload.description,
      payload.category,
      payload.date,
      payload.location,
      payload.total_seats,
      payload.total_seats,
      payload.price,
      user?.id,
    ],
  );
  return result;
};

export const eventService = {
  createEventToDB,
};
