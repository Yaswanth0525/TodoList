import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../config";
import { toast } from "sonner";

function Home() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    fetchTasks()
      .catch(() => {
        navigate("/login");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [navigate]);

  const fetchTasks = async () => {
    try {
      const token = sessionStorage.getItem("token");
      const response = await axios.get(`${API_BASE_URL}/tasks`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      toast.error("Error fetching tasks. Try again.");
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    try {
      const token = sessionStorage.getItem("token");
      const response = await axios.post(
        `${API_BASE_URL}/tasks/add`,
        { title: newTask },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks([...tasks, response.data]);
      toast.success("Task added successfully");
      setNewTask("");
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const handleMarkComplete = async (id) => {
    try {
      const token = sessionStorage.getItem("token");
      await axios.put(
        `${API_BASE_URL}/tasks/update/${id}`,
        { completed: true },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks(tasks.map(task =>
        task._id === id ? { ...task, completed: true } : task
      ));
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      const token = sessionStorage.getItem("token");
      await axios.delete(`${API_BASE_URL}/tasks/remove/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(tasks.filter(task => task._id !== id));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl bg-[#1c1c1e] text-white rounded-2xl border border-[#2a2a2c] shadow-xl p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-cyan-400">My Tasks</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 text-sm font-semibold rounded-lg transition duration-200"
          >
            Logout
          </button>
        </div>

        <form onSubmit={handleAddTask} className="flex mb-6">
          <input
            type="text"
            placeholder="Enter new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            required
            className="flex-1 p-3 bg-[#141416] text-white border border-[#2a2a2c] rounded-l-lg focus:outline-none focus:border-cyan-400 placeholder-gray-400"
          />
          <button
            type="submit"
            className="bg-cyan-500 hover:bg-cyan-400 text-black px-5 py-3 rounded-r-lg font-semibold transition duration-200"
          >
            Add
          </button>
        </form>

        {isLoading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400"></div>
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <p>No tasks yet. Add your first task above!</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {tasks.map((task) => (
              <li
                key={task._id}
                className="bg-[#141416] border border-[#2a2a2c] rounded-xl px-4 py-3 flex justify-between items-center shadow-md hover:shadow-cyan-500/20 transition-shadow"
              >
                <span
                  className={`${
                    task.completed
                      ? "line-through text-gray-500"
                      : "text-white"
                  }`}
                >
                  {task.title}
                </span>
                <div className="flex space-x-2">
                  {!task.completed && (
                    <button
                      onClick={() => handleMarkComplete(task._id)}
                      className="bg-green-500 hover:bg-green-600 text-black font-medium px-3 py-1 rounded-lg"
                    >
                      ✅ Done
                    </button>
                  )}
                  <button
                    onClick={() => handleDeleteTask(task._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                  >
                    🗑 Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Home;
