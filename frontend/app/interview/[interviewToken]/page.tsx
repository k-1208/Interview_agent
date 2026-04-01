"use client";

import { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import {
  Briefcase,
  MapPin,
  Clock,
  FileText,
  Upload,
  CheckCircle2,
  User,
  Mail,
  Sparkles,
  Mic,
  AlertCircle,
} from "lucide-react";

import { LiveKitRoom, RoomAudioRenderer } from "@livekit/components-react";

import "@livekit/components-styles";

import { InterviewRoomContent } from "@/app/components/interview-room/InterviewRoom";
import { createLivekitToken, resolveInterviewToken } from "@/app/api/interview";

interface InterviewInfo {
  interviewId: string;
  roomName: string;
  interviewDetails?: {
    candidateId?: string;
    campaignId?: string;
    [key: string]: unknown;
  };
  candidate: {
    id: string;
    name: string | null;
    email: string | null;
  };
  campaign: {
    id: string;
    campaignName: string;
    jobTitle: string;
    jobDescription: string | null;
    jobType: string;
    location: string;
    experienceLevel: string;
  };
}

interface ParsedResume {
  name: string;
  email: string;
  phone: string;
  education: unknown[];
  experience: unknown[];
  projects: unknown[];
  skills: string[];
}

export default function InterviewPage() {
  const params = useParams();
  const interviewToken = params.interviewToken as string;

  const [interviewInfo, setInterviewInfo] = useState<InterviewInfo | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<"intro" | "room">("intro");
  const [isStartingInterview, setIsStartingInterview] = useState(false);
  const [livekitSession, setLivekitSession] = useState<{
    roomName: string;
    livekitUrl: string;
    token: string;
  } | null>(null);

  // Resume upload state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string>("");
  const [parsedResume, setParsedResume] = useState<ParsedResume | null>(null);
  const [isResumeReady, setIsResumeReady] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function fetchInterviewInfo() {
      try {
        console.log("Interview Token:", interviewToken);
        const data = await resolveInterviewToken(interviewToken);
        console.log("Interview info received:", data);
        setInterviewInfo(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load interview info");
      }
    }

    fetchInterviewInfo();
  }, [interviewToken]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") {
        setUploadError("Only PDF files are supported");
        return;
      }
      setSelectedFile(file);
      setUploadError("");
    }
  };

  const handleUploadResume = async () => {
    if (!selectedFile || !interviewInfo) return;

    setIsUploading(true);
    setUploadError("");

    try {
      console.log(
        "Uploading resume for candidate:",
        interviewInfo.candidate.id,
      );
      console.log("File:", selectedFile.name);

      // Upload and parse resume with candidateId
      const formData = new FormData();
      formData.append("resume", selectedFile);
      formData.append("candidateId", interviewInfo.candidate.id);

      const uploadUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/resume/upload`;
      console.log("Uploading to:", uploadUrl);

      const uploadRes = await fetch(uploadUrl, {
        method: "POST",
        body: formData,
      });

      console.log("Upload response status:", uploadRes.status);

      if (!uploadRes.ok) {
        const errorText = await uploadRes.text();
        console.error("Upload error:", errorText);
        throw new Error("Failed to upload resume");
      }

      const uploadData = await uploadRes.json();
      console.log("Upload successful:", uploadData);
      const resumeData = uploadData.data;
      setParsedResume(resumeData);
      setIsResumeReady(true);
    } catch (err: unknown) {
      console.error("Resume upload error:", err);
      setUploadError(
        err instanceof Error
          ? err.message
          : "Failed to upload resume. Please try again.",
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleStartInterview = async () => {
    if (!interviewInfo || isStartingInterview) return;

    setIsStartingInterview(true);
    setError(null);

    try {
      const livekitData = await createLivekitToken({
        interviewDetails: {
          candidateId:
            interviewInfo.interviewDetails?.candidateId || interviewInfo.candidate.id,
          campaignId:
            interviewInfo.interviewDetails?.campaignId || interviewInfo.campaign.id,
          ...(interviewInfo.interviewDetails || {}),
        },
        roomName: interviewInfo.roomName,
        resumeDetails: parsedResume || undefined,
      });

      setLivekitSession(livekitData);
      setStep("room");
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to start interview. Please try again.",
      );
    } finally {
      setIsStartingInterview(false);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f0f0f]">
        <div className="max-w-md w-full bg-[#1a1a1a] border border-gray-700 rounded-lg p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-500/10 border border-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle size={32} className="text-red-400" />
            </div>
            <h2 className="text-xl font-medium text-gray-100 mb-2">
              Something went wrong
            </h2>
            <p className="text-sm text-gray-400">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!interviewInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f0f0f]">
        <div className="text-center">
          <div className="w-16 h-16 bg-purple-500/10 border border-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles size={28} className="text-purple-400 animate-pulse" />
          </div>
          <p className="text-sm text-gray-400">Preparing your interview…</p>
        </div>
      </div>
    );
  }

  if (step === "intro") {
    return (
      <div className="min-h-screen bg-[#0f0f0f]">
        {/* Header Bar */}
        <div className="bg-[#1a1a1a] border-b border-gray-700 px-4 sm:px-6 py-4">
          <div className="max-w-[1400px] mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/20 rounded-lg flex items-center justify-center">
                <Sparkles size={20} className="text-purple-400" />
              </div>
              <div>
                <h1 className="text-base font-medium text-gray-100">
                  AI Interview
                </h1>
                <p className="text-xs text-gray-500">Powered by voice AI</p>
              </div>
            </div>
            {interviewInfo.candidate.name && (
              <div className="flex items-center gap-2 bg-gray-800 px-3 py-1.5 rounded-md">
                <User size={14} className="text-gray-400" />
                <span className="text-sm text-gray-300">
                  {interviewInfo.candidate.name}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto p-4">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-lg px-4 py-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-purple-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Briefcase size={18} className="text-purple-400" />
              </div>
              <div>
                <h2 className="text-base font-medium text-gray-100">
                  Welcome
                  {interviewInfo.candidate.name &&
                    `, ${interviewInfo.candidate.name}`}
                  !
                </h2>
                <p className="text-xs text-gray-400">
                  AI-powered interview for{" "}
                  <span className="text-purple-400 font-medium">
                    {interviewInfo.campaign.jobTitle}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Left Column - Job Details + Tips */}
            <div className="flex-1 flex flex-col gap-3">
              <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <Briefcase size={16} className="text-cyan-400" />
                  <h3 className="text-sm font-medium text-gray-100">
                    Position Details
                  </h3>
                </div>

                {/* Job Info Grid - 4 items only */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#0f0f0f] border border-gray-800 rounded-md p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Briefcase size={12} className="text-cyan-400" />
                      <span className="text-xs text-gray-500 uppercase">
                        Job Title
                      </span>
                    </div>
                    <p className="text-sm text-gray-200">
                      {interviewInfo.campaign.jobTitle}
                    </p>
                  </div>
                  <div className="bg-[#0f0f0f] border border-gray-800 rounded-md p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock size={12} className="text-orange-400" />
                      <span className="text-xs text-gray-500 uppercase">
                        Experience
                      </span>
                    </div>
                    <p className="text-sm text-gray-200 capitalize">
                      {interviewInfo.campaign.experienceLevel}
                    </p>
                  </div>
                  <div className="bg-[#0f0f0f] border border-gray-800 rounded-md p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <FileText size={12} className="text-green-400" />
                      <span className="text-xs text-gray-500 uppercase">
                        Job Type
                      </span>
                    </div>
                    <p className="text-sm text-gray-200 capitalize">
                      {interviewInfo.campaign.jobType}
                    </p>
                  </div>
                  <div className="bg-[#0f0f0f] border border-gray-800 rounded-md p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin size={12} className="text-red-400" />
                      <span className="text-xs text-gray-500 uppercase">
                        Location
                      </span>
                    </div>
                    <p className="text-sm text-gray-200 capitalize">
                      {interviewInfo.campaign.location}
                    </p>
                  </div>
                </div>

                {interviewInfo.campaign.jobDescription && (
                  <div className="border-t border-gray-700 mt-4 pt-3">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText size={12} className="text-gray-400" />
                      <span className="text-xs text-gray-500 uppercase">
                        Job Description
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed whitespace-pre-line line-clamp-4">
                      {interviewInfo.campaign.jobDescription}
                    </p>
                  </div>
                )}
              </div>

              {/* Tips Card */}
              <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-3">
                <h4 className="text-xs font-medium text-gray-400 uppercase mb-2">
                  Interview Tips
                </h4>
                <ul className="space-y-1 text-xs text-gray-500">
                  <li className="flex items-center gap-2">
                    <span className="text-green-400">•</span>
                    <span>Find a quiet environment with stable internet</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-400">•</span>
                    <span>Speak clearly at a normal pace</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-400">•</span>
                    <span>Take your time to think before answering</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column - Resume Upload */}
            <div className="w-full lg:flex-1">
              <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <Upload size={16} className="text-blue-400" />
                  <h3 className="text-sm font-medium text-gray-100">
                    Upload Resume
                  </h3>
                </div>

                {/* Upload Area */}
                <div className="flex-1 flex flex-col">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileSelect}
                    className="hidden"
                  />

                  {!isResumeReady && (
                    <div
                      onClick={() =>
                        !isUploading && fileInputRef.current?.click()
                      }
                      className={`flex-1 border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors
                        ${selectedFile ? "border-blue-500/40 bg-blue-500/5" : "border-gray-700 hover:border-gray-600 hover:bg-gray-800/50"}`}
                    >
                      <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-full flex items-center justify-center mb-3">
                        <Upload size={20} className="text-blue-400" />
                      </div>
                      {selectedFile ? (
                        <>
                          <p className="text-sm text-gray-200 mb-1 truncate max-w-full">
                            {selectedFile.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            Click to change
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-sm text-gray-300 mb-1">
                            Click to upload PDF
                          </p>
                          <p className="text-xs text-gray-500">Max 10MB</p>
                        </>
                      )}
                    </div>
                  )}

                  {selectedFile && !isResumeReady && (
                    <button
                      onClick={handleUploadResume}
                      disabled={isUploading}
                      className="mt-3 w-full px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-normal disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                    >
                      {isUploading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white"></div>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles size={16} />
                          <span>Parse Resume</span>
                        </>
                      )}
                    </button>
                  )}

                  {uploadError && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-3 py-2 rounded-md text-xs flex items-center gap-2">
                      <AlertCircle size={12} />
                      {uploadError}
                    </div>
                  )}

                  {isResumeReady && parsedResume && (
                    <div className="bg-green-500/10 border border-green-500/20 rounded-md p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 size={14} className="text-green-400" />
                        <span className="text-xs font-medium text-green-300">
                          Resume Parsed!
                        </span>
                      </div>
                      <div className="space-y-1 text-xs text-gray-300">
                        <div className="flex items-center gap-2">
                          <User size={10} className="text-gray-500" />
                          <span className="truncate">{parsedResume.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail size={10} className="text-gray-500" />
                          <span className="truncate">{parsedResume.email}</span>
                        </div>
                        {parsedResume.skills.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {parsedResume.skills.slice(0, 3).map((skill, i) => (
                              <span
                                key={i}
                                className="bg-gray-800 border border-gray-700 text-xs px-1.5 py-0.5 rounded text-gray-400"
                              >
                                {skill}
                              </span>
                            ))}
                            {parsedResume.skills.length > 3 && (
                              <span className="text-xs text-gray-500">
                                +{parsedResume.skills.length - 3}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Start Interview Button */}
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <button
                    onClick={handleStartInterview}
                    disabled={!isResumeReady || isStartingInterview}
                    className="w-full px-3 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-xs font-medium rounded-md disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                  >
                    {isStartingInterview ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white"></div>
                        <span>Starting interview...</span>
                      </>
                    ) : isResumeReady ? (
                      <>
                        <Mic size={14} />
                        <span>Start Voice Interview</span>
                      </>
                    ) : (
                      <>
                        <Upload size={14} />
                        <span>Upload Resume First</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Interview Room
  if (!livekitSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f0f0f]">
        <div className="text-center">
          <div className="w-16 h-16 bg-purple-500/10 border border-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles size={28} className="text-purple-400 animate-pulse" />
          </div>
          <p className="text-sm text-gray-400">Starting your interview room…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-[#0f0f0f]">
      <LiveKitRoom
        token={livekitSession.token}
        serverUrl={livekitSession.livekitUrl}
        connect
        audio
        video={false}
        data-lk-theme="default"
        className="h-full"
      >
        <InterviewRoomContent
          jobTitle={interviewInfo.campaign.jobTitle}
          campaignName={interviewInfo.campaign.campaignName}
        />
        <RoomAudioRenderer />
      </LiveKitRoom>
    </div>
  );
}
