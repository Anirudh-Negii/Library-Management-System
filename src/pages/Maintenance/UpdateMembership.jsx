import { useState } from "react";
import { Badge, Btn, Card, Field, Input, Select } from "../../components/ui";
import { today } from "../../utils/date";
import { getLS, setLS } from "../../utils/storage";

export default function UpdateMembership() {
  const [memId, setMemId] = useState("");
  const [membership, setMembership] = useState(null);
  const [action, setAction] = useState("extend");
  const [extDur, setExtDur] = useState("6 months");
  const [fetchErr, setFetchErr] = useState("");
  const [success, setSuccess] = useState("");

  const handleFetch = () => {
    setFetchErr("");
    setSuccess("");
    setMembership(null);

    if (!memId.trim()) {
      setFetchErr("Membership ID is required.");
      return;
    }

    const memberships = getLS("lms_memberships", []);
    const found = memberships.find((item) => item.membershipId === memId.trim());

    if (!found) {
      setFetchErr("Membership not found.");
      return;
    }

    setMembership(found);
  };

  const handleUpdate = () => {
    setSuccess("");
    const memberships = getLS("lms_memberships", []);

    let updated;
    if (action === "cancel") {
      updated = memberships.map((item) =>
        item.id === membership.id ? { ...item, status: "Cancelled" } : item
      );
      setSuccess("Membership cancelled.");
    } else {
      const months = extDur === "6 months" ? 6 : extDur === "1 year" ? 12 : 24;
      const baseDate = membership.endDate > today() ? membership.endDate : today();
      const date = new Date(baseDate);
      date.setMonth(date.getMonth() + months);
      const newEnd = date.toISOString().split("T")[0];

      updated = memberships.map((item) =>
        item.id === membership.id ? { ...item, endDate: newEnd, status: "Active" } : item
      );
      setSuccess(`Membership extended to ${newEnd}.`);
    }

    setLS("lms_memberships", updated);
    setMembership(updated.find((item) => item.id === membership.id));
  };

  return (
    <Card title="🔄 Update Membership">
      {success && <div className="bg-green-50 text-green-700 p-3 rounded mb-4 text-sm">{success}</div>}
      <div className="flex gap-3 mb-4">
        <Input
          value={memId}
          onChange={(e) => setMemId(e.target.value)}
          placeholder="Enter Membership ID"
          className="max-w-xs"
        />
        <Btn onClick={handleFetch}>Fetch</Btn>
      </div>

      {fetchErr && <p className="text-red-600 text-sm mb-3">{fetchErr}</p>}

      {membership && (
        <div>
          <div className="bg-gray-50 rounded p-3 mb-4 text-sm grid grid-cols-2 gap-2">
            <div>
              <strong>Member:</strong> {membership.userName}
            </div>
            <div>
              <strong>Status:</strong> <Badge status={membership.status} />
            </div>
            <div>
              <strong>Start:</strong> {membership.startDate}
            </div>
            <div>
              <strong>End:</strong> {membership.endDate}
            </div>
          </div>

          <Field label="Action">
            <Select
              value={action}
              onChange={(e) => setAction(e.target.value)}
              options={[
                { value: "extend", label: "Extend Membership" },
                { value: "cancel", label: "Cancel Membership" },
              ]}
            />
          </Field>

          {action === "extend" && (
            <Field label="Extension Duration">
              <Select
                value={extDur}
                onChange={(e) => setExtDur(e.target.value)}
                options={["6 months", "1 year", "2 years"]}
              />
            </Field>
          )}

          <Btn onClick={handleUpdate} variant={action === "cancel" ? "danger" : "primary"}>
            {action === "cancel" ? "Cancel Membership" : "Extend Membership"}
          </Btn>
        </div>
      )}
    </Card>
  );
}
