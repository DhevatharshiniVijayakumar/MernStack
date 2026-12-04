import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function Analytics() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axiosInstance
      .get("/todos?_limit=20")
      .then((response) => {
        setTasks(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="page">
      <h1>Analytics</h1>
      <p>Overview of your workspace performance.</p>

      <div className="analytics-grid">
        <div className="analytics-card">
          <h2>{totalTasks}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="analytics-card">
          <h2>{completedTasks}</h2>
          <p>Completed Tasks</p>
        </div>

        <div className="analytics-card">
          <h2>{pendingTasks}</h2>
          <p>Pending Tasks</p>
        </div>
      </div>
    </div>
  );
}

export default Analytics;