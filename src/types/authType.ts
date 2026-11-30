export type TUserRole = "attendee" | "organizer";

export const TUser = {
  attendee: "attendee",
  organizer: "organizer",
} as const;

export type TJwtUser = {
  id: number;
  role: string;
  iat: number;
  exp: number;
};
