import { generateToken } from "../utils/helper.js";
import { prisma } from "../utils/primsaClient.js";
import { AccessToken } from "livekit-server-sdk";
import type {Request, Response} from "express"

////////////////////////////////////////////////////////////////////////////////////////////

// Service function to create interview link for a candidate
export const createInterviewLinkForCandidate = async (candidateId: string, campaignId: string) => {
  const interviewToken = generateToken();

  const interview = await prisma.interview.create({
    data: {
      candidate: { connect: { id: candidateId } },
      campaign: { connect: { id: campaignId } },
      interviewToken,
      tokenExpiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  const interviewUrl = `${process.env.FRONTEND_URL}/interview/${interview.interviewToken}`;

  return {
    interview,
    interviewUrl,
  };
};

// Controller function to create interview link
export const createInterviewLink = async (req, res) => {
  const { candidateId, campaignId } = req.body;

  const { interviewUrl } = await createInterviewLinkForCandidate(candidateId, campaignId);

  return res.status(201).json({
    interviewUrl,
  });
};

////////////////////////////////////////////////////////////////////////////////////////////////

const getInterviewWithDetails = async (interviewToken: string) => {
  return prisma.interview.findUnique({
    where: { interviewToken },
    include: {
      candidate: true,
      campaign: true,
    },
  });
};

type InterviewWithDetails = NonNullable<Awaited<ReturnType<typeof getInterviewWithDetails>>>;

export const resolveInterviewToken = async (req: Request, res: Response) => {
  const interviewToken = Array.isArray(req.params.token) ? req.params.token[0] : req.params.token;

  if (!interviewToken) {
    return res.status(400).json({ error: "Interview token is required" });
  }

  const interview = await getInterviewWithDetails(interviewToken);

  if (!interview) {
    return res.status(404).json({ error: "Invalid interview link" });
  }

  if (interview.tokenExpiresAt && interview.tokenExpiresAt < new Date()) {
    return res.status(410).json({ error: "Interview link expired" });
  }

  const roomName = `interview_${interview.campaignId}_${interview.candidateId}`;

  return res.json({
    interviewId: interview.id,
    roomName,
    candidate: {
      id: interview.candidate.id,
      name: interview.candidate.name,
      email: interview.candidate.email,
    },
    campaign: {
      id: interview.campaign.id,
      campaignName: interview.campaign.campaignName,
      jobTitle: interview.campaign.jobTitle,
      jobDescription: interview.campaign.jobDescription,
      jobType: interview.campaign.jobType,
      location: interview.campaign.location,
      experienceLevel: interview.campaign.experienceLevel,
    },
    interviewDetails: interview,
  });
};


export const createLivekitAccessToken = async (
  interview: InterviewWithDetails,
  roomName: string,
  resumeDetails: unknown = null
) => {
  const accessToken = new AccessToken(
    process.env.LIVEKIT_API_KEY!,
    process.env.LIVEKIT_API_SECRET!,
    {
      identity: `candidate_${interview.candidateId}`,
      metadata: JSON.stringify({
        candidateId: interview.candidateId,
        campaignId: interview.campaignId,
        resumeDetails,
      }),
    }
  );

  accessToken.addGrant({
    roomJoin: true,
    room: roomName,
    canPublish: true,
    canSubscribe: true,
  });

  return accessToken.toJwt();
};


export const createLivekitAccessTokenFromDetails = async (req: Request, res: Response) => {
  const interviewDetails = req.body?.interviewDetails 
  const resumeDetails = req.body?.resumeDetails ?? null;

  if (!interviewDetails?.candidateId || !interviewDetails?.campaignId) {
    return res.status(400).json({ error: "interviewDetails with candidateId and campaignId is required" });
  }

  
  const roomName = req.body?.roomName;
  const token = await createLivekitAccessToken(interviewDetails, roomName, resumeDetails);

  return res.json({
    roomName,
    livekitUrl: process.env.LIVEKIT_URL,
    token,
  });
};



