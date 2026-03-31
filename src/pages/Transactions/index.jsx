import BookSearch from "./BookSearch";
import FinePayment from "./FinePayment";
import IssueBook from "./IssueBook";
import ReturnBook from "./ReturnBook";

export default function Transactions({ subPage, setSubPage }) {
  const menus = [
    { id: "search", label: "🔍 Book Availability" },
    { id: "issue", label: "📕 Issue Book" },
    { id: "returnBook", label: "📗 Return Book" },
  ];

  if (!subPage) {
    return (
      <div className="py-4">
        <h2 className="text-xl font-bold text-gray-800 mb-4">🔄 Transactions</h2>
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
      case "search":
        return <BookSearch />;
      case "issue":
        return <IssueBook />;
      case "returnBook":
        return <ReturnBook onGotoFine={() => setSubPage("fine")} />;
      case "fine":
        return <FinePayment onDone={() => setSubPage(null)} />;
      default:
        return null;
    }
  };

  return (
    <div className="py-4">
      {subPage !== "fine" && (
        <button
          onClick={() => setSubPage(null)}
          className="text-indigo-600 hover:underline text-sm mb-4 flex items-center gap-1"
        >
          ← Back to Transactions
        </button>
      )}
      {renderSubPage()}
    </div>
  );
}
