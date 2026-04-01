"use client";

import { ChevronUp, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";

interface Column {
  key: string;
  label: string;
  sortable?: boolean;
}

interface DataTableProps {
  columns: Column[];
  data: any[];
  onSort?: (key: string) => void;
  sortKey?: string;
  sortDirection?: "asc" | "desc";
  onRowClick?: (row: any) => void;
  rowLinkPrefix?: string;
}

export default function DataTable({
  columns,
  data,
  onSort,
  sortKey,
  sortDirection,
  onRowClick,
  rowLinkPrefix,
}: DataTableProps) {
  const router = useRouter();

  const handleRowClick = (row: any) => {
    if (rowLinkPrefix) {
      router.push(`${rowLinkPrefix}/${row.id}`);
    }
    onRowClick?.(row);
  };
  const getStatusColor = (status: string) => {
    switch (status) {
      case "running":
        return "text-orange-500";
      case "completed":
        return "text-green-500";
      case "paused":
        return "text-yellow-500";
      case "paused_no_credit":
        return "text-red-400";
      default:
        return "text-gray-400";
    }
  };

  const formatStatus = (status: string) => {
    return status
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="text-left px-4 py-3 text-sm font-normal text-gray-300"
                >
                  <button
                    className="flex items-center gap-1 hover:text-gray-100 transition-colors"
                    onClick={() => column.sortable && onSort?.(column.key)}
                  >
                    {column.label}
                    {column.sortable && sortKey === column.key && (
                      <span className="text-orange-500">
                        {sortDirection === "asc" ? (
                          <ChevronUp size={14} />
                        ) : (
                          <ChevronDown size={14} />
                        )}
                      </span>
                    )}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center py-12 text-gray-500 text-sm"
                >
                  No data available
                </td>
              </tr>
            ) : (
              data.map((row, index) => (
                <tr
                  key={row.id || index}
                  className="border-b border-gray-800 hover:bg-[#1f1f1f] transition-colors cursor-pointer"
                  onClick={() => handleRowClick(row)}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="px-4 py-3 text-sm text-gray-300 font-light"
                    >
                      {column.key === "status" ? (
                        <span className={getStatusColor(row[column.key])}>
                          {formatStatus(row[column.key])}
                        </span>
                      ) : column.key === "cost" ? (
                        `$${Number(row[column.key]).toFixed(2)}`
                      ) : column.key === "contactDetails" ? (
                        <div className="flex flex-col gap-1">
                          <div>{row[column.key]?.phone}</div>
                          <div className="text-gray-400">{row[column.key]?.email}</div>
                        </div>
                      ) : column.key === "resumeUrl" ? (
                        row[column.key] ? (
                          <a
                            href={row[column.key]}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-orange-500 hover:text-orange-400 underline"
                            onClick={(e) => e.stopPropagation()}
                          >
                            View Resume
                          </a>
                        ) : (
                          <span className="text-gray-500">No Resume</span>
                        )
                      ) : (
                        row[column.key]
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
