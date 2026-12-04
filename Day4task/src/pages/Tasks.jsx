import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axiosInstance
      .get("/todos?_limit=20")
      .then((response) => {
        setTasks(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 className="message">Loading tasks...</h2>;
  }

  if (error) {
    return <h2 className="message">Error: {error}</h2>;
  }

  return (
    <div className="page">
      <h1>Tasks</h1>
      <p>Manage your workspace tasks.</p>

      <div className="task-grid">
        {tasks.map((task) => (
          <div className="task-card" key={task.id}>
            <h3>{task.title}</h3>

            <p>User ID: {task.userId}</p>
            <p>Task ID: {task.id}</p>

            <span className={task.completed ? "completed" : "pending"}>
              {task.completed ? "Completed" : "Pending"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tasks;