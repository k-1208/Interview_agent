import {
  Mail,
  Phone,
  MapPin,
  DollarSign,
  Calendar,
  Star,
} from "lucide-react";

interface CandidateHeaderProps {
  candidateData: {
    basicInfo?: {
      name?: string;
      status?: string;
      title?: string;
      email?: string;
      phone?: string;
      location?: string;
      experience?: string;
    };
    appliedFor?: {
      position?: string;
      department?: string;
      location?: string;
      salaryRange?: string;
      appliedDate?: string;
    };
    overallScore?: {
      score?: number | string;
      grade?: string;
      percentage?: number;
      stars?: number;
    };
    name?: string;
    status?: string;
    email?: string;
    phone?: string;
    createdAt?: string;
    campaign?: {
      campaignName?: string;
      jobTitle?: string;
      clientName?: string;
      location?: string;
      city?: string | null;
      state?: string | null;
      country?: string | null;
      salary?: string | null;
      discloseCompensation?: boolean;
      jobType?: string;
    };
  };
}

export default function CandidateHeader({
  candidateData,
}: CandidateHeaderProps) {
  const campaignGeoParts = [
    candidateData.campaign?.city,
    candidateData.campaign?.state,
    candidateData.campaign?.country,
  ].filter(Boolean);

  const campaignLocationLabel = [
    candidateData.campaign?.location,
    campaignGeoParts.length > 0 ? campaignGeoParts.join(", ") : null,
  ]
    .filter(Boolean)
    .join(" - ");

  const basicInfo = candidateData.basicInfo ?? {
    name: candidateData.name || "Unknown Candidate",
    status: candidateData.status || "Applied",
    title: candidateData.campaign?.jobTitle || "Candidate",
    email: candidateData.email || "N/A",
    phone: candidateData.phone || "N/A",
    location: campaignGeoParts.join(", ") || "N/A",
    experience: "N/A",
  };

  const appliedFor = candidateData.appliedFor ?? {
    position: candidateData.campaign?.jobTitle
      ? candidateData.campaign?.jobType
        ? `${candidateData.campaign.jobTitle} (${candidateData.campaign.jobType})`
        : candidateData.campaign.jobTitle
      : "N/A",
    department:
      [candidateData.campaign?.campaignName, candidateData.campaign?.clientName]
        .filter(Boolean)
        .join(" | ") || "N/A",
    location: campaignLocationLabel || "N/A",
    salaryRange:
      candidateData.campaign?.discloseCompensation === false
        ? "Compensation not disclosed"
        : candidateData.campaign?.salary || "N/A",
    appliedDate: candidateData.createdAt
      ? new Date(candidateData.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        })
      : "N/A",
  };

  const overallScore = candidateData.overallScore ?? {
    score: "--",
    grade: "N/A",
    percentage: 0,
    stars: 0,
  };

  return (
    <div className="border-b border-gray-700 p-4 sm:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
        {/* Left Column - Basic Info */}
        <div className="lg:col-span-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
            <h2 className="text-xl sm:text-2xl font-light text-gray-100">
              {basicInfo.name}
            </h2>
            <span className="px-3 py-1 bg-green-500/10 text-green-400 text-xs font-normal rounded-full border border-green-500/20 w-fit">
              {basicInfo.status}
            </span>
          </div>
          <p className="text-gray-400 text-sm sm:text-base mb-3">
            {basicInfo.title}
          </p>
          <div className="flex flex-col gap-2 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <Mail size={14} className="text-gray-400 flex-shrink-0" />
              <span className="break-all">{basicInfo.email}</span>
            </span>
            <span className="flex items-center gap-2">
              <Phone size={14} className="text-gray-400 flex-shrink-0" />
              {basicInfo.phone}
            </span>
          </div>
        </div>

        {/* Middle Column - Applied For */}
        <div className="lg:col-span-2">
          <div className="text-sm text-gray-500 mb-1">APPLIED FOR</div>
          <div className="font-normal text-gray-100 text-lg sm:text-xl">
            {appliedFor.position}
          </div>
          <div className="text-sm text-gray-400 mb-3">
            {appliedFor.department}
          </div>
          <div className="flex flex-col gap-2 mt-3">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <MapPin size={14} className="text-gray-500 flex-shrink-0" />
              <span className="break-words">{appliedFor.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <DollarSign size={14} className="text-gray-500 flex-shrink-0" />
              {appliedFor.salaryRange}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Calendar size={14} className="text-gray-500 flex-shrink-0" />
              Applied: {appliedFor.appliedDate}
            </div>
          </div>
        </div>

        {/* Right Column - Overall Score */}
        <div className="lg:col-span-1 flex flex-col items-center justify-center">
          <div className="relative inline-block">
            <svg className="transform -rotate-90 w-24 h-24 sm:w-28 sm:h-28">
              <circle
                cx="56"
                cy="56"
                r="48"
                fill="none"
                stroke="#374151"
                strokeWidth="8"
              />
              <circle
                cx="56"
                cy="56"
                r="48"
                fill="none"
                stroke="#22c55e"
                strokeWidth="8"
                strokeDasharray="301.59"
                strokeDashoffset={301.59 * (1 - (overallScore.percentage || 0))}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-light text-gray-100">
                  {overallScore.score}
                </div>
                <div className="text-xs text-gray-400">
                  {overallScore.grade}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-2 text-xs text-gray-500">Overall Score</div>
          <div className="flex items-center justify-center gap-1 mt-1">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                size={16}
                className={
                  index < Math.floor(overallScore.stars || 0)
                    ? "text-orange-400 fill-orange-400"
                    : "text-gray-600 fill-gray-600"
                }
              />
            ))}
            <span className="text-xs text-gray-400 ml-1">
              {overallScore.stars}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
