"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import DateRangePicker from "./DateRangePicker";

interface FilterBarProps {
  onSearch?: (value: string) => void;
  onFilterChange?: (filters: any) => void;
  onReset?: () => void;
  onDateRangeChange?: (startDate: Date | null, endDate: Date | null) => void;
}

export default function FilterBar({
  onSearch,
  onFilterChange,
  onReset,
  onDateRangeChange,
}: FilterBarProps) {
  const [searchValue, setSearchValue] = useState("");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    onSearch?.(e.target.value);
  };

  const handleDateRangeChange = (start: Date | null, end: Date | null) => {
    setStartDate(start);
    setEndDate(end);
    onDateRangeChange?.(start, end);
  };

  return (
    <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4">
      <div className="flex flex-col lg:flex-row gap-3">
        {/* Search */}
        <div className="flex-1 relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            placeholder="Search..."
            value={searchValue}
            onChange={handleSearchChange}
            className="w-full bg-[#2a3441] border border-gray-600 rounded-md pl-10 pr-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 font-light"
          />
        </div>

        {/* Date Range */}
        <DateRangePicker
          startDate={startDate || undefined}
          endDate={endDate || undefined}
          onChange={handleDateRangeChange}
        />

        {/* Select Job Type */}
        <select className="px-4 py-2 bg-[#2a3441] border border-gray-600 rounded-md text-sm text-gray-300 hover:bg-[#323e4f] transition-colors font-light appearance-none cursor-pointer">
          <option>Select Job Type</option>
          <option>Full Time</option>
          <option>Contract</option>
          <option>Part Time</option>
        </select>

        {/* Select Location Type */}
        <select className="px-4 py-2 bg-[#2a3441] border border-gray-600 rounded-md text-sm text-gray-300 hover:bg-[#323e4f] transition-colors font-light appearance-none cursor-pointer">
          <option>Select Location Type</option>
          <option>Onsite</option>
          <option>Remote</option>
          <option>Hybrid</option>
        </select>

        {/* Select Status */}
        <select className="px-4 py-2 bg-[#2a3441] border border-gray-600 rounded-md text-sm text-gray-300 hover:bg-[#323e4f] transition-colors font-light appearance-none cursor-pointer">
          <option>Select Status</option>
          <option>Running</option>
          <option>Completed</option>
          <option>Paused</option>
          <option>Paused (No Credit)</option>
        </select>

        {/* Reset Button */}
        <button
          onClick={onReset}
          className="px-4 py-2 bg-transparent border border-orange-500 text-orange-500 rounded-md text-sm hover:bg-orange-500/10 transition-colors font-normal cursor-pointer"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
