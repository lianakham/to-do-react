import TaskList from "./components/TaskList";
import NewTaskForm from "./components/NewTaskForm";
import Footer from "./components/Footer";
import "./index.css";
import { useState } from "react";

const Tasks = [
  {
    id: 1,
    description: "Completed task",
    completed: true,
    created: new Date(),
  },
  {
    id: 2,
    description: "Editing task",
    completed: true,
    created: new Date(),
  },
  {
    id: 3,
    description: "Active task",
    completed: true,
    created: new Date(),
  },
];

export function App() {
  const [tasks] = useState(Tasks);

  const tasksLeft = tasks.filter((i) => !i.completed).length;

  return (
    <section className="todoapp">
      <NewTaskForm />
      <section className="main">
        <TaskList tasks={tasks} />
      </section>
      <Footer tasksLeft={tasksLeft} />
    </section>
  );
}

export default App;
