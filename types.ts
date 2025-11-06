export interface User {
  id: string;
  name: string;
  email: string;
  role: "artist" | "staff" | "admin";
}

export interface Show {
  id: string;
  name: string;
  time: string;
  location: string;
  artistIds: string[];
  totalTickets: number;
  ticketPrice: number;
  soldTickets: number;
}
