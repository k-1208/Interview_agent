"use client";

import { useState, useRef, useEffect } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";

interface DateRangePickerProps {
  startDate?: Date;
  endDate?: Date;
  onChange?: (startDate: Date | null, endDate: Date | null) => void;
}

export default function DateRangePicker({
  startDate,
  endDate,
  onChange,
}: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [tempStartDate, setTempStartDate] = useState<Date | null>(
    startDate || null,
  );
  const [tempEndDate, setTempEndDate] = useState<Date | null>(endDate || null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [daysUpToToday, setDaysUpToToday] = useState("");
  const [daysStartingToday, setDaysStartingToday] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const formatDate = (date: Date | null) => {
    if (!date) return "";
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const handlePreviousMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1),
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1),
    );
  };

  const handleDateClick = (day: number) => {
    const selectedDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day,
    );

    if (!tempStartDate || (tempStartDate && tempEndDate)) {
      setTempStartDate(selectedDate);
      setTempEndDate(null);
    } else if (selectedDate < tempStartDate) {
      setTempStartDate(selectedDate);
    } else {
      setTempEndDate(selectedDate);
    }
  };

  const isDateInRange = (day: number) => {
    if (!tempStartDate) return false;
    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day,
    );
    if (tempEndDate) {
      return date >= tempStartDate && date <= tempEndDate;
    }
    return date.getTime() === tempStartDate.getTime();
  };

  const isToday = (day: number) => {
    const today = new Date();
    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day,
    );
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const handleQuickSelect = (type: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let start: Date | null = null;
    let end: Date | null = null;

    switch (type) {
      case "today":
        start = end = today;
        break;
      case "yesterday":
        start = end = new Date(today.getTime() - 24 * 60 * 60 * 1000);
        break;
      case "thisWeek":
        start = new Date(today);
        start.setDate(today.getDate() - today.getDay());
        end = today;
        break;
      case "lastWeek":
        start = new Date(today);
        start.setDate(today.getDate() - today.getDay() - 7);
        end = new Date(start);
        end.setDate(start.getDate() + 6);
        break;
      case "thisMonth":
        start = new Date(today.getFullYear(), today.getMonth(), 1);
        end = today;
        break;
      case "lastMonth":
        start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        end = new Date(today.getFullYear(), today.getMonth(), 0);
        break;
    }

    setTempStartDate(start);
    setTempEndDate(end);
  };

  const handleDaysUpToToday = () => {
    const days = parseInt(daysUpToToday);
    if (!isNaN(days) && days > 0) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const start = new Date(today);
      start.setDate(today.getDate() - days + 1);
      setTempStartDate(start);
      setTempEndDate(today);
    }
  };

  const handleDaysStartingToday = () => {
    const days = parseInt(daysStartingToday);
    if (!isNaN(days) && days > 0) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const end = new Date(today);
      end.setDate(today.getDate() + days - 1);
      setTempStartDate(today);
      setTempEndDate(end);
    }
  };

  const handleApply = () => {
    if (onChange) {
      onChange(tempStartDate, tempEndDate);
    }
    setIsOpen(false);
  };

  const handleClear = () => {
    setTempStartDate(null);
    setTempEndDate(null);
    setDaysUpToToday("");
    setDaysStartingToday("");
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);
  const monthName = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="relative cursor-pointer" ref={dropdownRef} >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] border border-gray-700 rounded-md text-gray-300 hover:bg-[#1f1f1f] transition-colors"
      >
        <Calendar size={16} />
        <span className="text-sm">Date Range</span>
        <ChevronRight
          size={16}
          className={`transition-transform ${isOpen ? "rotate-90" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-[#1a1a1a] border border-gray-700 rounded-lg shadow-xl z-50 w-[600px]">
          <div className="flex">
            {/* Left Panel - Quick Selects */}
            <div className="w-48 border-r border-gray-700 p-3">
              <button
                onClick={() => handleQuickSelect("today")}
                className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-[#2a2a2a] rounded transition-colors"
              >
                Today
              </button>
              <button
                onClick={() => handleQuickSelect("yesterday")}
                className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-[#2a2a2a] rounded transition-colors"
              >
                Yesterday
              </button>
              <button
                onClick={() => handleQuickSelect("thisWeek")}
                className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-[#2a2a2a] rounded transition-colors"
              >
                This Week
              </button>
              <button
                onClick={() => handleQuickSelect("lastWeek")}
                className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-[#2a2a2a] rounded transition-colors"
              >
                Last Week
              </button>
              <button
                onClick={() => handleQuickSelect("thisMonth")}
                className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-[#2a2a2a] rounded transition-colors"
              >
                This Month
              </button>
              <button
                onClick={() => handleQuickSelect("lastMonth")}
                className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-[#2a2a2a] rounded transition-colors"
              >
                Last Month
              </button>

              <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="flex items-center gap-2 mb-3">
                  <input
                    type="number"
                    value={daysUpToToday}
                    onChange={(e) => setDaysUpToToday(e.target.value)}
                    onBlur={handleDaysUpToToday}
                    placeholder="7"
                    className="w-12 px-2 py-1 bg-[#0f0f0f] border border-gray-700 rounded text-sm text-gray-300 focus:outline-none focus:border-orange-500"
                  />
                  <span className="text-xs text-gray-400">days up to today</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={daysStartingToday}
                    onChange={(e) => setDaysStartingToday(e.target.value)}
                    onBlur={handleDaysStartingToday}
                    placeholder="7"
                    className="w-12 px-2 py-1 bg-[#0f0f0f] border border-gray-700 rounded text-sm text-gray-300 focus:outline-none focus:border-orange-500"
                  />
                  <span className="text-xs text-gray-400">
                    days starting today
                  </span>
                </div>
              </div>
            </div>

            {/* Right Panel - Calendar */}
            <div className="flex-1 p-4">
              {/* Date Display */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex-1 px-3 py-2 bg-[#0f0f0f] border border-gray-700 rounded text-sm text-gray-300">
                  {tempStartDate ? formatDate(tempStartDate) : "Start Date"}
                </div>
                <div className="flex-1 px-3 py-2 bg-[#0f0f0f] border border-gray-700 rounded text-sm text-gray-300">
                  {tempEndDate ? formatDate(tempEndDate) : "End Date"}
                </div>
              </div>

              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={handlePreviousMonth}
                  className="p-1 hover:bg-[#2a2a2a] rounded transition-colors"
                >
                  <ChevronLeft size={20} className="text-gray-400" />
                </button>
                <span className="text-sm font-medium text-gray-300">
                  {monthName}
                </span>
                <button
                  onClick={handleNextMonth}
                  className="p-1 hover:bg-[#2a2a2a] rounded transition-colors"
                >
                  <ChevronRight size={20} className="text-gray-400" />
                </button>
              </div>

              {/* Weekday Headers */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                  (day) => (
                    <div
                      key={day}
                      className="text-center text-xs text-gray-500 font-medium py-1"
                    >
                      {day}
                    </div>
                  ),
                )}
              </div>

              {/* Calendar Days */}
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                  <div key={`empty-${index}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, index) => {
                  const day = index + 1;
                  const inRange = isDateInRange(day);
                  const today = isToday(day);

                  return (
                    <button
                      key={day}
                      onClick={() => handleDateClick(day)}
                      className={`
                        aspect-square flex items-center justify-center text-sm rounded-md transition-colors
                        ${inRange ? "bg-orange-500 text-white" : "text-gray-300 hover:bg-[#2a2a2a]"}
                        ${today && !inRange ? "border border-orange-500" : ""}
                      `}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-700">
                <button
                  onClick={handleClear}
                  className="px-4 py-2 text-sm text-orange-500 hover:bg-[#2a2a2a] rounded transition-colors"
                >
                  Clear
                </button>
                <button
                  onClick={handleApply}
                  className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm rounded-md transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
