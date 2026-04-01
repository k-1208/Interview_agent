import { useState } from "react";
import { createCampaign, getAllCampaigns } from "../api/campaign";

interface Candidate {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

interface FormData {
  jobType: "fulltime" | "contract";
  locationType: "onsite" | "remote" | "hybrid";
  campaignName: string;
  jobTitle: string;
  seniorityLevel: string;
  jobDescription: string;
  country: string;
  state: string;
  salary: string;
  discloseCompensation: boolean;
  clientName: string;
  discloseClient: boolean;
  clientDescription: string;
  requiredSkills: string[];
  desiredSkills: string[];
}

export const useCampaign = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const mapSeniorityLevel = (level: string): "intern" | "junior" | "mid" | "senior" => {
    const mapping: Record<string, "intern" | "junior" | "mid" | "senior"> = {
      "entry": "junior",
      "junior": "junior",
      "mid": "mid",
      "senior": "senior",
      "lead": "senior",
      "executive": "senior",
    };
    return mapping[level] || "mid";
  };

  const createNewCampaign = async (
    formData: FormData,
    candidates: Candidate[],
    interviewQuestions: string[],
    recruiterId: string
  ) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Map candidates: combine firstName + lastName to name
      const mappedCandidates = candidates.map((c) => ({
        name: `${c.firstName} ${c.lastName}`.trim(),
        email: c.email || undefined,
        phone: c.phone || undefined,
      }));

      const payload = {
        recruiterId,
        campaignName: formData.campaignName,
        jobTitle: formData.jobTitle,
        jobDescription: formData.jobDescription || undefined,
        jobType: formData.jobType,
        location: formData.locationType,
        country: formData.country || undefined,
        state: formData.state || undefined,
        experienceLevel: mapSeniorityLevel(formData.seniorityLevel),
        salary: formData.salary || undefined,
        discloseCompensation: formData.discloseCompensation,
        clientName: formData.clientName || undefined,
        discloseClient: formData.discloseClient,
        clientDescription: formData.clientDescription || undefined,
        requiredSkills: formData.requiredSkills.length > 0 ? formData.requiredSkills : undefined,
        desiredSkills: formData.desiredSkills.length > 0 ? formData.desiredSkills : undefined,
        interviewQuestions: interviewQuestions.length > 0 ? interviewQuestions : undefined,
        candidates: mappedCandidates.length > 0 ? mappedCandidates : undefined,
      };

      const result = await createCampaign(payload);
      setSuccess(true);
      setLoading(false);
      return result;
    } catch (err: any) {
      setError(err.message || "Failed to create campaign");
      setLoading(false);
      throw err;
    }
  };

  const fetchCampaigns = async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await getAllCampaigns();
      setLoading(false);
      return result;
    } catch (err: any) {
      setError(err.message || "Failed to fetch campaigns");
      setLoading(false);
      throw err;
    }
  };

  return {
    loading,
    error,
    success,
    createNewCampaign,
    fetchCampaigns,
  };
};
