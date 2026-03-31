export default function Btn({ variant = "primary", className = "", ...props }) {
  const styles = {
    primary: "bg-indigo-600 hover:bg-indigo-700 text-white",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
    danger: "bg-red-600 hover:bg-red-700 text-white",
    success: "bg-green-600 hover:bg-green-700 text-white",
  };

  return (
    <button
      className={`px-4 py-2 rounded text-sm font-semibold transition ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
