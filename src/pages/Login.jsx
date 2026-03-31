import { useState } from "react";
import { Btn, Field, Input } from "../components/ui";
import { DEFAULT_USERS } from "../constants/defaults";
import { getLS } from "../utils/storage";

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.username.trim() || !form.password.trim()) {
      setError("Both fields are required.");
      return;
    }

    const users = getLS("lms_users", DEFAULT_USERS);
    const user = users.find((u) => u.username === form.username && u.password === form.password);

    if (!user) {
      setError("Invalid username or password.");
      return;
    }

    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-indigo-700 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm">
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">📚</div>
          <h1 className="text-2xl font-bold text-gray-800">Library System</h1>
          <p className="text-gray-500 text-sm mt-1">Sign in to continue</p>
        </div>

        <form onSubmit={handleSubmit}>
          <Field label="Username" required>
            <Input
              type="text"
              placeholder="admin or user"
              value={form.username}
              onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
            />
          </Field>

          <Field label="Password" required>
            <div className="relative">
              <Input
                type={showPw ? "text" : "password"}
                placeholder="Password"
                value={form.password}
                onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPw((prev) => !prev)}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 text-xs"
              >
                {showPw ? "Hide" : "Show"}
              </button>
            </div>
          </Field>

          {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
          <Btn type="submit" className="w-full py-2.5">
            Login
          </Btn>
        </form>

        
      </div>
    </div>
  );
}
