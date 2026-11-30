export type TSignUpUser = {
  name: string;
  email: string;
  password: string;
  role: "organizer" | "attendee";
};

export type TLoginUser = Pick<TSignUpUser, "email" | "password">;
