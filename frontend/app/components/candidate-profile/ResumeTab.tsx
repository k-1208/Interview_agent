import { Briefcase, GraduationCap, Code, FolderOpen } from "lucide-react";
import resumeData from "@/data/resume.json";

type ResumeExperience = {
  role?: string;
  company?: string;
  start_date?: string;
  startDate?: string;
  end_date?: string | null;
  endDate?: string | null;
  description?: string;
};

type ResumeEducation = {
  degree?: string;
  field_of_study?: string | null;
  fieldOfStudy?: string | null;
  institution?: string;
  end_date?: string | null;
  endDate?: string | null;
};

type ResumeProject = {
  name?: string;
  technologies?: string[];
  description?: string;
};

type ResumePayload = {
  experience?: ResumeExperience[];
  education?: ResumeEducation[];
  skills?: string[];
  projects?: ResumeProject[];
};

interface ResumeTabProps {
  candidateData?: {
    resume?: ResumePayload | null;
    experience?: ResumeExperience[];
    education?: ResumeEducation[];
    skills?: string[];
    projects?: ResumeProject[];
  } | null;
}

export default function ResumeTab({ candidateData }: ResumeTabProps) {
  const sourceResume = candidateData?.resume ?? candidateData ?? {};

  const normalizedResume: {
    experience: ResumeExperience[];
    education: ResumeEducation[];
    skills: string[];
    projects: ResumeProject[];
  } = {
    experience: Array.isArray(sourceResume.experience)
      ? sourceResume.experience
      : (resumeData.experience as ResumeExperience[]),
    education: Array.isArray(sourceResume.education)
      ? sourceResume.education
      : (resumeData.education as ResumeEducation[]),
    skills: Array.isArray(sourceResume.skills)
      ? sourceResume.skills
      : (resumeData.skills as string[]),
    projects: Array.isArray(sourceResume.projects)
      ? sourceResume.projects
      : (resumeData.projects as ResumeProject[]),
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      {/* Left Column - Work Experience & Education */}
      <div className="space-y-4 sm:space-y-6">
        {/* Work Experience */}
        <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-5 h-5 text-orange-400" />
            <h3 className="text-sm font-normal text-gray-100">
              Work Experience
            </h3>
          </div>

          <div className="space-y-4">
            {normalizedResume.experience.map((exp, index) => (
              <div key={index} className="relative">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-orange-500/10 border border-orange-500/20 rounded-lg flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5 text-orange-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h4 className="font-normal text-sm text-gray-100">
                          {exp.role}
                        </h4>
                        <p className="text-xs text-gray-400">{exp.company}</p>
                      </div>
                      <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                        {(exp.startDate || exp.start_date) &&
                          new Date(exp.startDate || exp.start_date || "").toLocaleDateString("en-US", {
                            month: "long",
                            year: "numeric",
                          })}{" "}
                        -{" "}
                        {exp.endDate || exp.end_date
                          ? new Date(exp.endDate || exp.end_date || "").toLocaleDateString("en-US", {
                              month: "long",
                              year: "numeric",
                            })
                          : "Present"}
                      </span>
                    </div>
                    <div className="mt-2 space-y-1">
                      {(exp.description || "")
                        .split(".")
                        .filter((line) => line.trim())
                        .map((line, idx) => (
                          <p
                            key={idx}
                            className="text-xs text-gray-400 leading-relaxed break-words"
                          >
                            • {line.trim()}.
                          </p>
                        ))}
                    </div>
                  </div>
                </div>
                {index < normalizedResume.experience.length - 1 && (
                  <div className="mt-4 border-b border-gray-700"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="w-5 h-5 text-blue-400" />
            <h3 className="text-sm font-normal text-gray-100">Education</h3>
          </div>

          <div className="space-y-3">
            {normalizedResume.education.map((edu, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h4 className="font-normal text-sm text-gray-100">
                    {edu.degree} - {edu.fieldOfStudy || edu.field_of_study || "N/A"}
                  </h4>
                  <p className="text-xs text-gray-400">{edu.institution}</p>
                  {(edu.endDate || edu.end_date) && (
                    <p className="text-xs text-gray-500 mt-1">
                      Graduating {edu.endDate || edu.end_date}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column - Skills & Projects */}
      <div className="space-y-4 sm:space-y-6">
        {/* Skills */}
        <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-4">
            <Code className="w-5 h-5 text-purple-400" />
            <h3 className="text-sm font-normal text-gray-100">Skills</h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {normalizedResume.skills.map((skill, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-purple-500/10 border border-purple-500/20 rounded text-xs text-purple-400"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-4">
            <FolderOpen className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-normal text-gray-100">Projects</h3>
          </div>

          <div className="space-y-4">
            {normalizedResume.projects.map((project, index) => (
              <div key={index}>
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400 text-sm mt-0.5">•</span>
                  <div className="flex-1">
                    <h4 className="font-normal text-sm text-gray-100">
                      {project.name}
                    </h4>
                    {project.technologies && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/30 rounded text-xs text-cyan-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="text-xs text-gray-400 leading-relaxed break-words mt-2">
                      {project.description}
                    </p>
                  </div>
                </div>
                {index < normalizedResume.projects.length - 1 && (
                  <div className="mt-4 border-b border-gray-700"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
