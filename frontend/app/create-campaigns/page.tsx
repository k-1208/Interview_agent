"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, Play, Plus, X, Check, Trash } from "lucide-react";
import FormSection from "../components/FormSection";
import Input from "../components/Input";
import Select from "../components/Select";
import Textarea from "../components/Textarea";
import RadioGroup from "../components/RadioGroup";
import Checkbox from "../components/Checkbox";
import { useCampaign } from "../hooks/useCampaign";
import { useAuth } from "../context/AuthContext";

interface Candidate {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

export default function CreateCampaign() {
  const router = useRouter();
  const { user } = useAuth();
  const { loading, error, success, createNewCampaign } = useCampaign();
  
  const [formData, setFormData] = useState({
    jobType: "fulltime" as "fulltime" | "contract",
    locationType: "onsite" as "onsite" | "remote" | "hybrid",
    campaignName: "",
    jobTitle: "",
    seniorityLevel: "",
    jobDescription: "",
    country: "",
    state: "",
    salary: "",
    discloseCompensation: false,
    clientName: "",
    discloseClient: false,
    clientDescription: "",
    requiredSkills: [] as string[],
    desiredSkills: [] as string[],
    contactMethods: ["call"] as string[],
  });

  // Modal and candidate states
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [showCandidateForm, setShowCandidateForm] = useState(false);
  const [currentCandidate, setCurrentCandidate] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
  });

  // Interview questions state
  const [interviewQuestions, setInterviewQuestions] = useState<string[]>([]);
  const [showQuestionsModal, setShowQuestionsModal] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Skill input states
  const [requiredSkillInput, setRequiredSkillInput] = useState("");
  const [desiredSkillInput, setDesiredSkillInput] = useState("");

  const handleSubmit = async (e: React.FormEvent, saveAsTemplate = false) => {
    e.preventDefault();
    
    // Validation
    if (!formData.campaignName || !formData.jobTitle) {
      alert("Please fill in all required fields");
      return;
    }

    if (candidates.length === 0) {
      alert("Please add at least one candidate");
      return;
    }

    try {
      // Get recruiterId from auth context
      if (!user?.id) {
        alert("Please log in to create a campaign");
        router.push("/login");
        return;
      }

      if (saveAsTemplate) {
        // Handle template saving logic here
        console.log("Saving as template:", { formData, candidates, interviewQuestions });
        alert("Template saved successfully!");
        return;
      }

      // Create campaign
      const result = await createNewCampaign(
        formData,
        candidates,
        interviewQuestions,
        user.id
      );

      alert("Campaign created successfully!");
      console.log("Campaign created:", result);
      
      // Redirect to campaigns list or dashboard
      router.push("/campaigns");
    } catch (err: any) {
      console.error("Error creating campaign:", err);
      alert(err.message || "Failed to create campaign");
    }
  };

  const addSkill = (type: "required" | "desired") => {
    const input = type === "required" ? requiredSkillInput : desiredSkillInput;
    const trimmedInput = input.trim();
    
    if (!trimmedInput) return;
    
    if (type === "required") {
      if (!formData.requiredSkills.includes(trimmedInput)) {
        setFormData({
          ...formData,
          requiredSkills: [...formData.requiredSkills, trimmedInput],
        });
      }
      setRequiredSkillInput("");
    } else {
      if (!formData.desiredSkills.includes(trimmedInput)) {
        setFormData({
          ...formData,
          desiredSkills: [...formData.desiredSkills, trimmedInput],
        });
      }
      setDesiredSkillInput("");
    }
  };

  const removeSkill = (type: "required" | "desired", skillToRemove: string) => {
    if (type === "required") {
      setFormData({
        ...formData,
        requiredSkills: formData.requiredSkills.filter((s) => s !== skillToRemove),
      });
    } else {
      setFormData({
        ...formData,
        desiredSkills: formData.desiredSkills.filter((s) => s !== skillToRemove),
      });
    }
  };

  const handleAddCandidate = () => {
    if (currentCandidate.firstName && currentCandidate.lastName && currentCandidate.email) {
      const newCandidate: Candidate = {
        id: Date.now().toString(),
        ...currentCandidate,
      };
      setCandidates([...candidates, newCandidate]);
      setCurrentCandidate({ firstName: "", lastName: "", phone: "", email: "" });
    }
  };

  const handleRemoveCandidate = (id: string) => {
    setCandidates(candidates.filter((c) => c.id !== id));
  };

  const handleGenerateQuestions = () => {
    // Simulate AI generation - replace with actual AI call
    const generatedQuestions = [
      "Tell me about your experience with the technologies mentioned in the job description.",
      "What interests you most about this position?",
      "Describe a challenging project you've worked on and how you handled it.",
      "How do you stay updated with the latest industry trends?",
      "What are your salary expectations for this role?",
    ];
    setInterviewQuestions(generatedQuestions);
    setShowQuestionsModal(true);
  };

  const handleAddQuestion = () => {
    if (currentQuestion.trim()) {
      if (editingIndex !== null) {
        const updated = [...interviewQuestions];
        updated[editingIndex] = currentQuestion;
        setInterviewQuestions(updated);
        setEditingIndex(null);
      } else {
        setInterviewQuestions([...interviewQuestions, currentQuestion]);
      }
      setCurrentQuestion("");
    }
  };

  const handleEditQuestion = (index: number) => {
    setCurrentQuestion(interviewQuestions[index]);
    setEditingIndex(index);
  };

  const handleDeleteQuestion = (index: number) => {
    setInterviewQuestions(interviewQuestions.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 sm:px-6 py-4 bg-[#1a1a1a] border-b border-gray-700 gap-3">
          <h1 className="text-xl font-medium text-gray-100">Create Campaign</h1>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600/40 text-white/60 rounded-md text-sm font-normal cursor-default">
              <Plus size={16} />
              <span>New Campaign</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 p-4 sm:p-6">
          <div className="flex-1">
            <form className="max-w-[1200px]">
              {/* Basic Information */}
              <FormSection title="Basic Information" defaultOpen={true}>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <RadioGroup
                      label="Job Type"
                      required
                      name="jobType"
                      value={formData.jobType}
                      onChange={(value) =>
                        setFormData({ ...formData, jobType: value })
                      }
                      options={[
                        { value: "fulltime", label: "Full Time" },
                        { value: "contract", label: "Contract" },
                      ]}
                    />
                    <RadioGroup
                      label="Location Type"
                      required
                      name="locationType"
                      value={formData.locationType}
                      onChange={(value) =>
                        setFormData({ ...formData, locationType: value })
                      }
                      options={[
                        { value: "onsite", label: "Onsite" },
                        { value: "remote", label: "Remote" },
                        { value: "hybrid", label: "Hybrid" },
                      ]}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Input
                      label="Campaign Name"
                      required
                      placeholder="Enter campaign name"
                      value={formData.campaignName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          campaignName: e.target.value,
                        })
                      }
                    />
                    <Input
                      label="Job Title"
                      required
                      placeholder="Enter job title"
                      value={formData.jobTitle}
                      onChange={(e) =>
                        setFormData({ ...formData, jobTitle: e.target.value })
                      }
                    />
                    <Select
                      label="Seniority Level"
                      value={formData.seniorityLevel}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          seniorityLevel: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Option</option>
                      <option value="entry">Entry Level</option>
                      <option value="mid">Mid Level</option>
                      <option value="senior">Senior Level</option>
                      <option value="lead">Lead</option>
                      <option value="executive">Executive</option>
                    </Select>
                  </div>

                  <div className="relative">
                    <Textarea
                      label="Job Description"
                      placeholder="Enter detailed job description"
                      rows={5}
                      value={formData.jobDescription}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          jobDescription: e.target.value,
                        })
                      }
                    />
                    <button
                      type="button"
                      className="absolute top-6 right-3 text-sm text-orange-500 border border-orange-500 px-2.5 py-1 rounded-md hover:bg-orange-500/10 transition-colors font-normal cursor-pointer"
                    >
                      Generate Description
                    </button>
                  </div>
                </div>
              </FormSection>

              {/* Location & Compensation */}
              <FormSection title="Location & Compensation" defaultOpen={true}>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Country"
                      required
                      placeholder="Enter country"
                      value={formData.country}
                      onChange={(e) =>
                        setFormData({ ...formData, country: e.target.value })
                      }
                    />
                    <Input
                      label="State"
                      required
                      placeholder="Enter state"
                      value={formData.state}
                      onChange={(e) =>
                        setFormData({ ...formData, state: e.target.value })
                      }
                    />
                  </div>

                  <div className="flex items-end gap-4">
                    <div className="flex-1">
                      <Input
                        label="Salary"
                        required
                        placeholder="e.g. $100,000"
                        value={formData.salary}
                        onChange={(e) =>
                          setFormData({ ...formData, salary: e.target.value })
                        }
                      />
                    </div>
                    <div className="pb-1.5">
                      <Checkbox
                        label="Disclose Compensation"
                        checked={formData.discloseCompensation}
                        onChange={(checked) =>
                          setFormData({
                            ...formData,
                            discloseCompensation: checked,
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              </FormSection>

              {/* Client Information */}
              <FormSection title="Client Information" defaultOpen={true}>
                <div className="space-y-4">
                  <div className="flex items-end gap-4">
                    <div className="flex-1">
                      <Input
                        label="Client Name"
                        required
                        placeholder="Enter client name"
                        value={formData.clientName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            clientName: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="pb-1.5">
                      <Checkbox
                        label="Disclose Client"
                        checked={formData.discloseClient}
                        onChange={(checked) =>
                          setFormData({ ...formData, discloseClient: checked })
                        }
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <Textarea
                      label="Client Description"
                      placeholder="Enter client description"
                      rows={4}
                      value={formData.clientDescription}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          clientDescription: e.target.value,
                        })
                      }
                    />
                    <button
                      type="button"
                      className="absolute top-6 right-3 text-sm text-orange-500 border border-orange-500 px-2.5 py-1 rounded-md hover:bg-orange-500/10 transition-colors font-normal cursor-pointer"
                    >
                      Generate Description
                    </button>
                  </div>
                </div>
              </FormSection>

              {/* Skills */}
              <FormSection title="Skills" defaultOpen={true}>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-300 mb-1.5 font-normal">
                        Required Skills
                        <span className="text-orange-500 ml-1">*</span>
                      </label>
                      <div className="flex gap-2 mb-3">
                        <input
                          type="text"
                          placeholder="Add required skill"
                          value={requiredSkillInput}
                          onChange={(e) => setRequiredSkillInput(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSkill("required"))}
                          className="flex-1 bg-[#2a3441] border border-gray-600 rounded-md px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 font-light"
                        />
                        <button
                          type="button"
                          onClick={() => addSkill("required")}
                          className="bg-transparent border border-orange-500 text-orange-500 p-2 rounded-md hover:bg-orange-500/10 transition-colors cursor-pointer"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      {/* Skills Tags */}
                      {formData.requiredSkills.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {formData.requiredSkills.map((skill, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-2 bg-transparent border border-orange-500 text-orange-500 px-3 py-1.5 rounded-md text-sm"
                            >
                              <span>{skill}</span>
                              <button
                                type="button"
                                onClick={() => removeSkill("required", skill)}
                                className="hover:text-orange-400 transition-colors"
                              >
                                <X size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm text-gray-300 mb-1.5 font-normal">
                        Desired Skills
                      </label>
                      <div className="flex gap-2 mb-3">
                        <input
                          type="text"
                          placeholder="Add desired skill"
                          value={desiredSkillInput}
                          onChange={(e) => setDesiredSkillInput(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSkill("desired"))}
                          className="flex-1 bg-[#2a3441] border border-gray-600 rounded-md px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 font-light"
                        />
                        <button
                          type="button"
                          onClick={() => addSkill("desired")}
                          className="bg-transparent border border-orange-500 text-orange-500 p-2 rounded-md hover:bg-orange-500/10 transition-colors cursor-pointer"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      {/* Skills Tags */}
                      {formData.desiredSkills.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {formData.desiredSkills.map((skill, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-2 bg-transparent border border-orange-500 text-orange-500 px-3 py-1.5 rounded-md text-sm"
                            >
                              <span>{skill}</span>
                              <button
                                type="button"
                                onClick={() => removeSkill("desired", skill)}
                                className="hover:text-orange-400 transition-colors"
                              >
                                <X size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </FormSection>

              {/* Candidate Information */}
              <FormSection title="Candidate Information" defaultOpen={false}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-200">
                      Candidates ({candidates.length})
                    </h3>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setShowCandidateForm(!showCandidateForm)}
                        className="flex items-center gap-1.5 px-3 py-2 bg-transparent border border-orange-500 text-orange-500 rounded-md text-sm hover:bg-orange-500/10 transition-colors font-normal cursor-pointer"
                      >
                        <Plus size={14} />
                        Add Manually
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-1.5 px-3 py-2 bg-transparent border border-orange-500 text-orange-500 rounded-md text-sm hover:bg-orange-500/10 transition-colors font-normal cursor-pointer"
                      >
                        Upload CSV
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-1.5 px-3 py-2 bg-gray-700 text-gray-300 rounded-md text-sm hover:bg-gray-600 transition-colors font-normal cursor-pointer"
                      >
                        Sample CSV
                      </button>
                    </div>
                  </div>

                  {/* Add Candidate Form - Conditionally Rendered */}
                  {showCandidateForm && (
                    <div className="bg-[#2a3441] rounded-lg p-6 mb-6">
                      <h4 className="text-base font-medium text-gray-200 mb-4">
                        Add Candidate Manually
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <label className="block text-sm text-gray-300 mb-1.5 font-normal">
                            First Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="Enter first name"
                            value={currentCandidate.firstName}
                            onChange={(e) =>
                              setCurrentCandidate({
                                ...currentCandidate,
                                firstName: e.target.value,
                              })
                            }
                            className="w-full bg-[#1a2332] border border-gray-600 rounded-md px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 font-light"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-300 mb-1.5 font-normal">
                            Last Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="Enter last name"
                            value={currentCandidate.lastName}
                            onChange={(e) =>
                              setCurrentCandidate({
                                ...currentCandidate,
                                lastName: e.target.value,
                              })
                            }
                            className="w-full bg-[#1a2332] border border-gray-600 rounded-md px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 font-light"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-300 mb-1.5 font-normal">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            placeholder="Enter phone number"
                            value={currentCandidate.phone}
                            onChange={(e) =>
                              setCurrentCandidate({
                                ...currentCandidate,
                                phone: e.target.value,
                              })
                            }
                            className="w-full bg-[#1a2332] border border-gray-600 rounded-md px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 font-light"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-300 mb-1.5 font-normal">
                            Email <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            placeholder="Enter email"
                            value={currentCandidate.email}
                            onChange={(e) =>
                              setCurrentCandidate({
                                ...currentCandidate,
                                email: e.target.value,
                              })
                            }
                            className="w-full bg-[#1a2332] border border-gray-600 rounded-md px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 font-light"
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-yellow-400">
                          <span className="flex items-center justify-center w-4 h-4 border border-yellow-400 rounded-full">
                            !
                          </span>
                          <span>
                            Names must contain only letters (no spaces or special characters). Email is required.
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={handleAddCandidate}
                            disabled={
                              !currentCandidate.firstName ||
                              !currentCandidate.lastName ||
                              !currentCandidate.email
                            }
                            className="flex items-center justify-center w-10 h-10 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-md transition-colors"
                          >
                            <Check size={18} />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setCurrentCandidate({
                                firstName: "",
                                lastName: "",
                                phone: "",
                                email: "",
                              })
                            }
                            className="flex items-center justify-center w-10 h-10 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Candidates Table */}
                  {candidates.length === 0 ? (
                    <div className="text-center py-16 border-2 border-dashed border-gray-600 rounded-lg">
                      <div className="text-gray-500 text-6xl mb-4">+</div>
                      <p className="text-gray-400 text-lg mb-2">No candidates added yet</p>
                      <p className="text-gray-500 text-sm">
                        Use the form above to add candidates manually or import from CSV
                      </p>
                    </div>
                  ) : (
                    <div className="border border-gray-600 rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-[#1a2332]">
                          <tr>
                            <th className="text-left text-xs font-medium text-gray-400 uppercase px-4 py-3">
                              Name
                            </th>
                            <th className="text-left text-xs font-medium text-gray-400 uppercase px-4 py-3">
                              Phone
                            </th>
                            <th className="text-left text-xs font-medium text-gray-400 uppercase px-4 py-3">
                              Email
                            </th>
                            <th className="text-left text-xs font-medium text-gray-400 uppercase px-4 py-3">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {candidates.map((candidate) => (
                            <tr
                              key={candidate.id}
                              className="border-t border-gray-700 bg-[#2a3441] hover:bg-[#2f3947] transition-colors"
                            >
                              <td className="px-4 py-3 text-sm text-gray-200">
                                {candidate.firstName} {candidate.lastName}
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-200">
                                {candidate.phone}
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-200">
                                {candidate.email || "-"}
                              </td>
                              <td className="px-4 py-3">
                                <button
                                  type="button"
                                  onClick={() => handleRemoveCandidate(candidate.id)}
                                  className="text-gray-400 hover:text-gray-300 transition-colors"
                                >
                                  <Trash size={16} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </FormSection>

              {/* Screening & Interviews */}
              <FormSection title="Screening & Interviews" defaultOpen={false}>
                <div className="space-y-4">
                  <p className="text-sm text-gray-400 mb-4">
                    Interview links will be sent to all selected candidates for AI-powered interviews.
                  </p>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={handleGenerateQuestions}
                      className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-md text-sm transition-colors font-normal cursor-pointer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
                      </svg>
                      Generate Interview Questions
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowQuestionsModal(true)}
                      className="px-4 py-2.5 bg-transparent border border-orange-500 text-orange-500 hover:bg-orange-500/10 rounded-md text-sm transition-colors font-normal cursor-pointer"
                    >
                      Show Interview Questions
                    </button>
                  </div>
                </div>
              </FormSection>

              {/* Form Actions */}
              <div className="flex justify-end gap-2 mt-5">
                <button
                  type="button"
                  onClick={(e) => handleSubmit(e, true)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-transparent border border-orange-500 text-orange-500 rounded-md text-sm hover:bg-orange-500/10 transition-colors font-normal cursor-pointer"
                >
                  <Save size={14} />
                  Save as Template
                </button>
                <button
                  type="submit"
                  onClick={(e) => handleSubmit(e, false)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-md text-sm transition-colors font-normal cursor-pointer"
                >
                  <Play size={14} />
                  Run Now
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Interview Questions Modal */}
      {showQuestionsModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1a2332] rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="border-b border-gray-700 p-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-medium text-gray-100">Interview Questions</h2>
                <p className="text-sm text-gray-400 mt-1">
                  {interviewQuestions.length} question{interviewQuestions.length !== 1 ? 's' : ''} configured
                </p>
              </div>
              <button
                onClick={() => setShowQuestionsModal(false)}
                className="text-gray-400 hover:text-gray-200 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Add/Edit Question Form */}
              <div className="bg-[#2a3441] rounded-lg p-4 mb-6">
                <label className="block text-sm text-gray-300 mb-2 font-normal">
                  {editingIndex !== null ? 'Edit Question' : 'Add New Question'}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter interview question"
                    value={currentQuestion}
                    onChange={(e) => setCurrentQuestion(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddQuestion()}
                    className="flex-1 bg-[#1a2332] border border-gray-600 rounded-md px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 font-light"
                  />
                  <button
                    type="button"
                    onClick={handleAddQuestion}
                    disabled={!currentQuestion.trim()}
                    className="flex items-center justify-center px-4 py-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-md transition-colors"
                  >
                    {editingIndex !== null ? 'Update' : 'Add'}
                  </button>
                  {editingIndex !== null && (
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentQuestion("");
                        setEditingIndex(null);
                      }}
                      className="flex items-center justify-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-md transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>

              {/* Questions List */}
              {interviewQuestions.length === 0 ? (
                <div className="text-center py-16 border-2 border-dashed border-gray-600 rounded-lg">
                  <div className="text-gray-500 text-5xl mb-4">?</div>
                  <p className="text-gray-400 text-lg mb-2">No questions added yet</p>
                  <p className="text-gray-500 text-sm">
                    Click "Generate Interview Questions" or add questions manually above
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {interviewQuestions.map((question, index) => (
                    <div
                      key={index}
                      className="bg-[#2a3441] rounded-lg p-4 flex items-start gap-3 hover:bg-[#2f3947] transition-colors"
                    >
                      <div className="flex items-center justify-center w-8 h-8 bg-orange-500/20 text-orange-500 rounded-full text-sm font-medium flex-shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex-1 text-gray-200 text-sm pt-1">
                        {question}
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          type="button"
                          onClick={() => handleEditQuestion(index)}
                          className="text-orange-500 hover:text-orange-400 transition-colors"
                          title="Edit question"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                            <path d="m15 5 4 4"/>
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteQuestion(index)}
                          className="text-gray-400 hover:text-gray-300 transition-colors"
                          title="Delete question"
                        >
                          <Trash size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="border-t border-gray-700 p-6 flex justify-between items-center">
              <p className="text-sm text-gray-400">
                These questions will be used during the AI-powered interview
              </p>
              <button
                type="button"
                onClick={() => setShowQuestionsModal(false)}
                className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-md text-sm transition-colors font-normal"
              >
                Save & Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
