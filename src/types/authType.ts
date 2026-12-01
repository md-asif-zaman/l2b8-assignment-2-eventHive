export type TUserRole = "attendee" | "organizer";

export const User_ROLE = {
  attendee: "attendee",
  organizer: "organizer",
} as const;

export type JWT_User = {
  id: number;
  role: string;
  iat: number;
  exp: number;
};

export const BOOKING_VALUES = {
  confirmed: "confirmed",
  cancelled: "cancelled",
} as const;
