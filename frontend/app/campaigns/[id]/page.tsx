"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  Phone,
  Voicemail,
  PhoneIncoming,
  Heart,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import DataTable from "../../components/DataTable";
import FilterBar from "../../components/FilterBar";
import Pagination from "../../components/Pagination";
import { getCandidatesByCampaign } from "../../api/candidate";

export default function CampaignDetails() {
  const params = useParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortKey, setSortKey] = useState("");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const {
    data: candidatesData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["candidates", params.id],
    queryFn: async () => {
      if (!params.id) {
        throw new Error("No campaign ID found");
      }

      console.log("Fetching candidates for campaign ID:", params.id);
      const response = await getCandidatesByCampaign(params.id as string);
      console.log("Raw API response:", response);
      console.log("Response type:", typeof response);
      console.log(
        "Response keys:",
        response ? Object.keys(response) : "null",
      );

      // Extract candidates array from possible response shapes
      const rawCandidates =
        response?.data?.candidates ??
        response?.candidates ??
        response?.data ??
        response;

      const candidatesArray = Array.isArray(rawCandidates)
        ? rawCandidates
        : [];
      console.log("Extracted candidates:", candidatesArray);
      console.log("Candidates count:", candidatesArray.length);

      if (candidatesArray.length > 0) {
        console.log("First candidate sample:", candidatesArray[0]);
      }

      // Map backend structure to frontend structure
      const mappedCandidates = candidatesArray.map((candidate: any) => {
        const latestInterview =
          candidate.interviews && candidate.interviews.length > 0
            ? candidate.interviews[candidate.interviews.length - 1]
            : null;

        // Use interview scheduledAt or fallback to candidate createdAt
        const timestamp = latestInterview?.scheduledAt || candidate.createdAt;
        const dateObj = timestamp ? new Date(timestamp) : null;

        return {
          id: candidate.id,
          name: candidate.name,
          email: candidate.email,
          phone: candidate.phone,
          resumeUrl: candidate.resumeUrl,
          timing: dateObj
            ? dateObj.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })
            : "N/A",
          date: dateObj
            ? dateObj.toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })
            : "N/A",
          interviewCount: candidate.interviews?.length || 0,
        };
      });

      console.log("Mapped candidates:", mappedCandidates);
      
      return {
        candidates: mappedCandidates,
        campaignName: response.campaignName || "Campaign Details",
      };
    },
    enabled: !!params.id,
    staleTime: 5 * 60 * 1000, // Data is fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });

  const candidates = candidatesData?.candidates || [];
  const campaignName = candidatesData?.campaignName || "Campaign Details";

  const stats = useMemo(
    () => [
      {
        label: "Total Candidates",
        value: candidates.length,
        color: "green" as const,
        icon: <Heart size={20} />,
      },
      {
        label: "With Resume",
        value: candidates.filter((c: any) => c.resumeUrl).length,
        color: "orange" as const,
        icon: <PhoneIncoming size={20} />,
      },
      {
        label: "With Phone",
        value: candidates.filter((c: any) => c.phone).length,
        color: "yellow" as const,
        icon: <Phone size={20} />,
      },
      {
        label: "With Interviews",
        value: candidates.filter((c: any) => c.interviewCount > 0).length,
        color: "red" as const,
        icon: <Voicemail size={20} />,
      },
    ],
    [candidates]
  );

  const columns = [
    { key: "name", label: "Candidate Name", sortable: true },
    { key: "email", label: "Email", sortable: true },
    { key: "phone", label: "Phone", sortable: true },
    { key: "resumeUrl", label: "Resume", sortable: false },
    { key: "timing", label: "Timing", sortable: true },
    { key: "date", label: "Date", sortable: true },
  ];

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const handleDateRangeChange = (start: Date | null, end: Date | null) => {
    setStartDate(start);
    setEndDate(end);
    // Apply your filtering logic here
    console.log("Date range:", start, end);
  };

  const totalPages = useMemo(
    () => Math.ceil(candidates.length / pageSize),
    [candidates.length, pageSize]
  );

  const errorMessage = error instanceof Error ? error.message : "Failed to fetch candidates";

  const colorClasses = {
    green: "text-green-500",
    orange: "text-orange-500",
    yellow: "text-yellow-500",
    red: "text-red-400",
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 sm:px-6 py-4 bg-[#1a1a1a] border-b border-gray-700 gap-3">
          <div className="flex items-center gap-3">
            <Link href="/campaigns">
              <button className="p-1.5 hover:bg-gray-700 rounded-md transition-colors">
                <ArrowLeft size={20} className="text-gray-400" />
              </button>
            </Link>
            <h1 className="text-xl font-medium text-gray-100">
              {campaignName}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm font-normal transition-colors">
              Reset
            </button>
            <button className="px-4 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-md text-sm font-normal transition-colors">
              Download Interested Candidates
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 p-4 sm:p-6">
          <div className="flex-1">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 mb-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 hover:bg-[#1f1f1f] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={colorClasses[stat.color]}>{stat.icon}</div>
                    <div>
                      <p
                        className={`text-sm font-normal ${colorClasses[stat.color]}`}
                      >
                        {stat.label}
                      </p>
                      <p className="text-2xl font-light text-gray-100">
                        {stat.value}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Filters */}
            <div className="mb-6">
              <FilterBar onDateRangeChange={handleDateRangeChange} />
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="text-center py-8 text-gray-400">
                Loading candidates...
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="bg-red-900/20 border border-red-500 rounded-lg p-4 mb-6">
                <p className="text-red-400 text-sm">{errorMessage}</p>
              </div>
            )}

            {/* Data Table */}
            {!isLoading && !error && (
              <>
                <DataTable
                  columns={columns}
                  data={candidates}
                  onSort={handleSort}
                  sortKey={sortKey}
                  sortDirection={sortDirection}
                  rowLinkPrefix={`/campaigns/${params.id}`}
                />

                {/* Pagination */}
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  pageSize={pageSize}
                  totalItems={candidates.length}
                  onPageChange={setCurrentPage}
                  onPageSizeChange={setPageSize}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
