import { useState } from "react";
import { Btn, Card, Field, Input, Select } from "../../components/ui";
import { getLS, setLS } from "../../utils/storage";
import { uid } from "../../utils/date";

export default function UserManagement() {
  const [userType, setUserType] = useState("New User");
  const [fetchUsername, setFetchUsername] = useState("");
  const [form, setForm] = useState({ name: "", username: "", password: "", role: "User" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [fetchErr, setFetchErr] = useState("");
  const [existingId, setExistingId] = useState(null);
  const users = getLS("lms_users", []);

  const handleFetch = () => {
    setFetchErr("");
    setSuccess("");
    setErrors({});

    if (!fetchUsername.trim()) {
      setFetchErr("Username is required.");
      return;
    }

    const user = users.find((item) => item.username === fetchUsername.trim());
    if (!user) {
      setFetchErr("User not found.");
      setExistingId(null);
      setForm({ name: "", username: "", password: "", role: "User" });
      return;
    }

    setForm({ name: user.name, username: user.username, password: user.password, role: user.role });
    setExistingId(user.id);
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (userType === "New User") {
      if (!form.username.trim()) nextErrors.username = "Username is required.";
      if (!form.password.trim()) nextErrors.password = "Password is required.";
    }
    return nextErrors;
  };

  const handleSave = () => {
    setSuccess("");
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const allUsers = getLS("lms_users", []);
    if (userType === "New User") {
      if (allUsers.find((user) => user.username === form.username.trim())) {
        setErrors({ username: "Username already exists." });
        return;
      }

      const newUser = {
        id: uid(),
        name: form.name.trim(),
        username: form.username.trim(),
        password: form.password.trim(),
        role: form.role,
      };

      setLS("lms_users", [...allUsers, newUser]);
      setSuccess(`User "${newUser.name}" created successfully!`);
      setForm({ name: "", username: "", password: "", role: "User" });
    } else {
      if (!existingId) {
        setFetchErr("Please fetch a user first.");
        return;
      }

      const updated = allUsers.map((user) =>
        user.id === existingId ? { ...user, name: form.name.trim(), role: form.role } : user
      );
      setLS("lms_users", updated);
      setSuccess("User updated successfully!");
    }

    setErrors({});
  };

  return (
    <Card title="👤 User Management">
      {success && <div className="bg-green-50 text-green-700 p-3 rounded mb-4 text-sm">{success}</div>}

      <Field label="User Type">
        <Select
          value={userType}
          onChange={(e) => {
            setUserType(e.target.value);
            setForm({ name: "", username: "", password: "", role: "User" });
            setExistingId(null);
            setErrors({});
            setFetchErr("");
          }}
          options={["New User", "Existing User"]}
        />
      </Field>

      {userType === "Existing User" && (
        <div className="flex gap-3 mb-4">
          <Input
            value={fetchUsername}
            onChange={(e) => setFetchUsername(e.target.value)}
            placeholder="Enter username to fetch"
            className="max-w-xs"
          />
          <Btn onClick={handleFetch}>Fetch</Btn>
        </div>
      )}

      {fetchErr && <p className="text-red-600 text-sm mb-3">{fetchErr}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        <Field label="Name" required error={errors.name}>
          <Input
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="Full name"
          />
        </Field>

        {userType === "New User" && (
          <>
            <Field label="Username" required error={errors.username}>
              <Input
                value={form.username}
                onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
                placeholder="Login username"
              />
            </Field>

            <Field label="Password" required error={errors.password}>
              <Input
                type="password"
                value={form.password}
                onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                placeholder="Password"
              />
            </Field>
          </>
        )}

        <Field label="Role">
          <Select
            value={form.role}
            onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value }))}
            options={["User", "Admin"]}
          />
        </Field>
      </div>

      <Btn onClick={handleSave}>{userType === "New User" ? "Create User" : "Update User"}</Btn>
    </Card>
  );
}
