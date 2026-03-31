import { useState } from "react";
import { Btn, Card, Field, Input, Select } from "../../components/ui";
import { today, uid } from "../../utils/date";
import { getLS, setLS } from "../../utils/storage";

export default function AddMembership() {
  const empty = { membershipId: "", userName: "", duration: "6 months", startDate: today() };
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const calcEndDate = (start, duration) => {
    const months = duration === "6 months" ? 6 : duration === "1 year" ? 12 : 24;
    const date = new Date(start);
    date.setMonth(date.getMonth() + months);
    return date.toISOString().split("T")[0];
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.membershipId.trim()) nextErrors.membershipId = "Membership ID is required.";
    if (!form.userName.trim()) nextErrors.userName = "User name is required.";
    if (!form.startDate) nextErrors.startDate = "Start date is required.";
    return nextErrors;
  };

  const handleSubmit = () => {
    setSuccess("");
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const memberships = getLS("lms_memberships", []);
    if (memberships.find((membership) => membership.membershipId === form.membershipId.trim())) {
      setErrors({ membershipId: "Membership ID already exists." });
      return;
    }

    const endDate = calcEndDate(form.startDate, form.duration);
    const newMembership = {
      id: uid(),
      ...form,
      membershipId: form.membershipId.trim(),
      userName: form.userName.trim(),
      endDate,
      status: "Active",
    };

    setLS("lms_memberships", [...memberships, newMembership]);
    setSuccess(`Membership "${newMembership.membershipId}" added! Valid till ${endDate}.`);
    setForm(empty);
    setErrors({});
  };

  return (
    <Card title="🪪 Add Membership">
      {success && <div className="bg-green-50 text-green-700 p-3 rounded mb-4 text-sm">{success}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        <Field label="Membership ID" required error={errors.membershipId}>
          <Input
            value={form.membershipId}
            onChange={(e) => setForm((prev) => ({ ...prev, membershipId: e.target.value }))}
            placeholder="e.g. MEM001"
          />
        </Field>

        <Field label="User Name" required error={errors.userName}>
          <Input
            value={form.userName}
            onChange={(e) => setForm((prev) => ({ ...prev, userName: e.target.value }))}
            placeholder="Member's name"
          />
        </Field>

        <Field label="Membership Duration">
          <Select
            value={form.duration}
            onChange={(e) => setForm((prev) => ({ ...prev, duration: e.target.value }))}
            options={["6 months", "1 year", "2 years"]}
          />
        </Field>

        <Field label="Start Date" required error={errors.startDate}>
          <Input
            type="date"
            value={form.startDate}
            onChange={(e) => setForm((prev) => ({ ...prev, startDate: e.target.value }))}
          />
        </Field>
      </div>
      <Btn onClick={handleSubmit}>Add Membership</Btn>
    </Card>
  );
}
