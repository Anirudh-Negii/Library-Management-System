import { useState } from "react";
import { Badge, Btn, Card, Field, Input } from "../../components/ui";
import { getLS } from "../../utils/storage";

export default function BookSearch() {
  const [form, setForm] = useState({ bookName: "", authorName: "", category: "" });
  const [results, setResults] = useState(null);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = () => {
    setError("");
    setSelected(null);

    const { bookName, authorName, category } = form;
    if (!bookName.trim() && !authorName.trim() && !category.trim()) {
      setError("Please fill at least one search field.");
      return;
    }

    const books = getLS("lms_books", []);
    const filtered = books.filter((book) => {
      const matchName = !bookName.trim() || book.bookName.toLowerCase().includes(bookName.trim().toLowerCase());
      const matchAuthor =
        !authorName.trim() || book.authorName.toLowerCase().includes(authorName.trim().toLowerCase());
      const matchCategory = !category.trim() || book.category.toLowerCase().includes(category.trim().toLowerCase());
      return matchName && matchAuthor && matchCategory;
    });

    setResults(filtered);
  };

  return (
    <Card title="🔍 Book Availability Search">
      {error && <div className="bg-red-50 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6">
        <Field label="Book Name">
          <Input
            value={form.bookName}
            onChange={(e) => setForm((prev) => ({ ...prev, bookName: e.target.value }))}
            placeholder="Search by book name"
          />
        </Field>

        <Field label="Author Name">
          <Input
            value={form.authorName}
            onChange={(e) => setForm((prev) => ({ ...prev, authorName: e.target.value }))}
            placeholder="Search by author"
          />
        </Field>

        <Field label="Category">
          <Input
            value={form.category}
            onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
            placeholder="Search by category"
          />
        </Field>
      </div>

      <Btn onClick={handleSearch}>Search</Btn>

      {results !== null && (
        <div className="mt-5">
          <p className="text-sm text-gray-500 mb-2">{results.length} result(s) found</p>
          {results.length === 0 ? (
            <div className="bg-gray-50 text-gray-500 p-3 rounded text-sm">No books found matching your criteria.</div>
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
                  {results.map((book) => (
                    <tr
                      key={book.id}
                      className="border-t hover:bg-indigo-50 cursor-pointer"
                      onClick={() => setSelected(book.id)}
                    >
                      <td className="px-3 py-2">
                        <input
                          type="radio"
                          name="bookSelect"
                          checked={selected === book.id}
                          onChange={() => setSelected(book.id)}
                        />
                      </td>
                      <td className="px-3 py-2">{book.bookName}</td>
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
        </div>
      )}
    </Card>
  );
}
