import { useState } from "react";
import { Badge, Card, Select } from "../components/ui";
import { getLS } from "../utils/storage";

export default function Reports() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");

  const allBooks = getLS("lms_books", []);
  const transactions = getLS("lms_transactions", []);

  const books = filter === "all" ? allBooks : allBooks.filter((book) => book.status === filter);

  const getLastTx = (bookId) => {
    const txList = transactions.filter((tx) => tx.bookId === bookId);
    return txList.length ? txList[txList.length - 1] : null;
  };

  return (
    <div className="py-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4">📊 Reports — Book Availability</h2>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <label className="text-sm font-semibold text-gray-600">Filter:</label>
          <Select
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value);
              setSelected(null);
            }}
            options={[
              { value: "all", label: "All Books" },
              { value: "Available", label: "Available Only" },
              { value: "Issued", label: "Issued Only" },
            ]}
            className="w-44"
          />
          <span className="text-sm text-gray-500 ml-auto">{books.length} book(s)</span>
        </div>

        {books.length === 0 ? (
          <div className="text-gray-400 text-sm py-6 text-center">No books found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2 text-left text-gray-600">Select</th>
                  <th className="px-3 py-2 text-left text-gray-600">Book Name</th>
                  <th className="px-3 py-2 text-left text-gray-600">Author</th>
                  <th className="px-3 py-2 text-left text-gray-600">Category</th>
                  <th className="px-3 py-2 text-left text-gray-600">Serial No.</th>
                  <th className="px-3 py-2 text-left text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr
                    key={book.id}
                    className="border-t hover:bg-indigo-50 cursor-pointer"
                    onClick={() => setSelected(selected === book.id ? null : book.id)}
                  >
                    <td className="px-3 py-2">
                      <input
                        type="radio"
                        name="reportSelect"
                        checked={selected === book.id}
                        onChange={() => setSelected(book.id)}
                      />
                    </td>
                    <td className="px-3 py-2 font-medium">{book.bookName}</td>
                    <td className="px-3 py-2">{book.authorName}</td>
                    <td className="px-3 py-2">{book.category}</td>
                    <td className="px-3 py-2">{book.serialNumber}</td>
                    <td className="px-3 py-2">
                      <Badge status={book.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selected &&
          (() => {
            const book = books.find((item) => item.id === selected);
            const tx = getLastTx(selected);

            return (
              <div className="mt-4 bg-indigo-50 rounded p-4 text-sm">
                <strong className="text-indigo-800">Selected Book Details</strong>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2 text-gray-700">
                  <div>
                    <strong>Name:</strong> {book.bookName}
                  </div>
                  <div>
                    <strong>Author:</strong> {book.authorName}
                  </div>
                  <div>
                    <strong>Category:</strong> {book.category}
                  </div>
                  <div>
                    <strong>Serial No:</strong> {book.serialNumber}
                  </div>
                  <div>
                    <strong>Status:</strong> <Badge status={book.status} />
                  </div>
                  {tx && book.status === "Issued" && (
                    <>
                      <div>
                        <strong>Issue Date:</strong> {tx.issueDate}
                      </div>
                      <div>
                        <strong>Due Date:</strong> {tx.returnDate}
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })()}
      </Card>

      <Card title="📋 Transaction History" className="mt-4">
        {transactions.length === 0 ? (
          <div className="text-gray-400 text-sm">No transactions yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2 text-left text-gray-600">Book</th>
                  <th className="px-3 py-2 text-left text-gray-600">Serial</th>
                  <th className="px-3 py-2 text-left text-gray-600">Issue Date</th>
                  <th className="px-3 py-2 text-left text-gray-600">Due Date</th>
                  <th className="px-3 py-2 text-left text-gray-600">Return Date</th>
                  <th className="px-3 py-2 text-left text-gray-600">Fine</th>
                  <th className="px-3 py-2 text-left text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {[...transactions].reverse().map((tx) => (
                  <tr key={tx.id} className="border-t">
                    <td className="px-3 py-2">{tx.bookName}</td>
                    <td className="px-3 py-2">{tx.serialNumber}</td>
                    <td className="px-3 py-2">{tx.issueDate}</td>
                    <td className="px-3 py-2">{tx.returnDate}</td>
                    <td className="px-3 py-2">{tx.actualReturnDate || "—"}</td>
                    <td className="px-3 py-2">{tx.fineAmount > 0 ? `₹${tx.fineAmount}` : "—"}</td>
                    <td className="px-3 py-2">
                      <Badge status={tx.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
