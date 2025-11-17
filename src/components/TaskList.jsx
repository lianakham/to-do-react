import { Task } from "./Task";

export default function TaskList({ tasks }) {
  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <Task
          key={task.id}
          description={task.description}
          completed={task.completed}
          created={task.created}
        />
      ))}
    </ul>
  );
}
