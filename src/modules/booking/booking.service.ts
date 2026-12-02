import { pool } from "../../config/db";
import AppError from "../../middleware/AppError";
import { BOOKING_VALUES, type JWT_User } from "../../types/authType";
import type { TBooking } from "./booking.interface";

const createBookingToDB = async (user: JWT_User, payload: TBooking) => {
  const event = await pool.query(`SELECT * FROM events where id=$1`, [
    payload.event_id,
  ]);

  if (event.rowCount == 0) {
    throw new AppError(404, "not found.");
  }

  if (user?.id === event?.rows[0]?.organizer_id) {
    throw new AppError(403, "Forbidden ");
  }

  if (Number(Date.now()) > Number(event.rows[0].date)) {
    throw new AppError(400, "Bad Request");
  }

  if (payload.tickets_booked > event?.rows[0]?.available_seats) {
    throw new AppError(400, "Bad Request");
  }

  const total_price = payload?.tickets_booked * event?.rows[0]?.price;

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await client.query(
      `
    UPDATE events
    SET available_seats = available_seats - $1
    WHERE id = $2
    `,
      [payload.tickets_booked, payload.event_id],
    );

    const result = await client.query(
      `
        INSERT INTO bookings
        (event_id, attendee_id, tickets_booked, total_price)
        VALUES
        ($1, $2, $3, $4)
        RETURNING *
        `,
      [payload.event_id, user.id, payload.tickets_booked, total_price],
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

const getUserBookingsFromDB = async (user: JWT_User) => {
  const bookings = await pool.query(
    `
    SELECT *
    FROM bookings
    INNER JOIN events
    ON bookings.event_id = events.id
    WHERE bookings.attendee_id = $1
    ORDER BY bookings.created_at DESC
    `,
    [user.id],
  );

  const formattedBookings = bookings.rows.map((booking) => ({
    id: booking.id,
    event: {
      id: booking.event_id,
      title: booking.title,
      date: booking.date,
      location: booking.location,
    },
    tickets_booked: booking.tickets_booked,
    total_price: booking.total_price,
    status: booking.status,
    created_at: booking.created_at,
  }));

  return formattedBookings;
};

const cancelBookingFromDB = async (booking_id: string, user: JWT_User) => {
  const { id: user_id, role: user_role } = user;

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const booking = await client.query(
      `
    SELECT *
    FROM bookings
    WHERE id = $1
    `,
      [booking_id],
    );

    if (booking.rowCount === 0) {
      throw new AppError(404, "Not found");
    }
    if (booking.rows[0].attendee_id != user_id) {
      throw new AppError(403, "Forbidden");
    }
    if (booking.rows[0].status === BOOKING_VALUES.cancelled) {
      throw new AppError(409, "Conflict");
    }

    const event = await client.query(
      `
    SELECT *
    FROM events
    WHERE id = $1
    `,
      [booking.rows[0].event_id],
    );

    if (Number(Date.now()) > Number(event.rows[0].date)) {
      throw new AppError(400, "Bad Request");
    }

    await client.query(
      `
        UPDATE events
        SET
        total_seats = total_seats + $1
        WHERE id = $2
    `,
      [booking.rows[0].tickets_booked, event.rows[0].id],
    );

    const result = await client.query(
      `
        UPDATE bookings
        SET
        status = $1
        WHERE id = $2
        RETURNING *;
        `,
      [BOOKING_VALUES.cancelled, booking.rows[0].id],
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

export const bookingService = {
  createBookingToDB,
  getUserBookingsFromDB,
  cancelBookingFromDB,
};
