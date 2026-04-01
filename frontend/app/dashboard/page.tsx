"use client";

import {
  Users,
  Briefcase,
  UserCheck,
  Brain,
  Calendar,
  Upload,
  Bell,
  BarChart3,
  Globe,
  Calendar as CalendarIcon,
  Plus,
} from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  const stats = [
    {
      icon: Users,
      label: "Total Applicants",
      value: "0",
      subtitle: "in your talent pool",
      badge: "Empty",
      badgeColor: "bg-gray-800 text-gray-400",
      iconBg: "bg-blue-500/10 text-blue-400",
    },
    {
      icon: Briefcase,
      label: "Open Jobs",
      value: "0",
      subtitle: "actively hiring",
      badge: "Inactive",
      badgeColor: "bg-gray-800 text-gray-400",
      iconBg: "bg-cyan-500/10 text-cyan-400",
    },
    {
      icon: UserCheck,
      label: "Total Candidates",
      value: "0",
      subtitle: "in the pipeline",
      badge: "Processing",
      badgeColor: "bg-gray-800 text-gray-400",
      iconBg: "bg-orange-500/10 text-orange-400",
    },
    {
      icon: Brain,
      label: "Total AI Interview Count",
      value: "0",
      subtitle: "completed interviews",
      badge: "Tracking",
      badgeColor: "bg-gray-800 text-gray-400",
      iconBg: "bg-purple-500/10 text-purple-400",
    },
  ];

  const steps = [
    {
      icon: Calendar,
      title: "Create & Publish Jobs",
      description:
        "Create job postings and publish them to start attracting candidates.",
      tags: ["#Posting", "#Publish"],
      iconBg: "bg-cyan-500/10 border border-cyan-500/20 text-cyan-400",
    },
    {
      icon: Upload,
      title: "Sync Applicants",
      description:
        "Import or sync candidate data from your ATS to build your talent pool.",
      tags: ["#Pdf", "#Csv"],
      iconBg: "bg-blue-500/10 border border-blue-500/20 text-blue-400",
    },
    {
      icon: Brain,
      title: "AI Interviews",
      description:
        "Invite candidates to complete AI-powered interviews for initial screening.",
      tags: ["#Screening", "#AI"],
      iconBg: "bg-purple-500/10 border border-purple-500/20 text-purple-400",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 sm:px-6 py-4 bg-[#1a1a1a] border-b border-gray-700 gap-3">
          <h1 className="text-xl font-medium text-gray-100">Dashboard</h1>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            
            <Link href="/create-campaigns">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-md text-sm font-normal transition-colors cursor-pointer">
                <Plus size={16} />
                <span>New Campaign</span>
              </button>
            </Link>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 p-4 sm:p-6">
          {/* Main Content */}
          <div className="flex-1">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 hover:bg-[#1f1f1f] transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className={`${stat.iconBg} p-2 rounded-md`}>
                        <Icon size={18} />
                      </div>
                      <span
                        className={`${stat.badgeColor} text-xs px-2 py-0.5 rounded font-normal`}
                      >
                        {stat.badge}
                      </span>
                    </div>
                    <h3 className="text-xs text-gray-400 mb-1 font-normal">
                      {stat.label}
                    </h3>
                    <div className="text-2xl font-light text-gray-100 mb-0.5">
                      {stat.value}
                    </div>
                    <p className="text-xs text-gray-500 font-light">
                      {stat.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Hiring Process Steps */}
            <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-6 sm:p-8">
              <h2 className="text-base sm:text-lg font-normal text-gray-100 mb-6 sm:mb-8">
                Follow these steps to streamline your hiring process:
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div key={index} className="relative">
                      {/* Connecting Line */}
                      {index < steps.length - 1 && (
                        <div className="hidden md:block absolute top-10 left-[calc(100%+0px)] w-8 h-px bg-gray-700 z-0" />
                      )}

                      <div className="relative z-10">
                        <div
                          className={`${step.iconBg} w-14 h-14 rounded-full flex items-center justify-center mb-4 mx-auto`}
                        >
                          <Icon size={22} />
                        </div>

                        <h3 className="text-sm sm:text-base font-medium text-gray-100 mb-2 text-center">
                          {step.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-400 mb-3 text-center font-light leading-relaxed">
                          {step.description}
                        </p>

                        <div className="flex gap-2 justify-center flex-wrap">
                          {step.tags.map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className="bg-gray-800 border border-gray-700 text-xs px-2.5 py-1 rounded-full text-gray-400 font-normal"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Notifications Sidebar */}
          <div className="w-full lg:w-80 bg-[#1a1a1a] border border-gray-700 rounded-lg p-5">
            <div className="flex items-center gap-2 mb-5">
              <Bell size={18} className="text-gray-300" />
              <h2 className="text-base font-medium text-gray-100">
                Notifications
              </h2>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-5">
              <button className="flex items-center gap-1.5 bg-gray-800 px-3 py-1.5 rounded-md text-xs font-normal text-gray-300">
                <span>📹</span>
                <span>Interviews</span>
                <span className="bg-gray-700 px-1.5 py-0.5 rounded text-xs">
                  (0)
                </span>
              </button>
              <button className="flex items-center gap-1.5 bg-transparent border border-gray-700 px-3 py-1.5 rounded-md text-xs font-normal text-gray-400 hover:bg-gray-800 transition-colors">
                <span>💬</span>
                <span>Mentions</span>
                <span className="bg-gray-800 px-1.5 py-0.5 rounded text-xs">
                  (0)
                </span>
              </button>
            </div>

            {/* Empty State */}
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-14 h-14 bg-gray-800 rounded-full flex items-center justify-center mb-3">
                <Bell size={20} className="text-gray-600" />
              </div>
              <p className="text-sm text-gray-500 font-light">
                No new notifications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
