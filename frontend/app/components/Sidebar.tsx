"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Briefcase, FileText, Settings, User, Sun, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const sidebarItems = [
  { icon: Home, path: "/dashboard", label: "Home" },
  { icon: Briefcase, path: "/campaigns", label: "Campaigns" },
  { icon: FileText, path: "/resume", label: "Resume" },
  { icon: Settings, path: "/settings", label: "Settings" },
  { icon: User, path: "/profile", label: "Profile" },
  { icon: Sun, path: "/theme", label: "Theme" },
];

const Sidebar = () => {
  const pathname = usePathname();
  const { logout, isAuthenticated, user } = useAuth();

  // Don't show sidebar on login page
  if (pathname === "/login" || !isAuthenticated) {
    return null;
  }

  return (
    <div className="fixed left-0 top-0 h-screen w-14 bg-[#1a1a1a] border-r border-gray-700 flex flex-col items-center py-4 z-50">
      {/* Logo */}
      <div className="mb-8">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
          <span className="text-white text-base">🎯</span>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 flex flex-col gap-1 w-full px-2">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`
                relative group flex items-center justify-center w-full h-10 rounded-md
                transition-colors duration-150
                ${
                  isActive
                    ? "bg-gray-800 text-gray-50"
                    : "text-gray-300 hover:text-gray-300 hover:bg-gray-800/50"
                }
              `}
              title={item.label}
            >
              <Icon size={18} strokeWidth={1.5} />

              {/* Tooltip */}
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-gray-200 text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity border border-gray-700">
                {item.label}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* User Profile at Bottom */}
      <div className="mt-auto flex flex-col gap-2 items-center">
        <button
          onClick={logout}
          className="group flex items-center justify-center w-10 h-10 rounded-md text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition-colors relative"
          title="Logout"
        >
          <LogOut size={18} strokeWidth={1.5} />
          
          {/* Tooltip */}
          <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-gray-200 text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity border border-gray-700">
            Logout
          </div>
        </button>
        
        <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-normal text-xs cursor-pointer hover:ring-2 ring-orange-400 transition-all">
          {user?.email?.slice(0, 2).toUpperCase() || "AG"}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
