import { DEFAULT_USERS } from "../constants/defaults";
import { getLS } from "../utils/storage";

export default function Dashboard({ currentUser, setPage }) {
  const books = getLS("lms_books", []);
  const members = getLS("lms_memberships", []);
  getLS("lms_transactions", []);
  getLS("lms_users", DEFAULT_USERS);

  const stats = [
    { label: "Total Books", value: books.length, icon: "📚", color: "bg-indigo-50 text-indigo-700" },
    {
      label: "Available",
      value: books.filter((book) => book.status === "Available").length,
      icon: "✅",
      color: "bg-green-50 text-green-700",
    },
    {
      label: "Issued",
      value: books.filter((book) => book.status === "Issued").length,
      icon: "📕",
      color: "bg-red-50 text-red-700",
    },
    {
      label: "Active Members",
      value: members.filter((member) => member.status === "Active").length,
      icon: "👥",
      color: "bg-blue-50 text-blue-700",
    },
  ];

  const tiles = [
    ...(currentUser.role === "Admin"
      ? [
          {
            label: "Maintenance",
            icon: "🔧",
            page: "maintenance",
            desc: "Manage books, users & memberships",
          },
        ]
      : []),
    { label: "Transactions", icon: "🔄", page: "transactions", desc: "Issue, return & fine payment" },
    { label: "Reports", icon: "📊", page: "reports", desc: "View book availability reports" },
  ];

  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Welcome, {currentUser.name}</h1>
      <p className="text-gray-500 text-sm mb-6">Library Management System Dashboard</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className={`rounded-lg p-4 ${stat.color} flex items-center gap-3`}>
            <span className="text-2xl">{stat.icon}</span>
            <div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs font-medium opacity-80">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tiles.map((tile) => (
          <button
            key={tile.page}
            onClick={() => setPage(tile.page)}
            className="bg-white rounded-lg shadow p-6 text-left hover:shadow-md transition hover:border-indigo-300 border border-transparent"
          >
            <div className="text-3xl mb-2">{tile.icon}</div>
            <div className="font-bold text-gray-800">{tile.label}</div>
            <div className="text-sm text-gray-500 mt-1">{tile.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
