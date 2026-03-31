import ErrorMsg from "./ErrorMsg";

export default function Field({ label, children, error, required, className = "" }) {
  return (
    <div className={`mb-4 ${className}`}>
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
      <ErrorMsg msg={error} />
    </div>
  );
}
