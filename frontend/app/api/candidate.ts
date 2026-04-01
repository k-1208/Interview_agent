const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export const getCandidatesByCampaign = async (campaignId: string) => {
  const response = await fetch(
    `${API_BASE_URL}/api/campaigns/${campaignId}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to fetch candidates");
  }

  return response.json();
};

export const getCandidateDetails = async (
  candidateId: string,
  campaignId: string,
) => {
  const response = await fetch(
    `${API_BASE_URL}/api/candidates/${candidateId}/campaign/${campaignId}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to fetch candidate details");
  }

  return response.json();
};