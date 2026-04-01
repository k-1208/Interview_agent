import { Briefcase, Video, ThumbsUp } from "lucide-react";

interface OverviewLeftColumnProps {
  candidateData: any;
}

export default function OverviewLeftColumn({
  candidateData,
}: OverviewLeftColumnProps) {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Screening Questions */}
      <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 sm:p-5">
        <h3 className="text-sm font-normal text-gray-100 mb-4">
          Screening Questions
        </h3>
        <div className="space-y-4">
          {candidateData.screeningQuestions.map((q: any, index: number) => (
            <div key={index}>
              <div className="text-xs text-gray-500 mb-1 break-words">
                {q.question}
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {q.highlighted ? (
                  <span className="px-3 py-1 bg-orange-500/10 text-orange-400 text-xs font-normal rounded-full border border-orange-500/20">
                    {q.answer}
                  </span>
                ) : (
                  <span className="text-sm text-gray-300">{q.answer}</span>
                )}
                {q.verified && (
                  <svg
                    className="w-4 h-4 text-green-400 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Findings */}
      <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 sm:p-5">
        <h3 className="text-sm font-normal text-gray-100 mb-4">Key Findings</h3>
        <div className="space-y-3">
          {candidateData.keyFindings.map((item: any, idx: number) => (
            <div key={idx} className="flex items-start gap-3">
              <span className={`text-lg flex-shrink-0 ${item.color}`}>
                {item.icon}
              </span>
              <span className="text-sm text-gray-400 break-words">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Video Interview Highlights */}
      <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 sm:p-5">
        <h3 className="text-sm font-normal text-gray-100 mb-4 flex items-center gap-2">
          <Video size={16} className="text-red-400" />
          Interview Highlights
        </h3>
        <div className="space-y-3">
          {candidateData.interviewHighlights.map(
            (highlight: any, index: number) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 bg-[#0f0f0f] rounded-lg border border-gray-700 hover:border-gray-600 transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 bg-red-500/20 rounded flex items-center justify-center flex-shrink-0">
                  <Video size={14} className="text-red-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-300 mb-1 break-words">
                    {highlight.title}
                  </div>
                  <div className="text-xs text-gray-500">
                    {highlight.timestamp} • {highlight.duration}
                  </div>
                </div>
                {highlight.positive && (
                  <ThumbsUp
                    size={14}
                    className="text-green-400 flex-shrink-0"
                  />
                )}
              </div>
            ),
          )}
        </div>
      </div>

      {/* Experience */}
      <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 sm:p-5">
        <h3 className="text-sm font-normal text-gray-100 mb-4 flex items-center gap-2">
          <Briefcase size={16} className="text-orange-400" />
          Experience
        </h3>
        <div className="space-y-4">
          {candidateData.experience.map((exp: any, index: number) => (
            <div
              key={index}
              className={`border-l-2 ${exp.highlighted ? "border-orange-500" : "border-gray-600"} pl-4`}
            >
              <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
                <h4 className="text-sm font-normal text-gray-100">
                  {exp.title}
                </h4>
                {exp.verified && (
                  <svg
                    className="w-4 h-4 text-green-400 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
              <div className="text-xs text-gray-400 mb-1">
                {exp.company} • {exp.period}
              </div>
              {exp.achievements.length > 0 && (
                <ul className="text-xs text-gray-500 space-y-1 mt-2">
                  {exp.achievements.map((achievement: string, idx: number) => (
                    <li key={idx}>• {achievement}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 sm:p-5">
        <h3 className="text-sm font-normal text-gray-100 mb-4 flex items-center gap-2">
          <svg
            className="w-4 h-4 text-blue-400 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
          </svg>
          Education
        </h3>
        <div className="space-y-3">
          {candidateData.education.map((edu: any, index: number) => (
            <div
              key={index}
              className="flex items-center justify-between flex-wrap gap-2"
            >
              <div className="flex-1 min-w-0">
                <div className="text-sm font-normal text-gray-100">
                  {edu.degree}
                </div>
                <div className="text-xs text-gray-400">
                  {edu.institution}, {edu.year}
                </div>
              </div>
              {edu.verified && (
                <svg
                  className="w-4 h-4 text-green-400 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Comparison with Pool */}
      <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-lg p-4 sm:p-5">
        <h3 className="text-sm font-normal text-gray-100 mb-4 flex items-center gap-2">
          <svg
            className="w-4 h-4 text-blue-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11 4a1 1 0 10-2 0v4a1 1 0 102 0V7zm-3 1a1 1 0 10-2 0v3a1 1 0 102 0V8zM8 9a1 1 0 00-2 0v2a1 1 0 102 0V9z"
              clipRule="evenodd"
            />
          </svg>
          Candidate Pool Comparison
        </h3>
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400">Overall Ranking</span>
              <span className="text-xs text-blue-400 font-normal">
                {candidateData.poolComparison.ranking}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>
                Rank #{candidateData.poolComparison.rank} of{" "}
                {candidateData.poolComparison.totalCandidates} candidates
              </span>
            </div>
          </div>
          <div className="pt-3 border-t border-gray-700">
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-2 bg-[#0f0f0f] rounded border border-gray-700">
                <div className="text-xs text-gray-400 mb-1">Technical</div>
                <div className="text-sm text-blue-400">
                  {candidateData.poolComparison.technicalPercentile}
                </div>
              </div>
              <div className="text-center p-2 bg-[#0f0f0f] rounded border border-gray-700">
                <div className="text-xs text-gray-400 mb-1">Experience</div>
                <div className="text-sm text-blue-400">
                  {candidateData.poolComparison.experiencePercentile}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
