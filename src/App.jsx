import { useState } from "react";
import Navbar from "./components/layout/Navbar";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Maintenance from "./pages/Maintenance";
import Reports from "./pages/Reports";
import Transactions from "./pages/Transactions";
import { getLS, initializeStorage, setLS } from "./utils/storage";

initializeStorage();

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => getLS("lms_current_user", null));
  const [page, setPage] = useState("dashboard");
  const [subPage, setSubPage] = useState(null);

  const handleLogin = (user) => {
    setLS("lms_current_user", user);
    setCurrentUser(user);
    setPage("dashboard");
    setSubPage(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("lms_current_user");
    setCurrentUser(null);
    setPage("dashboard");
    setSubPage(null);
  };

  const navTo = (nextPage) => {
    setPage(nextPage);
    setSubPage(null);
  };

  if (!currentUser) return <Login onLogin={handleLogin} />;

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar currentUser={currentUser} onLogout={handleLogout} page={page} setPage={navTo} />
      <main className="max-w-6xl mx-auto p-4">
        {page === "dashboard" && <Dashboard currentUser={currentUser} setPage={navTo} />}
        {page === "maintenance" &&
          (currentUser.role === "Admin" ? (
            <Maintenance subPage={subPage} setSubPage={setSubPage} />
          ) : (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded p-4 mt-4">
              🚫 Access Denied: This section is for Admins only.
            </div>
          ))}
        {page === "transactions" && <Transactions subPage={subPage} setSubPage={setSubPage} />}
        {page === "reports" && <Reports />}
      </main>
    </div>
  );
}
