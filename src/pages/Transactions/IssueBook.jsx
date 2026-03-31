import { useState } from "react";
import { Btn, Card, Field, Input, Select } from "../../components/ui";
import { addDays, diffDays, today, uid } from "../../utils/date";
import { getLS, setLS } from "../../utils/storage";

export default function IssueBook() {
  const books = getLS("lms_books", []).filter((book) => book.status === "Available");
  const [form, setForm] = useState({
    bookName: "",
    authorName: "",
    issueDate: today(),
    returnDate: addDays(today(), 15),
    remarks: "",
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleBookChange = (bookName) => {
    const book = books.find((item) => item.bookName === bookName);
    setForm((prev) => ({ ...prev, bookName, authorName: book ? book.authorName : "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.bookName) nextErrors.bookName = "Please select a book.";
    if (!form.issueDate) nextErrors.issueDate = "Issue date is required.";
    else if (form.issueDate < today()) nextErrors.issueDate = "Issue date cannot be in the past.";

    if (!form.returnDate) nextErrors.returnDate = "Return date is required.";
    else if (diffDays(form.issueDate, form.returnDate) > 15) {
      nextErrors.returnDate = "Return date cannot exceed 15 days from issue date.";
    } else if (form.returnDate < form.issueDate) {
      nextErrors.returnDate = "Return date cannot be before issue date.";
    }

    return nextErrors;
  };

  const handleSubmit = () => {
    setSuccess("");
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const allBooks = getLS("lms_books", []);
    const book = allBooks.find((item) => item.bookName === form.bookName && item.status === "Available");

    if (!book) {
      setErrors({ bookName: "Book is no longer available." });
      return;
    }

    const tx = {
      id: uid(),
      bookId: book.id,
      serialNumber: book.serialNumber,
      bookName: book.bookName,
      authorName: book.authorName,
      issueDate: form.issueDate,
      returnDate: form.returnDate,
      actualReturnDate: null,
      remarks: form.remarks,
      status: "Issued",
      fineAmount: 0,
      finePaid: false,
    };

    setLS("lms_transactions", [...getLS("lms_transactions", []), tx]);
    setLS(
      "lms_books",
      allBooks.map((item) => (item.id === book.id ? { ...item, status: "Issued" } : item))
    );

    setSuccess(`Book "${book.bookName}" issued successfully! Return by ${form.returnDate}.`);
    setForm({ bookName: "", authorName: "", issueDate: today(), returnDate: addDays(today(), 15), remarks: "" });
    setErrors({});
  };

  return (
    <Card title="📕 Issue Book">
      {success && <div className="bg-green-50 text-green-700 p-3 rounded mb-4 text-sm">{success}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        <Field label="Book Name" required error={errors.bookName}>
          <Select
            value={form.bookName}
            onChange={(e) => handleBookChange(e.target.value)}
            options={[
              { value: "", label: "-- Select Available Book --" },
              ...books.map((book) => ({ value: book.bookName, label: book.bookName })),
            ]}
          />
        </Field>

        <Field label="Author Name">
          <Input value={form.authorName} readOnly className="bg-gray-50 cursor-not-allowed" placeholder="Auto-filled" />
        </Field>

        <Field label="Issue Date" required error={errors.issueDate}>
          <Input
            type="date"
            value={form.issueDate}
            min={today()}
            onChange={(e) => {
              const nextDate = addDays(e.target.value, 15);
              setForm((prev) => ({ ...prev, issueDate: e.target.value, returnDate: nextDate }));
            }}
          />
        </Field>

        <Field label="Return Date (max 15 days)" required error={errors.returnDate}>
          <Input
            type="date"
            value={form.returnDate}
            min={form.issueDate}
            max={addDays(form.issueDate, 15)}
            onChange={(e) => setForm((prev) => ({ ...prev, returnDate: e.target.value }))}
          />
        </Field>

        <Field label="Remarks" className="md:col-span-2">
          <Input
            value={form.remarks}
            onChange={(e) => setForm((prev) => ({ ...prev, remarks: e.target.value }))}
            placeholder="Optional remarks"
          />
        </Field>
      </div>
      <Btn onClick={handleSubmit}>Issue Book</Btn>
    </Card>
  );
}
