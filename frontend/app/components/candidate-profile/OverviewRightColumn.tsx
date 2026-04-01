import { Users, Star, Clock, DollarSign, BarChart3 } from "lucide-react";

interface OverviewRightColumnProps {
  candidateData: any;
}

export default function OverviewRightColumn({
  candidateData,
}: OverviewRightColumnProps) {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Cultural Fit Indicators */}
      <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-lg p-4 sm:p-5">
        <h3 className="text-sm font-normal text-gray-100 mb-4 flex items-center gap-2">
          <Users size={16} className="text-indigo-400" />
          Cultural Fit Indicators
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-[#1a1a1a] rounded-lg p-3 border border-gray-700">
            <div className="text-xs text-gray-400 mb-2">Work Style</div>
            <div className="flex flex-wrap gap-1">
              {candidateData.culturalFit.workStyle.map(
                (style: string, idx: number) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-1 bg-indigo-500/10 text-indigo-400 rounded border border-indigo-500/20"
                  >
                    {style}
                  </span>
                ),
              )}
            </div>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-3 border border-gray-700">
            <div className="text-xs text-gray-400 mb-2">Values Match</div>
            <div className="text-lg sm:text-xl font-light text-indigo-400">
              {candidateData.culturalFit.valuesMatch.percentage}%
            </div>
            <div className="text-xs text-gray-500">
              {candidateData.culturalFit.valuesMatch.status}
            </div>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-3 border border-gray-700">
            <div className="text-xs text-gray-400 mb-2">Learning Attitude</div>
            <div className="flex items-center gap-1">
              {[...Array(candidateData.culturalFit.learningAttitude)].map(
                (_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className="text-indigo-400 fill-indigo-400"
                  />
                ),
              )}
            </div>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-3 border border-gray-700">
            <div className="text-xs text-gray-400 mb-2">Team Player</div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  className={
                    i < candidateData.culturalFit.teamPlayer
                      ? "text-indigo-400 fill-indigo-400"
                      : "text-gray-600"
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Technical Skills */}
      <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 sm:p-5">
        <h3 className="text-sm font-normal text-gray-100 mb-4 flex items-center gap-2">
          <svg
            className="w-4 h-4 text-purple-400 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
          Technical Skills
        </h3>
        <div className="space-y-3">
          {candidateData.technicalSkills.map((item: any) => (
            <div key={item.skill}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-normal text-gray-300">
                  {item.skill}
                </span>
                <span className="text-xs text-gray-500">{item.level}%</span>
              </div>
              <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${item.color} rounded-full transition-all duration-500`}
                  style={{ width: `${item.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Soft Skills */}
      <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 sm:p-5">
        <h3 className="text-sm font-normal text-gray-100 mb-4">Soft Skills</h3>
        <div className="flex flex-wrap gap-2">
          {candidateData.softSkills.map((item: any) => (
            <div
              key={item.skill}
              className="px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full flex items-center gap-2"
            >
              <span className="text-xs font-normal text-green-400">
                {item.skill}
              </span>
              <span className="text-xs text-green-300/70">{item.level}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Availability & Timeline */}
      <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 sm:p-5">
        <h3 className="text-sm font-normal text-gray-100 mb-4 flex items-center gap-2">
          <Clock size={16} className="text-emerald-400" />
          Availability & Timeline
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-[#0f0f0f] rounded-lg border border-gray-700">
            <span className="text-xs text-gray-400">Notice Period</span>
            <span className="text-xs text-emerald-400 font-normal">
              {candidateData.availability.noticePeriod}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-[#0f0f0f] rounded-lg border border-gray-700">
            <span className="text-xs text-gray-400">Earliest Start</span>
            <span className="text-xs text-emerald-400 font-normal">
              {candidateData.availability.earliestStart}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-[#0f0f0f] rounded-lg border border-gray-700">
            <span className="text-xs text-gray-400">
              Interview Availability
            </span>
            <span className="text-xs text-emerald-400 font-normal">
              {candidateData.availability.interviewAvailability}
            </span>
          </div>
          {candidateData.availability.alignsWithTimeline && (
            <div className="flex items-center gap-2 p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
              <svg
                className="w-4 h-4 text-emerald-400 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-xs text-emerald-400">
                Aligns with hiring timeline
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Salary Expectations */}
      <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 sm:p-5">
        <h3 className="text-sm font-normal text-gray-100 mb-4 flex items-center gap-2">
          <DollarSign size={16} className="text-yellow-400" />
          Salary Expectations
        </h3>
        <div className="space-y-3">
          <div className="p-3 bg-[#0f0f0f] rounded-lg border border-gray-700">
            <div className="text-xs text-gray-400 mb-2">Expected Range</div>
            <div className="text-base sm:text-lg font-light text-gray-100">
              {candidateData.salaryExpectations.expectedRange}
            </div>
          </div>
          <div className="p-3 bg-[#0f0f0f] rounded-lg border border-gray-700">
            <div className="text-xs text-gray-400 mb-2">Position Budget</div>
            <div className="text-base sm:text-lg font-light text-gray-100">
              {candidateData.salaryExpectations.positionBudget}
            </div>
          </div>
          {candidateData.salaryExpectations.withinBudget && (
            <div className="flex items-center gap-2 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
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
              <div className="flex-1">
                <span className="text-xs text-green-400 block break-words">
                  Within budget - Room for negotiation
                </span>
              </div>
            </div>
          )}
          <div className="text-xs text-gray-500 mt-2">
            <span className="block break-words">
              Additional preferences:{" "}
              {candidateData.salaryExpectations.additionalPreferences}
            </span>
          </div>
        </div>
      </div>

      {/* Notable Quotes */}
      <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-4 sm:p-5">
        <h3 className="text-sm font-normal text-gray-100 mb-4 flex items-center gap-2">
          <svg
            className="w-4 h-4 text-amber-400 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 13V5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2zM5 7a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1zm1 3a1 1 0 100 2h3a1 1 0 100-2H6z"
              clipRule="evenodd"
            />
          </svg>
          Notable Quotes
        </h3>
        <div className="space-y-4">
          {candidateData.notableQuotes.map((quote: any, index: number) => (
            <div
              key={index}
              className="relative pl-4 border-l-2 border-amber-500"
            >
              <p className="text-xs italic text-gray-400 break-words">
                "{quote.quote}"
              </p>
              <p className="text-xs text-gray-500 mt-1">- {quote.context}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths & Growth Areas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
          <h4 className="text-xs font-normal text-green-400 mb-3 flex items-center gap-2">
            <svg
              className="w-4 h-4 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            Strengths
          </h4>
          <ul className="space-y-2 text-xs text-gray-400">
            {candidateData.strengths.map((strength: string, index: number) => (
              <li key={index} className="break-words">
                • {strength}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4">
          <h4 className="text-xs font-normal text-orange-400 mb-3 flex items-center gap-2">
            <svg
              className="w-4 h-4 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z"
                clipRule="evenodd"
              />
            </svg>
            Growth Areas
          </h4>
          <ul className="space-y-2 text-xs text-gray-400">
            {candidateData.growthAreas.map((area: string, index: number) => (
              <li key={index} className="break-words">
                • {area}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
