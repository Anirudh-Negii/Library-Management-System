import { useState } from "react";
import { Btn, Card, Field, Input, Select } from "../../components/ui";
import { getLS, setLS } from "../../utils/storage";
import { uid } from "../../utils/date";

export default function AddBook() {
  const empty = { bookName: "", authorName: "", category: "", serialNumber: "", status: "Available" };
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {
    const nextErrors = {};
    if (!form.bookName.trim()) nextErrors.bookName = "Book name is required.";
    if (!form.authorName.trim()) nextErrors.authorName = "Author name is required.";
    if (!form.category.trim()) nextErrors.category = "Category is required.";
    if (!form.serialNumber.trim()) nextErrors.serialNumber = "Serial number is required.";
    return nextErrors;
  };

  const handleSubmit = () => {
    setSuccess("");
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const books = getLS("lms_books", []);
    if (books.find((book) => book.serialNumber === form.serialNumber.trim())) {
      setErrors({ serialNumber: "Serial number already exists." });
      return;
    }

    const newBook = {
      ...form,
      id: uid(),
      bookName: form.bookName.trim(),
      authorName: form.authorName.trim(),
      category: form.category.trim(),
      serialNumber: form.serialNumber.trim(),
    };

    setLS("lms_books", [...books, newBook]);
    setSuccess(`Book "${newBook.bookName}" added successfully!`);
    setForm(empty);
    setErrors({});
  };

  return (
    <Card title="📘 Add Book">
      {success && <div className="bg-green-50 text-green-700 p-3 rounded mb-4 text-sm">{success}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        <Field label="Book Name" required error={errors.bookName}>
          <Input
            value={form.bookName}
            onChange={(e) => setForm((prev) => ({ ...prev, bookName: e.target.value }))}
            placeholder="Enter book name"
          />
        </Field>

        <Field label="Author Name" required error={errors.authorName}>
          <Input
            value={form.authorName}
            onChange={(e) => setForm((prev) => ({ ...prev, authorName: e.target.value }))}
            placeholder="Enter author name"
          />
        </Field>

        <Field label="Category" required error={errors.category}>
          <Input
            value={form.category}
            onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
            placeholder="e.g. Fiction, Science"
          />
        </Field>

        <Field label="Serial Number" required error={errors.serialNumber}>
          <Input
            value={form.serialNumber}
            onChange={(e) => setForm((prev) => ({ ...prev, serialNumber: e.target.value }))}
            placeholder="Unique serial number"
          />
        </Field>

        <Field label="Availability Status">
          <Select
            value={form.status}
            onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
            options={["Available", "Issued"]}
          />
        </Field>
      </div>
      <Btn onClick={handleSubmit}>Add Book</Btn>
    </Card>
  );
}
