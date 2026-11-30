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

const getAllEventsFromDB = async () => {
  const result = await pool.query(`
        SELECT * from events        
        `);
  return result;
};

const getSingleEventFromDB = async (id: string) => {
  const result = await pool.query(
    `
        SELECT * from events WHERE id = $1     
    `,
    [id],
  );
  return result;
};

const deleteEventFromDB = async (id: string) => {
  const event = await pool.query(
    `
        SELECT * from events WHERE id = $1     
    `,
    [id],
  );

  if (event.rowCount === 0) {
    throw new Error("Event not Found");
  }

  await pool.query(
    `
          DELETE from events WHERE id = $1
      `,
    [id],
  );
};

export const eventService = {
  createEventToDB,
  getAllEventsFromDB,
  getSingleEventFromDB,
  deleteEventFromDB,
};
