import { useTickets } from "../../hooks/useTickets";

export default function ResolvedCount() {
  const { tickets } = useTickets();
  const resolvedCount = tickets.filter(
    (ticket) => ticket.status === "Resolved"
  ).length;
  return (
    <div className="border p-4 rounded-lg shadow-md flex flex-col items-center space-y-2">
      <p>Resolved</p>
      <span className="text-3xl font-bold text-gray-900">{resolvedCount}</span>
    </div>
  );
}
