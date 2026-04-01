import React from "react";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  percentage?: string;
  iconBgColor: string;
}

const StatCard: React.FC<StatCardProps> = ({
  icon,
  label,
  value,
  percentage,
  iconBgColor,
}) => {
  return (
    <div className="bg-[#1a1d2e] rounded-lg p-4 border border-gray-800">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-400 text-sm mb-2">{label}</p>
          <div className="flex items-end gap-2">
            <p className="text-2xl font-bold text-white">{value}</p>
            {percentage && (
              <p className="text-gray-500 text-sm mb-1">{percentage}</p>
            )}
          </div>
        </div>
        <div
          className={`${iconBgColor} p-2 rounded-lg flex items-center justify-center`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
