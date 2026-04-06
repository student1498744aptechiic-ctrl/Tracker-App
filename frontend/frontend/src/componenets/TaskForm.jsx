import React, { useState } from "react";
import API from "../api";

function TaskForm() {
  const [title, setTitle] = useState("");

  const addTask = async () => {
    if (!title) return;
    await API.post("/", { title });
    window.location.reload();
  };

  return (
    <div>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add</button>
    </div>
  );
}

export default TaskForm;