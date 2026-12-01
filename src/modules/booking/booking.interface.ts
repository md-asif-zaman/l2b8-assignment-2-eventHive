export type TBookingStatus = "confirmed" | "cancelled";

export type TBooking = {
  event_id: number;
  tickets_booked: number;
};
