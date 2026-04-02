import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "./tasksSlice";

export default function TaskFilter() {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.tasks.filter);

  return (
    <div style={{ marginBottom: "20px" }}>
      <button
        onClick={() => dispatch(setFilter("all"))}
        disabled={filter === "all"}
      >
        All
      </button>
      <button
        onClick={() => dispatch(setFilter("active"))}
        disabled={filter === "active"}
        style={{ marginLeft: "10px" }}
      >
        Active
      </button>
      <button
        onClick={() => dispatch(setFilter("completed"))}
        disabled={filter === "completed"}
        style={{ marginLeft: "10px" }}
      >
        Completed
      </button>
    </div>
  );
}
