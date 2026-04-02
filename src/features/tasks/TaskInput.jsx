import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "./tasksSlice";

export default function TaskInput() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    dispatch(addTask(trimmed));
    setText("");
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Enter a task"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "10px", width: "250px", marginRight: "10px" }}
      />
      <button onClick={handleAdd}>Add Task</button>
    </div>
  );
}




