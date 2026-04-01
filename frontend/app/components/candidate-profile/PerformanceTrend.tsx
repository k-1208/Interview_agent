interface PerformanceTrendProps {
  performanceTrend: {
    percentage: number;
    comparison: string;
  };
}

export default function PerformanceTrend({
  performanceTrend,
}: PerformanceTrendProps) {
  return (
    <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 sm:p-5 mb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
        <h3 className="text-sm font-normal text-gray-100">Performance Trend</h3>
        <span className="text-xs text-green-400 font-normal">
          {performanceTrend.comparison}
        </span>
      </div>
      <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
        <div className="absolute inset-0 flex items-center">
          <div
            className="h-full bg-gradient-to-r from-orange-500 via-green-500 to-green-400"
            style={{ width: `${performanceTrend.percentage}%` }}
          ></div>
        </div>
      </div>
      <div className="flex justify-between mt-2 text-xs text-gray-500">
        <span>Below Average</span>
        <span className="hidden sm:inline">Average</span>
        <span>Exceptional</span>
      </div>
    </div>
  );
}
