import { useContext } from "react";
import { TicketContext } from "../context";

export function useTickets() {
  return useContext(TicketContext);
}
