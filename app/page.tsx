"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getSession } from "@/app/lib/auth";
import {
  Users,
  Calendar,
  Clock,
  AlertCircle,
  TrendingUp,
  Activity,
  Wifi,
  WifiOff,
  ChevronRight,
  Eye,
  BarChart3,
  FileText,
  Bell,
} from "lucide-react";

export default function Dashboard() {
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<
    "connected" | "disconnected" | "connecting"
  >("connecting");
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [realTimeData, setRealTimeData] = useState({
    totalPatients: 1248,
    todayAppointments: 24,
    pendingLabResults: 8,
    criticalAlerts: 3,
  });
  const [selectedKpi, setSelectedKpi] = useState<string | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const session = getSession();

    if (!session) {
      router.replace("/login");
      return;
    }

    if (session.role === "patient") {
      router.replace("/client/appointments");
      return;
    }

    setAuthChecked(true);
  }, [router]);

  // Simulate real-time connection monitoring
  useEffect(() => {
    if (!authChecked) return;
    const checkConnection = () => {
      const isConnected = Math.random() > 0.1;
      setConnectionStatus(isConnected ? "connected" : "disconnected");
      if (isConnected) {
        setLastUpdate(new Date());
      }
    };

    checkConnection();
    const connectionInterval = setInterval(checkConnection, 5000);

    // Simulate real-time data updates
    const dataInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        setRealTimeData((prev) => ({
          totalPatients: prev.totalPatients + (Math.random() > 0.8 ? 1 : 0),
          todayAppointments: Math.max(
            0,
            prev.todayAppointments + (Math.random() > 0.5 ? 1 : -1),
          ),
          pendingLabResults: Math.max(
            0,
            prev.pendingLabResults + (Math.random() > 0.7 ? 1 : -1),
          ),
          criticalAlerts: Math.max(
            0,
            prev.criticalAlerts + (Math.random() > 0.9 ? 1 : -1),
          ),
        }));
        setLastUpdate(new Date());
      }
    }, 8000);

    return () => {
      clearInterval(connectionInterval);
      clearInterval(dataInterval);
    };
  }, [authChecked]);

  if (!authChecked) {
    return (
      <div className="p-4 sm:p-8">
        <div className="text-gray-600">Redirecting…</div>
      </div>
    );
  }

  const kpiData = [
    {
      id: "patients",
      title: "Total Patients",
      value: realTimeData.totalPatients.toLocaleString(),
      change: "+12%",
      trend: "up",
      icon: Users,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconBg: "bg-blue-500",
      detailIcon: Eye,
      description: "View all patient records",
    },
    {
      id: "appointments",
      title: "Today's Appointments",
      value: realTimeData.todayAppointments.toString(),
      change: "+3",
      trend: "up",
      icon: Calendar,
      color: "from-teal-500 to-teal-600",
      bgColor: "bg-teal-50",
      iconBg: "bg-teal-500",
      detailIcon: Calendar,
      description: "Manage appointment schedule",
    },
    {
      id: "labs",
      title: "Pending Lab Results",
      value: realTimeData.pendingLabResults.toString(),
      change: "-2",
      trend: "down",
      icon: Clock,
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      iconBg: "bg-orange-500",
      detailIcon: FileText,
      description: "Review lab results",
    },
    {
      id: "alerts",
      title: "Critical Alerts",
      value: realTimeData.criticalAlerts.toString(),
      change: "+1",
      trend: "up",
      icon: AlertCircle,
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
      iconBg: "bg-red-500",
      detailIcon: Bell,
      description: "View critical notifications",
    },
  ];

  const todayAppointments = [
    {
      id: 1,
      patientName: "Sarah Johnson",
      time: "09:00 AM",
      type: "Regular Checkup",
      status: "confirmed",
      duration: "30 min",
    },
    {
      id: 2,
      patientName: "Michael Chen",
      time: "09:30 AM",
      type: "Follow-up",
      status: "confirmed",
      duration: "30 min",
    },
    {
      id: 3,
      patientName: "Emily Davis",
      time: "10:00 AM",
      type: "Consultation",
      status: "pending",
      duration: "45 min",
    },
    {
      id: 4,
      patientName: "Robert Wilson",
      time: "10:30 AM",
      type: "Emergency",
      status: "confirmed",
      duration: "30 min",
    },
    {
      id: 5,
      patientName: "Lisa Anderson",
      time: "11:00 AM",
      type: "Regular Checkup",
      status: "confirmed",
      duration: "30 min",
    },
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      confirmed: "bg-green-100 text-green-800 border-green-200",
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      cancelled: "bg-red-100 text-red-800 border-red-200",
      completed: "bg-gray-100 text-gray-800 border-gray-200",
    };
    return styles[status as keyof typeof styles] || styles.pending;
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      "Regular Checkup": "",
      "Follow-up": "",
      Consultation: "",
      Emergency: "",
    };
    return icons[type as keyof typeof icons] || "";
  };

  const formatLastUpdate = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
    return date.toLocaleDateString();
  };

  const handleKpiClick = (kpiId: string) => {
    setSelectedKpi(kpiId);
    setShowDetails(true);
  };

  const getKpiDetails = (kpiId: string) => {
    switch (kpiId) {
      case "patients":
        return {
          title: "Patient Overview",
          stats: [
            { label: "New Patients (This Month)", value: "47", change: "+15%" },
            { label: "Active Patients", value: "1,124", change: "+8%" },
            { label: "Inactive Patients", value: "124", change: "-3%" },
            { label: "Average Age", value: "42.5", change: "+2.1" },
          ],
          recent: [
            { name: "John Smith", age: 45, date: "2024-01-15", status: "New" },
            {
              name: "Maria Garcia",
              age: 32,
              date: "2024-01-14",
              status: "Active",
            },
            {
              name: "David Lee",
              age: 58,
              date: "2024-01-13",
              status: "Active",
            },
          ],
        };
      case "appointments":
        return {
          title: "Appointment Schedule",
          stats: [
            { label: "Completed Today", value: "18", change: "+12%" },
            { label: "Upcoming", value: "24", change: "+3" },
            { label: "Cancelled", value: "2", change: "-1" },
            { label: "No-Show Rate", value: "5.2%", change: "-0.8%" },
          ],
          recent: todayAppointments.slice(0, 3),
        };
      case "labs":
        return {
          title: "Lab Results Status",
          stats: [
            { label: "Results Ready", value: "156", change: "+23" },
            { label: "Pending Review", value: "8", change: "-2" },
            { label: "Critical Results", value: "2", change: "0" },
            { label: "Average Turnaround", value: "2.3 days", change: "-0.5" },
          ],
          recent: [
            {
              patient: "Sarah Johnson",
              test: "CBC",
              date: "2024-01-15",
              status: "Ready",
            },
            {
              patient: "Michael Chen",
              test: "Lipid Panel",
              date: "2024-01-14",
              status: "Pending",
            },
            {
              patient: "Emily Davis",
              test: "HbA1c",
              date: "2024-01-13",
              status: "Critical",
            },
          ],
        };
      case "alerts":
        return {
          title: "Critical Alerts",
          stats: [
            { label: "Urgent", value: "1", change: "0" },
            { label: "High Priority", value: "2", change: "+1" },
            { label: "Medium Priority", value: "8", change: "+3" },
            { label: "Resolved Today", value: "12", change: "+4" },
          ],
          recent: [
            {
              patient: "Robert Wilson",
              alert: "Critical Lab Value",
              time: "10 min ago",
              priority: "Urgent",
            },
            {
              patient: "Lisa Anderson",
              alert: "Missed Appointment",
              time: "1 hour ago",
              priority: "High",
            },
            {
              patient: "James Brown",
              alert: "Prescription Refill Due",
              time: "2 hours ago",
              priority: "Medium",
            },
          ],
        };
      default:
        return { title: "", stats: [], recent: [] };
    }
  };

  const selectedKpiDetails = selectedKpi ? getKpiDetails(selectedKpi) : null;

  return (
    <div className="p-4 sm:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
              Dashboard
            </h1>
            <p className="text-gray-600 mt-2 text-lg">
              Welcome back! Here's your practice overview.
            </p>
          </div>
          <div
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl border transition-all duration-300 ${
              connectionStatus === "connected"
                ? "bg-green-50 border-green-200"
                : connectionStatus === "connecting"
                  ? "bg-yellow-50 border-yellow-200"
                  : "bg-red-50 border-red-200"
            }`}
          >
            {connectionStatus === "connected" ? (
              <Wifi className="w-5 h-5 text-green-600" />
            ) : connectionStatus === "connecting" ? (
              <Activity className="w-5 h-5 text-yellow-600 pulse-dot" />
            ) : (
              <WifiOff className="w-5 h-5 text-red-600" />
            )}
            <div className="text-left">
              <span
                className={`font-medium ${
                  connectionStatus === "connected"
                    ? "text-green-800"
                    : connectionStatus === "connecting"
                      ? "text-yellow-800"
                      : "text-red-800"
                }`}
              >
                {connectionStatus === "connected"
                  ? "Live Data"
                  : connectionStatus === "connecting"
                    ? "Connecting..."
                    : "Offline"}
              </span>
              <p className="text-xs text-gray-500">
                {connectionStatus === "connected"
                  ? `Updated ${formatLastUpdate(lastUpdate)}`
                  : "Reconnecting..."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          const DetailIcon = kpi.detailIcon;
          return (
            <div
              key={index}
              className={`group bg-white rounded-2xl p-6 border border-gray-200/60 hover-scale card-shadow slide-in cursor-pointer transition-all duration-200 ${
                selectedKpi === kpi.id
                  ? "ring-2 ring-blue-500 shadow-blue-500/25"
                  : ""
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => handleKpiClick(kpi.id)}
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-14 h-14 ${kpi.iconBg} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex items-center space-x-1">
                  {kpi.trend === "up" ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />
                  )}
                  <span
                    className={`text-sm font-semibold ${
                      kpi.trend === "up" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {kpi.change}
                  </span>
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1">
                  {kpi.value}
                </h3>
                <p className="text-sm text-gray-600 font-medium">{kpi.title}</p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-gray-500">{kpi.description}</span>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
              </div>
            </div>
          );
        })}
      </div>

      {/* KPI Details Modal */}
      {showDetails && selectedKpiDetails && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedKpiDetails.title}
                </h2>
                <button
                  onClick={() => setShowDetails(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-gray-500 rotate-180" />
                </button>
              </div>
            </div>

            <div className="p-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {selectedKpiDetails.stats.map((stat, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-4">
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xl font-bold text-gray-900">
                        {stat.value}
                      </p>
                      <span
                        className={`text-sm font-medium ${
                          stat.change.startsWith("+")
                            ? "text-green-600"
                            : stat.change.startsWith("-")
                              ? "text-red-600"
                              : "text-gray-600"
                        }`}
                      >
                        {stat.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Items */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Recent Activity
                </h3>
                <div className="space-y-3">
                  {selectedKpiDetails.recent.map((item: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <BarChart3 className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {"name" in item
                              ? item.name
                              : "patient" in item
                                ? item.patient
                                : "patient" in item
                                  ? item.patient
                                  : "N/A"}
                          </p>
                          <p className="text-sm text-gray-500">
                            {"age" in item
                              ? `Age: ${item.age}`
                              : "test" in item
                                ? item.test
                                : "alert" in item
                                  ? item.alert
                                  : "type" in item
                                    ? item.type
                                    : "N/A"}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-900">
                          {"date" in item
                            ? item.date
                            : "time" in item
                              ? item.time
                              : "time" in item
                                ? item.time
                                : "N/A"}
                        </p>
                        <p className="text-xs text-gray-500">
                          {"status" in item
                            ? item.status
                            : "priority" in item
                              ? item.priority
                              : "status" in item
                                ? item.status
                                : "N/A"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Today's Appointments */}
      <div
        className="bg-white rounded-2xl border border-gray-200/60 card-shadow slide-in"
        style={{ animationDelay: "400ms" }}
      >
        <div className="p-6 border-b border-gray-200/60">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Today's Schedule
              </h2>
              <p className="text-gray-600 mt-1">Your appointments for today</p>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Calendar className="w-4 h-4" />
              <span>
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-200/40">
          {todayAppointments.map((appointment, index) => (
            <div
              key={appointment.id}
              className={`p-6 hover:bg-gray-50/50 transition-all duration-200 hover-scale slide-in`}
              style={{ animationDelay: `${500 + index * 100}ms` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="text-2xl">
                    {getTypeIcon(appointment.type)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-lg">
                      {appointment.patientName}
                    </p>
                    <div className="flex items-center space-x-3 mt-1">
                      <span className="text-sm text-gray-600">
                        {appointment.type}
                      </span>
                      <span className="text-gray-400">•</span>
                      <span className="text-sm text-gray-500">
                        {appointment.duration}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="font-medium text-gray-900">
                      {appointment.time}
                    </p>
                    <p className="text-xs text-gray-500">Duration</p>
                  </div>
                  <span
                    className={`px-3 py-1.5 text-sm font-medium rounded-full border ${getStatusBadge(
                      appointment.status,
                    )}`}
                  >
                    {appointment.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button
          className="group bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl p-6 text-left hover-scale card-shadow slide-in"
          style={{ animationDelay: "1000ms" }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-lg mb-1">New Appointment</h3>
              <p className="text-blue-100 text-sm">Schedule patient visit</p>
            </div>
            <Calendar className="w-6 h-6 text-blue-200 group-hover:scale-110 transition-transform" />
          </div>
        </button>

        <button
          className="group bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-2xl p-6 text-left hover-scale card-shadow slide-in"
          style={{ animationDelay: "1100ms" }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-lg mb-1">Add Patient</h3>
              <p className="text-teal-100 text-sm">Register new patient</p>
            </div>
            <Users className="w-6 h-6 text-teal-200 group-hover:scale-110 transition-transform" />
          </div>
        </button>

        <button
          className="group bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-2xl p-6 text-left hover-scale card-shadow slide-in"
          style={{ animationDelay: "1200ms" }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-lg mb-1">Lab Results</h3>
              <p className="text-purple-100 text-sm">Review test results</p>
            </div>
            <Activity className="w-6 h-6 text-purple-200 group-hover:scale-110 transition-transform" />
          </div>
        </button>
      </div>
    </div>
  );
}
