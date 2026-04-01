"use client";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  required?: boolean;
  error?: string;
  options?: { value: string; label: string }[];
}

export default function Select({
  label,
  required,
  error,
  options = [],
  className = "",
  children,
  ...props
}: SelectProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm text-gray-300 mb-1.5 font-normal">
          {label}
          {required && <span className="text-orange-500 ml-1">*</span>}
        </label>
      )}
      <select
        className={`w-full bg-[#2a3441] border border-gray-600 rounded-md px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all font-light appearance-none cursor-pointer ${className}`}
        {...props}
      >
        {children ||
          options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
      </select>
      {error && <p className="text-sm text-red-400 mt-1">{error}</p>}
    </div>
  );
}
