import { useState } from "react";
import { Btn, Card, Field, Input } from "../../components/ui";
import { getLS, setLS } from "../../utils/storage";

export default function FinePayment({ onDone }) {
  const [pending] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("lms_pending_return"));
    } catch {
      return null;
    }
  });
  const [finePaid, setFinePaid] = useState(pending?.fineAmount === 0);
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!pending) {
    return (
      <Card title="💰 Fine Payment">
        <p className="text-gray-500">No pending return found. Please initiate return from the Return Book page.</p>
        <Btn onClick={onDone} className="mt-4" variant="secondary">
          Back to Transactions
        </Btn>
      </Card>
    );
  }

  const handleConfirm = () => {
    setError("");
    if (pending.fineAmount > 0 && !finePaid) {
      setError("Fine must be paid before completing the return.");
      return;
    }

    const txs = getLS("lms_transactions", []);
    const updatedTxs = txs.map((tx) =>
      tx.id === pending.id
        ? {
            ...tx,
            actualReturnDate: pending.actualReturnDate,
            fineAmount: pending.fineAmount,
            finePaid: finePaid || pending.fineAmount === 0,
            remarks,
            status: "Returned",
          }
        : tx
    );

    setLS("lms_transactions", updatedTxs);

    const books = getLS("lms_books", []);
    setLS(
      "lms_books",
      books.map((book) => (book.id === pending.bookId ? { ...book, status: "Available" } : book))
    );

    sessionStorage.removeItem("lms_pending_return");
    setSuccess(`Return completed for "${pending.bookName}". Book is now available.`);
  };

  return (
    <Card title="💰 Fine Payment">
      {success ? (
        <div>
          <div className="bg-green-50 text-green-700 p-4 rounded text-sm mb-4">{success}</div>
          <Btn onClick={onDone} variant="secondary">
            Back to Transactions
          </Btn>
        </div>
      ) : (
        <div>
          <div className="bg-gray-50 rounded p-4 mb-4 grid grid-cols-2 gap-2 text-sm">
            <div>
              <strong>Book:</strong> {pending.bookName}
            </div>
            <div>
              <strong>Author:</strong> {pending.authorName}
            </div>
            <div>
              <strong>Serial No:</strong> {pending.serialNumber}
            </div>
            <div>
              <strong>Issue Date:</strong> {pending.issueDate}
            </div>
            <div>
              <strong>Due Date:</strong> {pending.returnDate}
            </div>
            <div>
              <strong>Return Date:</strong> {pending.actualReturnDate}
            </div>
            <div className={pending.fineAmount > 0 ? "text-red-600 font-bold" : "text-green-600 font-bold"}>
              <strong>Fine Amount:</strong> ₹{pending.fineAmount}
            </div>
          </div>

          {error && <div className="bg-red-50 text-red-700 p-3 rounded text-sm mb-3">{error}</div>}

          {pending.fineAmount > 0 && (
            <Field label="Fine Payment">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={finePaid}
                  onChange={(e) => setFinePaid(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm">Fine Paid (₹{pending.fineAmount})</span>
              </label>
            </Field>
          )}

          {pending.fineAmount === 0 && (
            <div className="bg-green-50 text-green-600 text-sm p-3 rounded mb-4">✅ No fine applicable. Returned on time.</div>
          )}

          <Field label="Remarks">
            <Input value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder="Optional remarks" />
          </Field>

          <Btn onClick={handleConfirm} variant="success">
            Confirm Return & Complete
          </Btn>
        </div>
      )}
    </Card>
  );
}
