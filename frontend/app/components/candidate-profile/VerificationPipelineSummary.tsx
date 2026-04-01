interface VerificationPipelineSummaryProps {
  candidateData: any;
}

export default function VerificationPipelineSummary({
  candidateData,
}: VerificationPipelineSummaryProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-6">
      {/* Verification */}
      <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 sm:p-5">
        <h3 className="text-sm font-normal text-gray-100 mb-4 flex items-center gap-2">
          <svg
            className="w-4 h-4 text-green-400 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          Verification
        </h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-400">Verified</span>
            <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded font-normal border border-green-500/30">
              {candidateData.verification.verifiedCount}
            </span>
          </div>
          {candidateData.verification.hasMinorFlag && (
            <div className="text-xs text-gray-500">
              <div className="flex items-center gap-2 py-1">
                <svg
                  className="w-3 h-3 text-green-400 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="break-words">Minor Flag</span>
              </div>
              <div className="text-xs text-amber-400 pl-5 break-words">
                {candidateData.verification.flagDescription}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pipeline */}
      <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 sm:p-5">
        <h3 className="text-sm font-normal text-gray-100 mb-4 flex items-center gap-2">
          <svg
            className="w-4 h-4 text-blue-400 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          Pipeline
        </h3>
        <div className="space-y-2">
          {candidateData.pipeline.steps.map((step: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-xs">
              {step.completed ? (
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
              ) : (
                <div className="w-4 h-4 border-2 border-gray-600 rounded-full flex-shrink-0"></div>
              )}
              <span
                className={
                  step.completed ? "text-gray-400" : "text-gray-500 break-words"
                }
              >
                {step.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-4 sm:p-5 sm:col-span-2 lg:col-span-1">
        <h3 className="text-sm font-normal text-gray-100 mb-4">Summary</h3>
        <p className="text-xs text-gray-400 leading-relaxed break-words">
          {candidateData.summary}
        </p>
      </div>
    </div>
  );
}
