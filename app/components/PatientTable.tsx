"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  Filter,
  MoreVertical,
  Calendar,
  User,
  Eye,
  Edit,
  Trash2,
} from "lucide-react";

interface Patient {
  id: number;
  name: string;
  age: number;
  email: string;
  phone: string;
  lastVisit: string;
  status: "active" | "inactive" | "new";
  condition: string;
}

interface PatientTableProps {
  patients: Patient[];
  onEdit?: (patient: Patient) => void;
  onDelete?: (patientId: number) => void;
  onAdd?: () => void;
}

export default function PatientTable({
  patients,
  onEdit,
  onDelete,
  onAdd,
}: PatientTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [ageFilter, setAgeFilter] = useState<string>("all");

  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      const matchesSearch =
        patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.condition.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || patient.status === statusFilter;

      let matchesAge = true;
      if (ageFilter === "0-18") {
        matchesAge = patient.age <= 18;
      } else if (ageFilter === "19-40") {
        matchesAge = patient.age >= 19 && patient.age <= 40;
      } else if (ageFilter === "41-65") {
        matchesAge = patient.age >= 41 && patient.age <= 65;
      } else if (ageFilter === "65+") {
        matchesAge = patient.age > 65;
      }

      return matchesSearch && matchesStatus && matchesAge;
    });
  }, [patients, searchTerm, statusFilter, ageFilter]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border-green-200";
      case "inactive":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "new":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return "";
      case "inactive":
        return "";
      case "new":
        return "";
      default:
        return "";
    }
  };

  const handleDeleteClick = (patientId: number, patientName: string) => {
    if (
      window.confirm(
        `Are you sure you want to delete ${patientName}? This action cannot be undone.`,
      )
    ) {
      onDelete?.(patientId);
    }
  };

  return (
    <div className="p-4 sm:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Patient Directory
            </h1>
            <p className="text-gray-600 mt-2 text-lg">
              Manage and search patient records
            </p>
          </div>
          <button
            onClick={onAdd}
            className="gradient-bg text-white px-6 py-3 rounded-2xl font-semibold hover-scale card-shadow flex items-center space-x-2"
          >
            <User className="w-5 h-5" />
            <span>Add New Patient</span>
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl border border-gray-200/60 p-6 mb-6 card-shadow">
        <div className="flex flex-col xl:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search patients by name, email, or condition..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 border border-gray-200/60 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 bg-gray-50/50"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Status Filter */}
            <div className="flex items-center space-x-3">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3.5 border border-gray-200/60 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 bg-gray-50/50"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="new">New</option>
              </select>
            </div>

            {/* Age Filter */}
            <div className="flex items-center space-x-3">
              <User className="w-5 h-5 text-gray-400" />
              <select
                value={ageFilter}
                onChange={(e) => setAgeFilter(e.target.value)}
                className="px-4 py-3.5 border border-gray-200/60 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 bg-gray-50/50"
              >
                <option value="all">All Ages</option>
                <option value="0-18">0-18</option>
                <option value="19-40">19-40</option>
                <option value="41-65">41-65</option>
                <option value="65+">65+</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-gray-600">
          Showing{" "}
          <span className="font-semibold text-gray-900">
            {filteredPatients.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-900">{patients.length}</span>{" "}
          patients
        </p>
        <div className="flex items-center space-x-2">
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-gray-200/60 rounded-2xl">
        <table className="w-full">
          <thead className="bg-gray-50/50 border-b border-gray-200/60">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Patient
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Contact
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Last Visit
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Condition
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200/40">
            {filteredPatients.map((patient) => (
              <tr
                key={patient.id}
                className="hover:bg-gray-50/50 transition-all duration-200 hover-scale"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center text-white font-bold text-sm">
                      {patient.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {patient.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        Age: {patient.age}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm text-gray-900 font-medium">
                      {patient.email}
                    </p>
                    <p className="text-sm text-gray-500">{patient.phone}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center text-sm text-gray-900">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                    {patient.lastVisit}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">
                      {getStatusIcon(patient.status)}
                    </span>
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                        patient.status,
                      )}`}
                    >
                      {patient.status.charAt(0).toUpperCase() +
                        patient.status.slice(1)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-900 font-medium">
                    {patient.condition}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group">
                      <Eye className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    </button>
                    <button
                      onClick={() => onEdit?.(patient)}
                      className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors group"
                    >
                      <Edit className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    </button>
                    <button
                      onClick={() =>
                        handleDeleteClick(patient.id, patient.name)
                      }
                      className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors group"
                    >
                      <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {filteredPatients.length === 0 && (
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <User className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No patients found
          </h3>
          <p className="text-gray-600 max-w-md mx-auto">
            Try adjusting your search or filter criteria, or add a new patient
            to get started.
          </p>
        </div>
      )}
    </div>
  );
}
