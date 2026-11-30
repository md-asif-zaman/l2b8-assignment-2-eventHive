export type TEvent = {
  title: string;
  description: string;
  category: "tech" | "music" | "workshop";
  date: string;
  location: string;
  total_seats: number;
  price: number;
};
