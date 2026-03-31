import AddBook from "./AddBook";
import AddMembership from "./AddMembership";
import UpdateBook from "./UpdateBook";
import UpdateMembership from "./UpdateMembership";
import UserManagement from "./UserManagement";

export default function Maintenance({ subPage, setSubPage }) {
  const menus = [
    { id: "addBook", label: "📘 Add Book" },
    { id: "updateBook", label: "✏️ Update Book" },
    { id: "userMgmt", label: "👤 User Management" },
    { id: "addMembership", label: "🪪 Add Membership" },
    { id: "updateMembership", label: "🔄 Update Membership" },
  ];

  if (!subPage) {
    return (
      <div className="py-4">
        <h2 className="text-xl font-bold text-gray-800 mb-4">🔧 Maintenance</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {menus.map((menu) => (
            <button
              key={menu.id}
              onClick={() => setSubPage(menu.id)}
              className="bg-white rounded-lg shadow p-5 text-left hover:shadow-md transition border border-transparent hover:border-indigo-300"
            >
              <div className="font-semibold text-gray-800">{menu.label}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const renderSubPage = () => {
    switch (subPage) {
      case "addBook":
        return <AddBook />;
      case "updateBook":
        return <UpdateBook />;
      case "userMgmt":
        return <UserManagement />;
      case "addMembership":
        return <AddMembership />;
      case "updateMembership":
        return <UpdateMembership />;
      default:
        return null;
    }
  };

  return (
    <div className="py-4">
      <button
        onClick={() => setSubPage(null)}
        className="text-indigo-600 hover:underline text-sm mb-4 flex items-center gap-1"
      >
        ← Back to Maintenance
      </button>
      {renderSubPage()}
    </div>
  );
}
