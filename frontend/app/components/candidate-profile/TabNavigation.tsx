interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function TabNavigation({
  activeTab,
  onTabChange,
}: TabNavigationProps) {
  return (
    <div className="border-b border-gray-700 px-4 sm:px-6 overflow-x-auto">
      <div className="flex gap-4 sm:gap-8 min-w-max sm:min-w-0">
        {["overview", "resume"].map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`py-3 text-sm font-normal capitalize transition-colors relative whitespace-nowrap ${
              activeTab === tab
                ? "text-orange-500"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
