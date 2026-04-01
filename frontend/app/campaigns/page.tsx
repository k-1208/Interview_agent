"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  Plus,
  CheckCircle,
  PlayCircle,
  PauseCircle,
  CreditCard,
} from "lucide-react";
import Link from "next/link";
import DataTable from "../components/DataTable";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";
import { useAuth } from "../context/AuthContext";
import { getAllCampaigns } from "../api/campaign";

export default function Campaigns() {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortKey, setSortKey] = useState("");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const {
    data: campaigns = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["campaigns", user?.id],
    queryFn: async () => {
      if (!user?.id) {
        throw new Error("No user ID found");
      }

      console.log("Fetching campaigns for recruiterId:", user.id);
      const response = await getAllCampaigns(user.id);
      console.log("Raw API response:", response);

      const campaignsData = response.data || [];
      console.log("Campaigns data:", campaignsData);

      const mappedCampaigns = campaignsData.map((campaign: any) => ({
        id: campaign.id,
        name: campaign.campaignName,
        userName: campaign.recruiterName || user.email || "N/A",
        jobTitle: campaign.jobTitle,
        client: campaign.clientName || "N/A",
        location: campaign.location,
        candidateCount: campaign._count?.candidates || 0,
        cost: campaign.totalCost || 0,
        status: campaign.status || "running",
        interactions: campaign.totalInteractions || 0,
      }));

      console.log("Mapped campaigns:", mappedCampaigns);
      return mappedCampaigns;
    },
    enabled: !!user?.id,
    staleTime: 5 * 60 * 1000, // Data is fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });

  const stats = useMemo(
    () => [
      {
        label: "Completed",
        value: campaigns.filter((c: any) => c.status === "completed").length,
        color: "green" as const,
        icon: <CheckCircle size={20} />,
      },
      {
        label: "Running",
        value: campaigns.filter((c: any) => c.status === "running").length,
        color: "orange" as const,
        icon: <PlayCircle size={20} />,
      },
      {
        label: "Paused",
        value: campaigns.filter((c: any) => c.status === "paused").length,
        color: "yellow" as const,
        icon: <PauseCircle size={20} />,
      },
      {
        label: "Paused (No Credit)",
        value: campaigns.filter((c: any) => c.status === "paused_no_credit").length,
        color: "red" as const,
        icon: <CreditCard size={20} />,
      },
    ],
    [campaigns]
  );

  const columns = [
    { key: "name", label: "Name", sortable: true },
    { key: "userName", label: "User Name", sortable: true },
    { key: "jobTitle", label: "Job Title", sortable: true },
    { key: "client", label: "Client", sortable: true },
    { key: "location", label: "Location", sortable: true },
    { key: "candidateCount", label: "Cand#", sortable: true },
    { key: "cost", label: "Cost ($)", sortable: true },
    { key: "status", label: "Status", sortable: true },
    { key: "interactions", label: "Interactions", sortable: true },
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
    () => Math.ceil(campaigns.length / pageSize),
    [campaigns.length, pageSize]
  );

  const errorMessage = error instanceof Error ? error.message : "Failed to fetch campaigns";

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
          <h1 className="text-xl font-medium text-gray-100">Campaigns</h1>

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
                Loading campaigns...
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
                  data={campaigns}
                  onSort={handleSort}
                  sortKey={sortKey}
                  sortDirection={sortDirection}
                  rowLinkPrefix="/campaigns"
                />

                {/* Pagination */}
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  pageSize={pageSize}
                  totalItems={campaigns.length}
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
