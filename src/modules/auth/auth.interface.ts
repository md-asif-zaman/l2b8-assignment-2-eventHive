export type TSignUpUser = {
  name: string;
  email: string;
  password: string;
  role: "organizer" | "attendee";
};

export type TLogin = Pick<TSignUpUser, "email" | "password">;
