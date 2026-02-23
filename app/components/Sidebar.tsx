"use client";

import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Settings,
  Stethoscope,
  Activity,
  ChevronDown,
  Wifi,
  WifiOff,
  CheckCircle,
  AlertCircle,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    href: "/",
    description: "Practice overview",
  },
  {
    icon: Users,
    label: "Patients",
    href: "/patients",
    description: "Patient directory",
  },
  {
    icon: Calendar,
    label: "Appointments",
    href: "/appointments",
    description: "Schedule management",
  },
  {
    icon: FileText,
    label: "Medical Records",
    href: "/records",
    description: "Patient records",
  },
  {
    icon: Settings,
    label: "Settings",
    href: "/settings",
    description: "System settings",
  },
];

interface ServiceStatus {
  name: string;
  status: "operational" | "degraded" | "down";
  lastCheck: Date;
}

export default function Sidebar({
  forceExpanded,
  hideToggle,
  onNavigate,
}: {
  forceExpanded?: boolean;
  hideToggle?: boolean;
  onNavigate?: () => void;
} = {}) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(true);
  const [systemStatus, setSystemStatus] = useState<
    "operational" | "degraded" | "down"
  >("operational");
  const [services, setServices] = useState<ServiceStatus[]>([
    { name: "Database", status: "operational", lastCheck: new Date() },
    { name: "API Server", status: "operational", lastCheck: new Date() },
    {
      name: "Appointment System",
      status: "operational",
      lastCheck: new Date(),
    },
    { name: "Patient Records", status: "operational", lastCheck: new Date() },
  ]);

  // Monitor system status
  useEffect(() => {
    const checkSystemStatus = () => {
      // Simulate system health check
      const random = Math.random();
      let newStatus: "operational" | "degraded" | "down" = "operational";

      if (random > 0.95) {
        newStatus = "down";
      } else if (random > 0.85) {
        newStatus = "degraded";
      }

      setSystemStatus(newStatus);

      // Update individual services
      setServices((prevServices) =>
        prevServices.map((service) => {
          const serviceRandom = Math.random();
          let serviceStatus: "operational" | "degraded" | "down" =
            "operational";

          if (serviceRandom > 0.98) {
            serviceStatus = "down";
          } else if (serviceRandom > 0.92) {
            serviceStatus = "degraded";
          }

          return {
            ...service,
            status: serviceStatus,
            lastCheck: new Date(),
          };
        }),
      );
    };

    // Initial check
    checkSystemStatus();

    // Check every 10 seconds
    const interval = setInterval(checkSystemStatus, 10000);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "degraded":
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      case "down":
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <CheckCircle className="w-4 h-4 text-green-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "text-green-800 bg-green-50 border-green-200";
      case "degraded":
        return "text-yellow-800 bg-yellow-50 border-yellow-200";
      case "down":
        return "text-red-800 bg-red-50 border-red-200";
      default:
        return "text-green-800 bg-green-50 border-green-200";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "operational":
        return "System Active";
      case "degraded":
        return "System Degraded";
      case "down":
        return "System Offline";
      default:
        return "System Active";
    }
  };

  const getStatusDescription = (status: string) => {
    const operationalCount = services.filter(
      (s) => s.status === "operational",
    ).length;
    switch (status) {
      case "operational":
        return `${operationalCount}/${services.length} services operational`;
      case "degraded":
        return "Some services experiencing issues";
      case "down":
        return "Critical services unavailable";
      default:
        return `${operationalCount}/${services.length} services operational`;
    }
  };

  const formatLastCheck = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  return (
    <div
      className={`bg-white border-r border-gray-200/60 transition-all duration-300 ${(forceExpanded ?? expanded) ? "w-72" : "w-20"}`}
    >
      {/* Header */}
      <div className="p-6 border-b border-gray-200/60">
        <div className="flex items-center justify-between">
          <div
            className={`flex items-center space-x-3 ${!(forceExpanded ?? expanded) && "justify-center"}`}
          >
            <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center shadow-lg">
              <Stethoscope className="w-7 h-7 text-white" />
            </div>
            {(forceExpanded ?? expanded) && (
              <div className="slide-in">
                <h1 className="text-xl font-bold text-gray-900">MediCare</h1>
                <p className="text-xs text-gray-500 font-medium">
                  Practice Management
                </p>
              </div>
            )}
          </div>
          {!hideToggle && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronDown
                className={`w-4 h-4 text-gray-500 transition-transform ${!(forceExpanded ?? expanded) && "rotate-180"}`}
              />
            </button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`group flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "gradient-bg text-white shadow-lg shadow-blue-500/25"
                    : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                } ${!(forceExpanded ?? expanded) ? "justify-center" : ""}`}
              >
                <Icon
                  className={`w-5 h-5 ${isActive ? "text-white" : "text-gray-500 group-hover:text-gray-700"}`}
                />
                {(forceExpanded ?? expanded) && (
                  <div className="ml-3">
                    <div className="text-sm font-medium">{item.label}</div>
                    <div
                      className={`text-xs ${isActive ? "text-white/80" : "text-gray-500"}`}
                    >
                      {item.description}
                    </div>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Compact System Status Footer */}
      {(forceExpanded ?? expanded) && (
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-gray-200/60">
          <div
            className={`p-2 rounded-lg border transition-all duration-300 ${getStatusColor(systemStatus)}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {getStatusIcon(systemStatus)}
                {(forceExpanded ?? expanded) && (
                  <div>
                    <p className="text-xs font-medium">
                      {getStatusText(systemStatus)}
                    </p>
                    <p className="text-xs opacity-75">
                      {getStatusDescription(systemStatus)}
                    </p>
                  </div>
                )}
              </div>
              {systemStatus === "operational" ? (
                <Wifi className="w-3 h-3" />
              ) : systemStatus === "degraded" ? (
                <AlertCircle className="w-3 h-3" />
              ) : (
                <WifiOff className="w-3 h-3" />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
