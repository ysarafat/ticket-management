import ProgressCount from "./components/Banner/ProgressCount";
import ResolvedCount from "./components/Banner/ResolvedCount";
import CustomerTicket from "./components/ticket/CustomerTicket";
import ResolvedTask from "./components/ticket/ResolvedTask";
import TaskStatus from "./components/ticket/TaskStatus";

export default function App() {
  return (
    <main className="container mx-auto py-12">
      <div className="grid grid-cols-12 gap-6">
        <section className="col-span-6">
          <ProgressCount />
        </section>
        <section className="col-span-6">
          <ResolvedCount />
        </section>
        <section className="col-span-9">
          <CustomerTicket />
        </section>
        <section className="col-span-3 space-y-6">
          <TaskStatus />
          <ResolvedTask />
        </section>
      </div>
    </main>
  );
}
