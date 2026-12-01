import { pool } from "../../config/db";
import { BOOKING_VALUES, type JWT_User } from "../../types/authType";
import type { TBooking } from "./booking.interface";

const createBookingToDB = async (user: JWT_User, payload: TBooking) => {
  //   console.log({ user, payload });

  const event = await pool.query(`SELECT * FROM events where id=$1`, [
    payload.event_id,
  ]);

  if (event.rowCount == 0) {
    throw new Error("Event id not found.");
  }

  if (user?.id === event?.rows[0]?.organizer_id) {
    throw new Error("organizers cannot book their own events");
  }

  if (Number(Date.now()) > Number(event.rows[0].date)) {
    throw new Error("date has already passed");
  }

  if (payload.tickets_booked > event?.rows[0]?.available_seats) {
    throw new Error("Insufficient seats");
  }

  const total_price = payload.tickets_booked * event?.rows[0]?.price;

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
    console.log(result);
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

  return bookings;
};

export const bookingService = {
  createBookingToDB,
  getUserBookingsFromDB,
};
