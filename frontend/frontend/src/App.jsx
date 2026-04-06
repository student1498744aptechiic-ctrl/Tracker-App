import React from "react";
import TaskForm from "./componenets/TaskForm";
import TaskList from "./componenets/TaskList";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Task Tracker</h1>
      <TaskForm />
      <TaskList />
    </div>
  );
}

export default App;