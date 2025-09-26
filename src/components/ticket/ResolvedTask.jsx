import { useTickets } from "../../hooks/useTickets";
import { formattedDate } from "../../utils/formattedDate";
import SectionTitle from "../shared/SectionTitle";

export default function ResolvedTask() {
  const { tickets } = useTickets();

  const resolvedTicket = tickets
    .filter((ticket) => ticket.status === "Resolved")
    .sort(
      (a, b) =>
        new Date(a.resolvedAt).getTime() - new Date(b.resolvedAt).getTime()
    );

  return (
    <div>
      <SectionTitle title="Resolved Tasks" />
      <div className="space-y-3">
        {resolvedTicket.length === 0 ? (
          <p className="text-gray-500">No task has been resolved yet</p>
        ) : (
          resolvedTicket.map((ticket, index) => (
            <div key={ticket.id} className="p-3 bg-blue-900/40 rounded">
              <p className="text-lg">
                {index + 1}. {ticket?.title}
              </p>
              <p>Resolved Time: {formattedDate(ticket?.resolvedAt)}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
