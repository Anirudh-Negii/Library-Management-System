export default function Card({ title, children, className = "" }) {
  return (
    <div className={`bg-white rounded-lg shadow p-6 ${className}`}>
      {title && <h2 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">{title}</h2>}
      {children}
    </div>
  );
}
