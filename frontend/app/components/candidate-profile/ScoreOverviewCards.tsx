interface ScoreOverviewCardsProps {
  scoreOverview: Array<{
    id: string;
    title: string;
    subtitle: string;
    score: number;
    percentage: number;
    grade: string;
  }>;
}

export default function ScoreOverviewCards({
  scoreOverview,
}: ScoreOverviewCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      {scoreOverview.map((item, index) => (
        <div
          key={item.id}
          className={`bg-[#0f0f0f] border border-gray-700 rounded-lg p-4 sm:p-5 hover:bg-[#1f1f1f] transition-colors ${
            index === 2 ? "sm:col-span-2 lg:col-span-1" : ""
          }`}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 min-w-0">
              <div className="text-sm font-normal text-gray-300 mb-1">
                {item.title}
              </div>
              <div className="text-xs text-gray-500 break-words">
                {item.subtitle}
              </div>
            </div>
            <div className="relative inline-block flex-shrink-0 ml-2">
              <svg className="transform -rotate-90 w-14 h-14 sm:w-16 sm:h-16">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="#374151"
                  strokeWidth="5"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="#22c55e"
                  strokeWidth="5"
                  strokeDasharray="175.93"
                  strokeDashoffset={175.93 * (1 - item.percentage)}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-lg sm:text-xl font-light text-gray-100">
                  {item.score}
                </div>
              </div>
            </div>
          </div>
          <div className="text-xs text-green-400 font-normal">{item.grade}</div>
        </div>
      ))}
    </div>
  );
}
