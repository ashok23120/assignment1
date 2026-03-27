import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  useEffect(() => {
    getUser();
    fetchTasks();
  }, []);

  const getUser = async () => {
    const { data } = await supabase.auth.getUser();
    setUser(data.user);
  };

  const fetchTasks = async () => {
    const { data } = await supabase.from("tasks").select("*");
    setTasks(data || []);
  };

  const addTask = async () => {
    if (!task) return;
    await supabase.from("tasks").insert([{ title: task }]);
    setTask("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await supabase.from("tasks").delete().eq("id", id);
    fetchTasks();
  };

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button
          onClick={logout}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* User */}
      <p className="mb-4 text-gray-400">Logged in as: {user?.email}</p>

      {/* Add Task */}
      <div className="flex gap-2 mb-6">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="flex-1 p-2 rounded bg-gray-700"
          placeholder="Enter task..."
        />
        <button onClick={addTask} className="bg-blue-600 px-4 rounded">
          Add
        </button>
      </div>

      {/* Task List */}
      <div className="space-y-2">
        {tasks.map((t) => (
          <div
            key={t.id}
            className="bg-gray-800 p-3 rounded flex justify-between"
          >
            <span>{t.title}</span>
            <button onClick={() => deleteTask(t.id)} className="text-red-400">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
