import { pool } from "../../config/db";
import AppError from "../../middleware/AppError";
import type { JWT_User } from "../../types/authType";
import type { TEvent } from "./event.interface";

const createEventToDB = async (user: JWT_User, payload: TEvent) => {
  const { id } = user;

  const { category, date, description, location, price, title, total_seats } =
    payload;

  const result = await pool.query(
    `
        INSERT INTO events(title, description, category, date, location, total_seats, available_seats, price, organizer_id)
        VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) Returning *
    `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      total_seats,
      price,
      id,
    ],
  );
  return result;
};

const getAllEventsFromDB = async () => {
  const result = await pool.query(`
        SELECT * from events
        ORDER BY created_at DESC       
        `);
  return result;
};

const getSingleEventFromDB = async (id: string) => {
  const event = await pool.query(
    `
        SELECT * from events WHERE id = $1
        
    `,
    [id],
  );

  if (event.rowCount === 0) {
    throw new AppError(404, "event not found");
  }

  const organizer = await pool.query(
    `
       SELECT * from users WHERE id = $1
        `,
    [event?.rows[0]?.organizer_id],
  );

  const organizerResult = {
    id: organizer.rows[0]?.id,
    name: organizer.rows[0]?.name,
    email: organizer.rows[0]?.email,
  };

  const result = { ...event?.rows[0], organizer: organizerResult };

  return result;
};

const updateEventFromDB = async (id: string, payload: Partial<TEvent>) => {
  if (Object.keys(payload).length === 0) {
    throw new AppError(400, "payload not found");
  }

  const { title, description, category, date, location, total_seats, price } =
    payload;

  const client = await pool.connect();

  try {
    const event = await pool.query(
      `
        SELECT * from events WHERE id = $1
    `,
      [id],
    );
    if (event?.rowCount === 0) {
      throw new AppError(404, "event not found");
    }

    const bookings = await pool.query(
      `
        SELECT * from bookings WHERE event_id = $1 AND status = 'confirmed'
    `,
      [event?.rows[0]?.id],
    );

    // total booked tickets which is all confirmed ticket
    let totalConfirmedTickets = 0;
    bookings?.rows.forEach(
      (arr) => (totalConfirmedTickets += arr.tickets_booked),
    );

    let availableSeats = event?.rows[0]?.available_seats;

    if (total_seats) {
      if (total_seats < totalConfirmedTickets || total_seats < 0) {
        throw new AppError(401, "Bad Request");
      }
      availableSeats = total_seats - totalConfirmedTickets;
    }

    await client.query("BEGIN");

    const result = await client.query(
      `
    UPDATE events
    SET
    title = COALESCE($1, title),
    description = COALESCE($2, description),
    category = COALESCE($3, category),
    date = COALESCE($4, date),
    location = COALESCE($5, location),
    total_seats = COALESCE($6, total_seats),
    price = COALESCE($7, price),
    available_seats = $8,
    updated_at = NOW()
    WHERE id = $9
    RETURNING *
    `,
      [
        title ?? null,
        description ?? null,
        category ?? null,
        date ?? null,
        location ?? null,
        total_seats ?? null,
        price ?? null,
        availableSeats,
        id,
      ],
    );

    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

const deleteEventFromDB = async (id: string, user: JWT_User) => {
  const event = await pool.query(
    `
        SELECT * from events WHERE id = $1     
    `,
    [id],
  );

  if (event.rowCount === 0) {
    throw new AppError(404, "event not found");
  }

  if (user?.id !== event.rows[0].organizer_id) {
    throw new AppError(403, "not the owner");
  }

  const bookings = await pool.query(
    `
    SELECT *
    FROM bookings
    WHERE event_id = $1
    `,
    [event.rows[0]?.id],
  );

  const confirmedBooking = bookings?.rows?.filter(
    (book) => book.status === "confirmed",
  );
  if (confirmedBooking.length > 0) {
    throw new AppError(400, "event has confirmed bookings");
  }

  const client = await pool.connect();

  await pool.query(
    `
          DELETE from events WHERE id = $1
      `,
    [id],
  );

  await pool.query(
    `
          DELETE from bookings WHERE event_id = $1
      `,
    [id],
  );
};

export const eventService = {
  createEventToDB,
  getAllEventsFromDB,
  getSingleEventFromDB,
  deleteEventFromDB,
  updateEventFromDB,
};
