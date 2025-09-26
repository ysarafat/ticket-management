import { useTickets } from "../../hooks/useTickets";
import SectionTitle from "../shared/SectionTitle";
import TicketCard from "./TicketCard";

export default function CustomerTicket() {
  const { tickets, loading } = useTickets();

  const pendingTickets = tickets.filter(
    (ticket) => ticket.status !== "Resolved"
  );

  return (
    <div>
      <SectionTitle title="Customer Tickets" />

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="w-full h-32 bg-gray-200 animate-pulse rounded"
              />
            ))
          : pendingTickets?.map((ticket) => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))}
      </section>
    </div>
  );
}
