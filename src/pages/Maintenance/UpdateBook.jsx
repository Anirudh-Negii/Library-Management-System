import { useState } from "react";
import { Btn, Card, Field, Input, Select } from "../../components/ui";
import { getLS, setLS } from "../../utils/storage";

export default function UpdateBook() {
  const [serial, setSerial] = useState("");
  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [fetchErr, setFetchErr] = useState("");

  const handleFetch = () => {
    setFetchErr("");
    setSuccess("");
    setErrors({});

    if (!serial.trim()) {
      setFetchErr("Serial number is required.");
      return;
    }

    const books = getLS("lms_books", []);
    const book = books.find((item) => item.serialNumber === serial.trim());

    if (!book) {
      setFetchErr("No book found with this serial number.");
      setForm(null);
      return;
    }

    setForm({ ...book });
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.bookName.trim()) nextErrors.bookName = "Book name is required.";
    if (!form.authorName.trim()) nextErrors.authorName = "Author name is required.";
    if (!form.category.trim()) nextErrors.category = "Category is required.";
    return nextErrors;
  };

  const handleUpdate = () => {
    setSuccess("");
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const books = getLS("lms_books", []);
    const updated = books.map((book) => (book.id === form.id ? { ...form } : book));
    setLS("lms_books", updated);
    setSuccess("Book updated successfully!");
    setErrors({});
  };

  return (
    <Card title="✏️ Update Book">
      {success && <div className="bg-green-50 text-green-700 p-3 rounded mb-4 text-sm">{success}</div>}
      <div className="flex gap-3 mb-4">
        <Input
          value={serial}
          onChange={(e) => setSerial(e.target.value)}
          placeholder="Enter Serial Number to fetch book"
          className="max-w-xs"
        />
        <Btn onClick={handleFetch}>Fetch</Btn>
      </div>

      {fetchErr && <p className="text-red-600 text-sm mb-3">{fetchErr}</p>}

      {form && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <Field label="Book Name" required error={errors.bookName}>
            <Input value={form.bookName} onChange={(e) => setForm((prev) => ({ ...prev, bookName: e.target.value }))} />
          </Field>

          <Field label="Author Name" required error={errors.authorName}>
            <Input value={form.authorName} onChange={(e) => setForm((prev) => ({ ...prev, authorName: e.target.value }))} />
          </Field>

          <Field label="Category" required error={errors.category}>
            <Input value={form.category} onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))} />
          </Field>

          <Field label="Availability Status">
            <Select
              value={form.status}
              onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
              options={["Available", "Issued"]}
            />
          </Field>

          <div className="md:col-span-2">
            <Btn onClick={handleUpdate}>Update Book</Btn>
          </div>
        </div>
      )}
    </Card>
  );
}
