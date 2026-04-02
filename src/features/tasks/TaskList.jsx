import { useDispatch, useSelector } from "react-redux";
import { toggleTask, deleteTask } from "./tasksSlice";

export default function TaskList() {
  const dispatch = useDispatch();
  const { items, filter } = useSelector((state) => state.tasks);

  const filteredTasks = items.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  if (filteredTasks.length === 0) {
    return <p>No tasks found.</p>;
  }

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {filteredTasks.map((task) => (
        <li
          key={task.id}
          style={{
            marginBottom: "10px",
            padding: "10px",
            border: "1px solid #ccc",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            onClick={() => dispatch(toggleTask(task.id))}
            style={{
              cursor: "pointer",
              textDecoration: task.completed ? "line-through" : "none",
            }}
          >
            {task.text}
          </span>

          <button onClick={() => dispatch(deleteTask(task.id))}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
