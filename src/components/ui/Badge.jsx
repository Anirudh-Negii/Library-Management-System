export default function Badge({ status }) {
  const colors = {
    Available: "bg-green-100 text-green-700",
    Issued: "bg-red-100 text-red-700",
    Active: "bg-blue-100 text-blue-700",
    Cancelled: "bg-gray-100 text-gray-500",
    Returned: "bg-purple-100 text-purple-700",
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${colors[status] || "bg-gray-100 text-gray-600"}`}>
      {status}
    </span>
  );
}
