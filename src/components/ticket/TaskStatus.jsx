import { toast } from "react-toastify";
import { useTickets } from "../../hooks/useTickets";
import Button from "../shared/Button";
import SectionTitle from "../shared/SectionTitle";

export default function TaskStatus() {
  const { tickets, setTickets, taskStatus, setTaskStatus } = useTickets();

  // handle task completion
  function handleTaskCompletion(id) {
    setTickets(
      tickets.map((ticket) =>
        ticket.id === id
          ? { ...ticket, status: "Resolved", resolvedAt: new Date() }
          : ticket
      )
    );
    setTaskStatus(taskStatus.filter((task) => task.id !== id));
    toast.success("Task marked as resolved");
  }

  return (
    <div>
      <SectionTitle title="Task Status" />
      <div className="space-y-4">
        {taskStatus.length === 0 ? (
          <p className="text-gray-500 ">No tasks pending</p>
        ) : (
          taskStatus.map((ticket) => (
            <div
              key={ticket.id}
              className="border border-slate-100 p-4 rounded bg-white space-y-3"
            >
              <p className="text-lg">{ticket.title}</p>
              <Button onClick={() => handleTaskCompletion(ticket.id)}>
                Complete
              </Button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
