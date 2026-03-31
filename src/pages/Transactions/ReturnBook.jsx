import { useState } from "react";
import { Btn, Card, Field, Input } from "../../components/ui";
import { FINE_PER_DAY } from "../../constants/defaults";
import { diffDays, today } from "../../utils/date";
import { getLS } from "../../utils/storage";

export default function ReturnBook({ onGotoFine }) {
  const [serialNum, setSerialNum] = useState("");
  const [tx, setTx] = useState(null);
  const [actualReturn, setActualReturn] = useState(today());
  const [fetchErr, setFetchErr] = useState("");

  const handleFetch = () => {
    setFetchErr("");
    setTx(null);

    if (!serialNum.trim()) {
      setFetchErr("Serial number is required.");
      return;
    }

    const txs = getLS("lms_transactions", []);
    const found = txs.find((item) => item.serialNumber === serialNum.trim() && item.status === "Issued");

    if (!found) {
      setFetchErr("No active issued transaction found for this serial number.");
      return;
    }

    setTx(found);
    setActualReturn(today());
  };

  const handleReturn = () => {
    if (!tx) return;

    const overdue = diffDays(tx.returnDate, actualReturn);
    const fine = overdue > 0 ? overdue * FINE_PER_DAY : 0;
    const pending = {
      ...tx,
      actualReturnDate: actualReturn,
      fineAmount: fine,
      finePaid: fine === 0,
    };

    sessionStorage.setItem("lms_pending_return", JSON.stringify(pending));
    onGotoFine();
  };

  return (
    <Card title="📗 Return Book">
      <div className="flex gap-3 mb-4">
        <Input
          value={serialNum}
          onChange={(e) => setSerialNum(e.target.value)}
          placeholder="Enter Serial Number"
          className="max-w-xs"
        />
        <Btn onClick={handleFetch}>Fetch</Btn>
      </div>

      {fetchErr && <p className="text-red-600 text-sm mb-3">{fetchErr}</p>}

      {tx && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <Field label="Book Name">
            <Input value={tx.bookName} readOnly className="bg-gray-50 cursor-not-allowed" />
          </Field>
          <Field label="Author Name">
            <Input value={tx.authorName} readOnly className="bg-gray-50 cursor-not-allowed" />
          </Field>
          <Field label="Serial Number">
            <Input value={tx.serialNumber} readOnly className="bg-gray-50 cursor-not-allowed" />
          </Field>
          <Field label="Issue Date">
            <Input value={tx.issueDate} readOnly className="bg-gray-50 cursor-not-allowed" />
          </Field>
          <Field label="Expected Return Date">
            <Input value={tx.returnDate} readOnly className="bg-gray-50 cursor-not-allowed" />
          </Field>
          <Field label="Actual Return Date" required>
            <Input type="date" value={actualReturn} onChange={(e) => setActualReturn(e.target.value)} />
          </Field>
          <div className="md:col-span-2">
            {actualReturn > tx.returnDate && (
              <div className="bg-yellow-50 text-yellow-700 p-3 rounded text-sm mb-3">
                ⚠️ Overdue by {diffDays(tx.returnDate, actualReturn)} day(s). Fine: ₹
                {diffDays(tx.returnDate, actualReturn) * FINE_PER_DAY}
              </div>
            )}
            <Btn onClick={handleReturn}>Confirm Return → Proceed to Fine Payment</Btn>
          </div>
        </div>
      )}
    </Card>
  );
}
