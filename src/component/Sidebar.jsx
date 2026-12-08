
import { useState } from "react";

function Sidebar({ activePage, setActivePage }) {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Dashboard", icon: "📊" },
    { name: "My Tasks", icon: "📋" },
    { name: "Analytics", icon: "📈" },
    { name: "Profile", icon: "👤" },
  ];

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-50 bg-indigo-600 text-white p-3 rounded-xl md:hidden"
      >
        ☰
      </button>

      <aside className={`fixed md:sticky top-0 left-0 z-40 w-64 h-screen bg-slate-950 text-white p-6 flex flex-col transition-transform ${
        open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}>
        <h1 className="text-2xl font-bold mb-10 text-indigo-400">
          TaskFlow.
        </h1>

        <p className="text-slate-500 text-xs mb-4 uppercase">
          Workspace
        </p>

        <nav className="space-y-2">
          {links.map((link) => (
            <button
              key={link.name}
              onClick={() => {
                setActivePage(link.name);
                setOpen(false);
              }}
              className={`w-full text-left p-3 rounded-xl transition ${
                activePage === link.name
                  ? "bg-indigo-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {link.icon} <span className="ml-3">{link.name}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto border-t border-slate-800 pt-5">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 rounded-full w-10 h-10 flex items-center justify-center">
              Y
            </div>
            <div>
              <p className="font-semibold">My Account</p>
              <p className="text-xs text-slate-400">TaskFlow User</p>
            </div>
          </div>
        </div>
      </aside>

      {open && (
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
        />
      )}
    </>
  );
}

export default Sidebar;
