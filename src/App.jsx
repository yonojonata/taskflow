
import { useState, useEffect } from "react";
import Sidebar from "./component/Sidebar";
import Dashboard from "./Dashboard";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("taskflow-dark") === "true";
  });

  useEffect(() => {
    localStorage.setItem("taskflow-dark", String(darkMode));
  }, [darkMode]);

  return (
    <div
      className={`flex min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-slate-900" : "bg-slate-50"
      }`}
    >
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <Dashboard
        activePage={activePage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
    </div>
  );
}

export default App;
