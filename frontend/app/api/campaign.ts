const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

interface CandidatePayload {
  name: string;
  email?: string;
  phone?: string;
  resumeUrl?: string;
}

interface CreateCampaignPayload {
  recruiterId: string;
  campaignName: string;
  jobTitle: string;
  jobDescription?: string;
  jobType: "fulltime" | "contract";
  location: "onsite" | "remote" | "hybrid";
  country?: string;
  state?: string;
  experienceLevel: "intern" | "junior" | "mid" | "senior";
  salary?: string;
  discloseCompensation?: boolean;
  clientName?: string;
  discloseClient?: boolean;
  clientDescription?: string;
  requiredSkills?: string[];
  desiredSkills?: string[];
  interviewQuestions?: string[];
  candidates?: CandidatePayload[];
  startDate?: Date;
  endDate?: Date;
}

export const createCampaign = async (data: CreateCampaignPayload) => {
  const response = await fetch(`${API_BASE_URL}/api/campaigns`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to create campaign");
  }

  return response.json();
};

export const getAllCampaigns = async (recruiterId?: string) => {
  const url = recruiterId 
    ? `${API_BASE_URL}/api/campaigns?recruiterId=${recruiterId}`
    : `${API_BASE_URL}/api/campaigns`;
    
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to fetch campaigns");
  }

  return response.json();
};
