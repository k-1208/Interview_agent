import ScoreOverviewCards from "./ScoreOverviewCards";
import AIInterviewAnalysis from "./AIInterviewAnalysis";
import PerformanceTrend from "./PerformanceTrend";
import OverviewLeftColumn from "./OverviewLeftColumn";
import OverviewRightColumn from "./OverviewRightColumn";
import VerificationPipelineSummary from "./VerificationPipelineSummary";

interface OverviewTabProps {
  candidateData: any;
}

export default function OverviewTab({ candidateData }: OverviewTabProps) {
  return (
    <>
      <ScoreOverviewCards scoreOverview={candidateData.scoreOverview} />
      <AIInterviewAnalysis
        aiInterviewAnalysis={candidateData.aiInterviewAnalysis}
      />
      <PerformanceTrend performanceTrend={candidateData.performanceTrend} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <OverviewLeftColumn candidateData={candidateData} />
        <OverviewRightColumn candidateData={candidateData} />
      </div>

      <VerificationPipelineSummary candidateData={candidateData} />
    </>
  );
}
