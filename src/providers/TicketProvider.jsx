import { useEffect, useState } from "react";
import { TicketContext } from "../context";

export function TicketProvider({ children }) {
  const [tickets, setTickets] = useState([]);
  const [taskStatus, setTaskStatus] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    try {
      const fetchTickets = async () => {
        const res = await fetch("/tickets.json");
        const data = await res.json();
        setTickets(data);
        setLoading(false);
      };
      fetchTickets();
    } catch (error) {
      console.log(error);
    }
  }, []);

  return (
    <TicketContext.Provider
      value={{
        tickets,
        setTickets,
        taskStatus,
        setTaskStatus,
        loading,
      }}
    >
      {children}
    </TicketContext.Provider>
  );
}
