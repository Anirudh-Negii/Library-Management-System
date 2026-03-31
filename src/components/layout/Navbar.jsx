export default function Navbar({ currentUser, onLogout, page, setPage }) {
  const navItems = [
    { id: "dashboard", label: "🏠 Dashboard" },
    ...(currentUser.role === "Admin" ? [{ id: "maintenance", label: "🔧 Maintenance" }] : []),
    { id: "transactions", label: "🔄 Transactions" },
    { id: "reports", label: "📊 Reports" },
  ];

  return (
    <nav className="bg-indigo-800 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-16">
        <div className="flex items-center gap-1">
          <span className="text-2xl mr-3">📚</span>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`px-4 py-2 rounded text-base font-medium transition ${page === item.id ? "bg-white text-indigo-800" : "hover:bg-indigo-700"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-base opacity-80">
            👨‍💼 {currentUser.name}{" "}
            <span className="bg-indigo-600 px-2 py-1 rounded text-sm ml-1">{currentUser.role}</span>
          </span>
          <button onClick={onLogout} className="text-base bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
