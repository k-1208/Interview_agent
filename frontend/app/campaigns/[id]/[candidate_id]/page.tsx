"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import candidateProfileData from "@/data/candidateProfileData.json";
import { getCandidateDetails } from "@/app/api/candidate";
import CandidateHeader from "@/app/components/candidate-profile/CandidateHeader";
import TabNavigation from "@/app/components/candidate-profile/TabNavigation";
import OverviewTab from "@/app/components/candidate-profile/OverviewTab";
import ResumeTab from "@/app/components/candidate-profile/ResumeTab";

type CandidateData = typeof candidateProfileData;

type CandidateInterview = {
  campaignId?: string;
  startedAt?: string | null;
};

type ApiCandidateData = {
  name?: string;
  status?: string;
  email?: string;
  phone?: string;
  createdAt?: string;
  resumeUploaded?: boolean;
  resumeUrl?: string | null;
  campaign?: {
    campaignName?: string;
    jobTitle?: string;
  };
  resume?: {
    experience?: Array<{
      role?: string;
      company?: string;
      startDate?: string;
      endDate?: string | null;
      description?: string;
    }>;
    education?: Array<{
      degree?: string;
      fieldOfStudy?: string | null;
      institution?: string;
      endDate?: string | null;
    }>;
    skills?: string[];
    projects?: Array<{
      name?: string;
      technologies?: string[];
      description?: string;
    }>;
  } | null;
  interviews?: CandidateInterview[];
};

export default function CandidateProfile() {
  const params = useParams();
  const campaignId = params?.id as string;
  const [activeTab, setActiveTab] = useState("overview");
  const [candidateData, setCandidateData] = useState<CandidateData | null>(null);
  const [apiCandidateData, setApiCandidateData] =
    useState<ApiCandidateData | null>(null);

  const fetchCandidateData = useCallback(
    async (candidateId: string): Promise<CandidateData> => {
      if (!candidateId || !campaignId) {
        return Promise.resolve(candidateProfileData);
      }

      // Call API and log for verification, but keep UI bound to dummy data for now.
      try {
        const apiResponse = await getCandidateDetails(candidateId, campaignId);
        const normalizedApiData = apiResponse?.data
        console.log("Candidate details API response:", apiResponse);
        console.log("Normalized candidate payload:", normalizedApiData);
        setApiCandidateData(normalizedApiData as ApiCandidateData);
      } catch (err) {
        console.log("Candidate details API error:", err);
        setApiCandidateData(null);
      }

      return Promise.resolve(candidateProfileData);
    },
    [campaignId],
  );

  useEffect(() => {
    const candidateId = params?.candidate_id as string;

    const loadCandidateData = async () => {
      const data = await fetchCandidateData(candidateId);
      setCandidateData(data);
    };

    loadCandidateData();
  }, [params?.candidate_id, fetchCandidateData]);



  if (!candidateData) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
        <p className="text-gray-400">Loading candidate profile...</p>
      </div>
    );
  }

  const hasResume = Boolean(
    apiCandidateData?.resumeUploaded || apiCandidateData?.resumeUrl,
  );

  const campaignInterviews = Array.isArray(apiCandidateData?.interviews)
    ? apiCandidateData.interviews.filter(
        (interview: CandidateInterview) => interview?.campaignId === campaignId,
      )
    : [];

  const interviewTaken = campaignInterviews.some(
    (interview: CandidateInterview) => Boolean(interview?.startedAt),
  );

  const shouldHideOverview = Boolean(
    apiCandidateData && (!hasResume || !interviewTaken),
  );

  const shouldHideResume = Boolean(apiCandidateData && !hasResume);

  const renderBlockedNotice = (title: string) => (
    <div className="rounded-2xl border border-orange-500/30 bg-gradient-to-br from-[#24160d] via-[#1f1a16] to-[#111111] p-6 sm:p-8">
      <h3 className="text-xl sm:text-2xl font-medium text-orange-300 mb-3">
        {title}
      </h3>
      <p className="text-sm sm:text-base text-gray-300 mb-5">
        We will unlock AI insights after required candidate milestones are
        completed.
      </p>
      <div className="space-y-3">
        {!hasResume && (
          <div className="rounded-lg border border-yellow-500/40 bg-yellow-500/10 px-4 py-3 text-yellow-300 text-sm sm:text-base">
            Resume is not uploaded or parsed.
          </div>
        )}
        {!interviewTaken && (
          <div className="rounded-lg border border-orange-500/40 bg-orange-500/10 px-4 py-3 text-orange-300 text-sm sm:text-base">
            Interview is not taken yet.
          </div>
        )}
      </div>
    </div>
  );

  const renderResumeBlockedNotice = (title: string) => (
    <div className="rounded-2xl border border-orange-500/30 bg-gradient-to-br from-[#24160d] via-[#1f1a16] to-[#111111] p-6 sm:p-8">
      <h3 className="text-xl sm:text-2xl font-medium text-orange-300 mb-3">
        {title}
      </h3>
      <p className="text-sm sm:text-base text-gray-300 mb-5">
        Resume tab will be available once the candidate resume is uploaded and
        parsed.
      </p>
      {!hasResume && (
        <div className="rounded-lg border border-yellow-500/40 bg-yellow-500/10 px-4 py-3 text-yellow-300 text-sm sm:text-base">
          Resume is not uploaded or parsed.
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6">
        <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg overflow-hidden">
          <CandidateHeader candidateData={apiCandidateData || candidateData} />
          <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

          <div className="p-4 sm:p-6">
            {activeTab === "overview" &&
              (shouldHideOverview ? (
                renderBlockedNotice("Overview Not Available Yet")
              ) : (
                <OverviewTab candidateData={candidateData} />
              ))}
            {activeTab === "resume" &&
              (shouldHideResume
                ? renderResumeBlockedNotice("Resume Not Available Yet")
                : <ResumeTab candidateData={apiCandidateData || candidateData} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
