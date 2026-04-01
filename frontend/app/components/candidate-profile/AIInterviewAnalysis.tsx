import { Zap, MessageSquare, Target, Clock, TrendingUp } from "lucide-react";

interface AIInterviewAnalysisProps {
  aiInterviewAnalysis: {
    duration: string;
    questionsAnswered: string;
    metrics: Array<{
      icon: string;
      label: string;
      value: string;
      status: string;
      color: string;
    }>;
  };
}

export default function AIInterviewAnalysis({
  aiInterviewAnalysis,
}: AIInterviewAnalysisProps) {
  const getIcon = (iconName: string, color: string) => {
    const iconProps = { size: 14, className: `text-${color}-400` };
    switch (iconName) {
      case "MessageSquare":
        return <MessageSquare {...iconProps} />;
      case "Target":
        return <Target {...iconProps} />;
      case "Clock":
        return <Clock {...iconProps} />;
      case "TrendingUp":
        return <TrendingUp {...iconProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-lg p-4 sm:p-5 mb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <h3 className="text-sm font-normal text-gray-100 flex items-center gap-2">
          <Zap size={16} className="text-purple-400" />
          AI Interview Analysis
        </h3>
        <span className="text-xs text-purple-400 font-normal px-3 py-1 bg-purple-500/10 rounded-full border border-purple-500/20">
          {aiInterviewAnalysis.duration} •{" "}
          {aiInterviewAnalysis.questionsAnswered}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {aiInterviewAnalysis.metrics.map((metric, index) => (
          <div
            key={index}
            className="bg-[#1a1a1a] rounded-lg p-3 sm:p-4 border border-gray-700"
          >
            <div className="flex items-center gap-2 mb-2">
              {getIcon(metric.icon, metric.color)}
              <span className="text-xs text-gray-400">{metric.label}</span>
            </div>
            <div className="text-xl sm:text-2xl font-light text-gray-100 mb-1">
              {metric.value}
            </div>
            <div className={`text-xs text-${metric.color}-400`}>
              {metric.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
