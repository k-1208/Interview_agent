"use client";

interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps {
  label?: string;
  required?: boolean;
  options: RadioOption[];
  name: string;
  value?: string;
  onChange?: (value: string) => void;
}

export default function RadioGroup({
  label,
  required,
  options,
  name,
  value,
  onChange,
}: RadioGroupProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm text-gray-300 mb-2 font-normal">
          {label}
          {required && <span className="text-orange-500 ml-1">*</span>}
        </label>
      )}
      <div className="flex flex-wrap gap-3">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange?.(e.target.value)}
              className="w-3.5 h-3.5 text-orange-500 bg-[#2a3441] border-gray-600 focus:ring-2 focus:ring-orange-500 cursor-pointer"
            />
            <span className="text-sm text-gray-300 font-light group-hover:text-gray-100 transition-colors">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
