"use client";

import { useEffect, useState } from "react";
import { api, clearAccessToken } from "@/lib/api";
import toast from "react-hot-toast";

type Task = {
  id: number;
  title: string;
  description?: string;
  status: string;
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  


  useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedSearch(search);
  }, 400); // 400ms debounce

  return () => clearTimeout(timer);
}, [search]);


  const addTask = async () => {
    if (!title.trim()) return;

    try {
      const res = await api.post("/tasks", { title });
      setTasks([res.data, ...tasks]);
      setTitle("");
      toast.success("Task added");
    } catch {
      toast.error("Failed to add task");
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      clearAccessToken();
      window.location.href = "/login";
    }
  };

  return (
  <div className="min-h-screen flex justify-center py-10 px-4">
    <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-semibold">My Tasks</h1>
          <p className="text-sm text-gray-500">
            Manage your daily work
          </p>
        </div>

        <button
          onClick={logout}
          className="text-sm text-gray-500 hover:text-black"
        >
          Logout
        </button>
      </div>

      {/* SEARCH + FILTER */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          className="flex-1 px-3 py-2 rounded-md border"
          placeholder="Search tasks..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          className="px-3 py-2 rounded-md border"
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="done">Done</option>
        </select>
      </div>

      {/* ADD TASK */}
      <div className="flex gap-3 mb-6">
        <input
          className="flex-1 px-3 py-2 rounded-md border"
          placeholder="What do you need to do?"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <button
          onClick={addTask}
          className="bg-black text-white px-5 py-2 rounded-md hover:bg-gray-800"
        >
          Add
        </button>
      </div>

      {/* TASK LIST */}
      <ul className="space-y-3">
        {tasks.map(task => (
          <li
            key={task.id}
            className="flex items-center justify-between p-4 rounded-lg border bg-gray-50 hover:bg-gray-100"
          >
            {/* TITLE */}
            {editingId === task.id ? (
              <input
                className="flex-1 mr-3 px-2 py-1 rounded-md border"
                value={editTitle}
                onChange={e => setEditTitle(e.target.value)}
              />
            ) : (
              <div className="flex items-center gap-3">
                <span
                  className={`w-2 h-2 rounded-full ${
                    task.status === "done"
                      ? "bg-green-500"
                      : "bg-yellow-400"
                  }`}
                />

                <span
                  className={`text-sm ${
                    task.status === "done"
                      ? "line-through text-gray-400"
                      : ""
                  }`}
                >
                  {task.title}
                </span>
              </div>
            )}

            {/* ACTIONS */}
            <div className="flex items-center gap-3 text-sm">
              <button
                onClick={async () => {
                  const res = await api.patch(`/tasks/${task.id}/toggle`);
                  setTasks(tasks.map(t => (t.id === task.id ? res.data : t)));
                  toast.success("Status updated");
                }}
                className="text-gray-500 hover:text-black"
              >
                Toggle
              </button>

              {editingId === task.id ? (
                <>
                  <button
                    onClick={async () => {
                      const res = await api.put(
                        `/tasks/${task.id}`,
                        { title: editTitle }
                      );
                      setTasks(tasks.map(t => (t.id === task.id ? res.data : t)));
                      setEditingId(null);
                      toast.success("Task updated");
                    }}
                    className="text-gray-500 hover:text-black"
                  >
                    Save
                  </button>

                  <button
                    onClick={() => setEditingId(null)}
                    className="text-gray-400 hover:text-black"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setEditingId(task.id);
                    setEditTitle(task.title);
                  }}
                  className="text-gray-500 hover:text-black"
                >
                  Edit
                </button>
              )}

              <button
                onClick={async () => {
                  await api.delete(`/tasks/${task.id}`);
                  setTasks(tasks.filter(t => t.id !== task.id));
                  toast.success("Task deleted");
                }}
                className="text-red-400 hover:text-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* EMPTY STATE */}
      {tasks.length === 0 && (
        <div className="text-center text-gray-400 text-sm mt-10">
          No tasks yet. Add your first one 🚀
        </div>
      )}
    </div>
  </div>
);

}
