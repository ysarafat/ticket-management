import { useTickets } from "../../hooks/useTickets";

export default function ProgressCount() {
  const { tickets } = useTickets();
  const inProgressCount = tickets.filter(
    (ticket) => ticket.status === "In-Progress"
  ).length;
  return (
    <div className="border p-4 rounded-lg shadow-md flex flex-col items-center space-y-2">
      <p>In-Progress</p>
      <span className="text-3xl font-bold text-gray-900">
        {inProgressCount}
      </span>
    </div>
  );
}
