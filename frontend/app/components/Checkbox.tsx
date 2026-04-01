"use client";

interface CheckboxProps {
  label: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  description?: string;
}

export default function Checkbox({
  label,
  checked,
  onChange,
  description,
}: CheckboxProps) {
  return (
    <label className="flex items-start gap-2.5 cursor-pointer group">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="w-3.5 h-3.5 mt-0.5 text-orange-500 bg-[#2a3441] border-gray-600 rounded focus:ring-2 focus:ring-orange-500 cursor-pointer"
      />
      <div className="flex-1">
        <span className="text-sm text-gray-300 font-normal group-hover:text-gray-100 transition-colors">
          {label}
        </span>
        {description && (
          <p className="text-sm text-gray-500 mt-0.5 font-light leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </label>
  );
}
