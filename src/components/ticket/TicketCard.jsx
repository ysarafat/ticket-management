import { SlCalender } from "react-icons/sl";
import { toast } from "react-toastify";
import { useTickets } from "../../hooks/useTickets";
import { formattedDate } from "../../utils/formattedDate";

export default function TicketCard({ ticket }) {
  const { taskStatus, setTaskStatus } = useTickets();

  // handle task  status change
  function handleStatusChange(selectedTicket) {
    if (taskStatus.find((t) => t.id === selectedTicket.id)) {
      return toast.warning("Task already add in the Task Status section");
    }
    setTaskStatus([...taskStatus, selectedTicket]);
  }

  return (
    <div
      className="w-full p-4 rounded border border-slate-100  bg-white hover:shadow transition-shadow duration-300 cursor-pointer"
      onClick={() => handleStatusChange(ticket)}
    >
      {/* Card Header Section */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xl font-semibold text-slate-800">
          {ticket?.title}
        </h2>
        <div
          className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
            ticket?.status === "In-Progress"
              ? "bg-yellow-500/25"
              : "bg-green-500/25"
          } `}
        >
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              ticket?.status === "In-Progress"
                ? "bg-yellow-500"
                : "bg-green-500"
            }`}
          ></span>
          <span className="text-sm font-medium ">{ticket?.status}</span>
        </div>
      </div>

      {/*Card Description */}
      <p className="text-gray-600 leading-relaxed mb-4">
        {ticket?.description}
      </p>

      {/* Card Footer Section */}
      <div className="flex justify-between items-center text-sm text-gray-600">
        <div className="space-x-4">
          <span className="font-medium text-gray-500">#{ticket?.id}</span>
          <span
            className={`uppercase font-semibold  ${
              ticket?.priority === "High"
                ? "text-rose-600"
                : ticket?.priority === "Medium"
                ? "text-yellow-600"
                : "text-green-600"
            }`}
          >
            {ticket?.priority} Priority
          </span>
        </div>
        <div className="flex items-center space-x-6">
          <span className="font-medium">{ticket?.customer}</span>
          <div className="flex items-center space-x-2">
            <SlCalender className="text-gray-500" />
            <time dateTime="2005-01-05">
              {formattedDate(ticket?.createdAt)}
            </time>
          </div>
        </div>
      </div>
    </div>
  );
}
