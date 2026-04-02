
import TaskInput from "./features/tasks/TaskInput";
import TaskFilter from "./features/tasks/TaskFilter";
import TaskList from "./features/tasks/TaskList";

export default function App() {
  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", fontFamily: "Arial" }}>
      <h1>Redux Task Manager</h1>
      <TaskInput />
      <TaskFilter />
      <TaskList />
    </div>
  );
}