
import { useState, useEffect } from "react";

const initialTasks = [
  {
    id: 1,
    title: "Complete React Project",
    category: "Development",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Study JavaScript",
    category: "Learning",
    status: "Completed",
  },
  {
    id: 3,
    title: "Design Website UI",
    category: "Design",
    status: "Pending",
  },
];

function Dashboard({ activePage, darkMode, setDarkMode }) {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("tasks");
      return saved ? JSON.parse(saved) : initialTasks;
    } catch {
      return initialTasks;
    }
  });

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Development");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const total = tasks.length;
  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;
  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;
  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const progress = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  const addOrUpdateTask = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    if (editingId !== null) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingId
            ? { ...task, title: title.trim(), category }
            : task
        )
      );
      setEditingId(null);
    } else {
      const newTask = {
        id: Date.now(),
        title: title.trim(),
        category,
        status: "Pending",
      };

      setTasks((prev) => [...prev, newTask]);
    }

    setTitle("");
    setCategory("Development");
  };

  const editTask = (task) => {
    setTitle(task.title);
    setCategory(task.category);
    setEditingId(task.id);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setCategory("Development");
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const changeStatus = (id, status) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.category.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  const dark = darkMode
    ? "bg-slate-800 border-slate-700 text-white"
    : "bg-white border-slate-100 text-slate-800";

  const inputStyle = darkMode
    ? "bg-slate-700 border-slate-600 text-white"
    : "bg-white border-slate-200 text-slate-800";

  const muted = darkMode ? "text-slate-400" : "text-slate-500";

  const pageTitle = {
    Dashboard: "Dashboard",
    "My Tasks": "My Tasks",
    Analytics: "Analytics",
    Profile: "My Profile",
  };

  const renderTask = (task) => (
    <div
      key={task.id}
      className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-xl border ${
        darkMode
          ? "bg-slate-700/50 border-slate-700"
          : "bg-slate-50 border-slate-100"
      }`}
    >
      <div className="min-w-0">
        <h3 className="font-semibold text-lg break-words">
          {task.title}
        </h3>
        <p className={`text-sm ${muted}`}>
          {task.category}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={task.status}
          onChange={(e) => changeStatus(task.id, e.target.value)}
          className={`border rounded-lg px-3 py-2 text-sm ${inputStyle}`}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <button
          onClick={() => editTask(task)}
          className="px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          Edit
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="px-3 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );

  return (
    <main
      className={`flex-1 min-w-0 min-h-screen p-5 md:p-8 transition-colors ${
        darkMode
          ? "bg-slate-900 text-white"
          : "bg-slate-50 text-slate-800"
      }`}
    >
      {/* HEADER */}
      <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            {pageTitle[activePage] || "Dashboard"}
          </h1>
          <p className={muted}>
            Welcome back! Here's your task overview.
          </p>
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      {/* STATISTICS */}
      {activePage !== "Profile" && (
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          {[
            { label: "Total Tasks", value: total, icon: "📋" },
            { label: "Completed", value: completed, icon: "✅" },
            { label: "In Progress", value: inProgress, icon: "⏳" },
            { label: "Pending", value: pending, icon: "📝" },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`p-6 rounded-2xl border shadow-sm ${dark}`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className={muted}>{stat.label}</p>
                  <h2 className="text-3xl font-bold mt-2">
                    {stat.value}
                  </h2>
                </div>
                <span className="text-3xl">{stat.icon}</span>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* DASHBOARD PAGE */}
      {activePage === "Dashboard" && (
        <>
          <section className={`p-6 rounded-2xl border shadow-sm mb-8 ${dark}`}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Overall Progress</h2>
              <span className="text-2xl font-bold text-indigo-500">
                {progress}%
              </span>
            </div>

            <div className={`w-full h-4 rounded-full overflow-hidden ${
              darkMode ? "bg-slate-700" : "bg-slate-100"
            }`}>
              <div
                className="h-full bg-indigo-600 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className={`mt-3 text-sm ${muted}`}>
              {completed} of {total} tasks completed.
            </p>
          </section>

          <section className={`p-6 rounded-2xl border shadow-sm ${dark}`}>
            <h2 className="text-xl font-bold mb-5">Recent Tasks</h2>

            <div className="space-y-3">
              {tasks.slice(0, 4).map(renderTask)}

              {tasks.length === 0 && (
                <p className={`text-center py-6 ${muted}`}>
                  No tasks yet. Add your first task!
                </p>
              )}
            </div>
          </section>
        </>
      )}

      {/* MY TASKS PAGE */}
      {activePage === "My Tasks" && (
        <>
          <section className={`p-6 rounded-2xl border shadow-sm mb-8 ${dark}`}>
            <h2 className="text-xl font-bold mb-5">
              {editingId !== null ? "Edit Task" : "Add New Task"}
            </h2>

            <form
              onSubmit={addOrUpdateTask}
              className="flex flex-col md:flex-row gap-3"
            >
              <input
                type="text"
                placeholder="Enter task title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`flex-1 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 ${inputStyle}`}
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={`border rounded-xl px-4 py-3 ${inputStyle}`}
              >
                <option>Development</option>
                <option>Learning</option>
                <option>Design</option>
                <option>Personal</option>
              </select>

              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold"
              >
                {editingId !== null ? "Update Task" : "+ Add Task"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="px-5 py-3 rounded-xl bg-slate-500 text-white"
                >
                  Cancel
                </button>
              )}
            </form>
          </section>

          <section className={`p-6 rounded-2xl border shadow-sm ${dark}`}>
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
              <h2 className="text-xl font-bold">All Tasks</h2>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className={`border rounded-xl px-4 py-2 ${inputStyle}`}
                />

                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className={`border rounded-xl px-4 py-2 ${inputStyle}`}
                >
                  <option>All</option>
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </div>
            </div>

            <div className="space-y-3">
              {filteredTasks.map(renderTask)}

              {filteredTasks.length === 0 && (
                <p className={`text-center py-8 ${muted}`}>
                  No tasks found.
                </p>
              )}
            </div>
          </section>
        </>
      )}

      {/* ANALYTICS PAGE */}
      {activePage === "Analytics" && (
        <section className={`p-6 rounded-2xl border shadow-sm ${dark}`}>
          <h2 className="text-xl font-bold mb-6">Tasks Analytics</h2>

          <div className="space-y-6">
            {[
              { label: "Completed", value: completed, color: "bg-green-500" },
              { label: "In Progress", value: inProgress, color: "bg-blue-500" },
              { label: "Pending", value: pending, color: "bg-orange-500" },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium">{item.label}</span>
                  <span className={muted}>{item.value} tasks</span>
                </div>

                <div className={`h-4 rounded-full overflow-hidden ${
                  darkMode ? "bg-slate-700" : "bg-slate-100"
                }`}>
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{
                      width: `${total === 0 ? 0 : (item.value / total) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className={`mt-8 p-5 rounded-xl ${
            darkMode ? "bg-slate-700" : "bg-indigo-50"
          }`}>
            <p className="font-semibold">Completion Rate</p>
            <p className="text-4xl font-bold text-indigo-500 mt-2">
              {progress}%
            </p>
          </div>
        </section>
      )}

      {/* PROFILE PAGE */}
      {activePage === "Profile" && (
        <section className={`p-8 rounded-2xl border shadow-sm max-w-2xl ${dark}`}>
          <div className="flex items-center gap-5 mb-8">
            <div className="w-20 h-20 rounded-full bg-indigo-600 text-white flex items-center justify-center text-3xl font-bold">
              Y
            </div>
            <div>
              <h2 className="text-2xl font-bold">TaskFlow User</h2>
              <p className={muted}>Personal Account</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className={`p-4 rounded-xl ${
              darkMode ? "bg-slate-700" : "bg-slate-50"
            }`}>
              <p className={`text-sm ${muted}`}>Account</p>
              <p className="font-semibold">TaskFlow User</p>
            </div>

            <div className={`p-4 rounded-xl ${
              darkMode ? "bg-slate-700" : "bg-slate-50"
            }`}>
              <p className={`text-sm ${muted}`}>Total Tasks</p>
              <p className="font-semibold">{total}</p>
            </div>

            <div className={`p-4 rounded-xl ${
              darkMode ? "bg-slate-700" : "bg-slate-50"
            }`}>
              <p className={`text-sm ${muted}`}>Completed Tasks</p>
              <p className="font-semibold">{completed}</p>
            </div>
          </div>
        </section>
      )}

      <footer className={`text-center text-sm mt-8 ${muted}`}>
        © 2026 TaskFlow. All rights reserved.
      </footer>
    </main>
  );
}

export default Dashboard;
