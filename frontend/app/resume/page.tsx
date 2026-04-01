"use client";

import { useState } from "react";
import {
  Briefcase,
  GraduationCap,
  Code,
  FolderOpen,
  RefreshCw,
  ExternalLink,
  Plus,
} from "lucide-react";
import Link from "next/link";
import resumeData from "@/data/resume.json";
import ResumeUploadModal from "../components/ResumeUploadModal";

const ResumePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentResumeData, setCurrentResumeData] = useState(resumeData);

  const handleUploadSuccess = (data: any) => {
    setCurrentResumeData(data);
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* Header */}
      <header className="border-b border-gray-700 bg-[#1a1a1a]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-medium text-gray-100">Resume</h1>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-md flex items-center gap-2 text-sm font-normal transition-colors cursor-pointer"
              >
                <RefreshCw size={16} />
                Re-Upload
              </button>
              <Link href="/create-campaigns">
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-md text-sm font-normal transition-colors cursor-pointer">
                  <Plus size={16} />
                  <span>New Campaign</span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto p-4 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column - Work Experience & Education */}
          <div className="lg:col-span-2 space-y-6">
            {/* Work Experience */}
            <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-5 hover:bg-[#1f1f1f] transition-colors">
              <div className="flex items-center gap-2 mb-5">
                <Briefcase className="w-5 h-5 text-orange-400" />
                <h2 className="text-lg font-normal text-gray-100">
                  Work Experience
                </h2>
              </div>

              <div className="space-y-6">
                {currentResumeData.experience.map((exp, index) => (
                  <div key={index} className="relative">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-orange-500/10 border border-orange-500/20 rounded-lg flex items-center justify-center shrink-0">
                        <Briefcase className="w-5 h-5 text-orange-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-1">
                          <div>
                            <h3 className="font-normal text-base text-gray-100">
                              {exp.role}
                            </h3>
                            <p className="text-sm text-gray-400">
                              • {exp.company}
                            </p>
                          </div>
                          <span className="text-xs text-gray-500 whitespace-nowrap">
                            {exp.start_date &&
                              new Date(exp.start_date).toLocaleDateString(
                                "en-US",
                                { month: "long", year: "numeric" },
                              )}{" "}
                            -{" "}
                            {exp.end_date
                              ? new Date(exp.end_date).toLocaleDateString(
                                  "en-US",
                                  { month: "long", year: "numeric" },
                                )
                              : "Present"}
                          </span>
                        </div>
                        <div className="mt-3 space-y-2">
                          {exp.description
                            .split(".")
                            .filter((line) => line.trim())
                            .map((line, idx) => (
                              <p
                                key={idx}
                                className="text-sm text-gray-300 leading-relaxed"
                              >
                                {line.trim()}.
                              </p>
                            ))}
                        </div>
                      </div>
                    </div>
                    {index < currentResumeData.experience.length - 1 && (
                      <div className="mt-6 border-b border-gray-700"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-5 hover:bg-[#1f1f1f] transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-normal text-gray-100">Education</h2>
              </div>

              <div className="space-y-4">
                {currentResumeData.education.map((edu, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-normal text-base text-gray-100">
                        {edu.degree} - {edu.field_of_study}
                      </h3>
                      <p className="text-sm text-gray-400">{edu.institution}</p>
                      {edu.end_date && (
                        <p className="text-xs text-gray-500 mt-1">
                          Graduating {edu.end_date}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Skills & Projects */}
          <div className="space-y-6">
            {/* Skills */}
            <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-5 hover:bg-[#1f1f1f] transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <Code className="w-5 h-5 text-purple-400" />
                <h2 className="text-lg font-normal text-gray-100">Skills</h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {currentResumeData.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-300 hover:bg-gray-700 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-5 hover:bg-[#1f1f1f] transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <FolderOpen className="w-5 h-5 text-cyan-400" />
                <h2 className="text-lg font-normal text-gray-100">Projects</h2>
              </div>

              <div className="space-y-5">
                {currentResumeData.projects.map((project, index) => (
                  <div key={index}>
                    <div className="flex items-start gap-2 mb-2">
                      <span className="text-cyan-400 mt-1">•</span>
                      <div className="flex-1">
                        <h3 className="font-normal text-base text-gray-100">
                          {project.name}
                        </h3>
                        {project.technologies && (
                          <div className="flex flex-wrap gap-1.5 mt-2 mb-2">
                            {project.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 bg-orange-500/10 border border-orange-500/30 rounded text-xs text-orange-400"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                        <p className="text-sm text-gray-300 leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </div>
                    {index < currentResumeData.projects.length - 1 && (
                      <div className="mt-5 border-b border-gray-700"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      <ResumeUploadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onUploadSuccess={handleUploadSuccess}
      />
    </div>
  );
};

export default ResumePage;
