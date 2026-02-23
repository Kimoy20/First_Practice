"use client";

import Link from "next/link";
import { Stethoscope, User } from "lucide-react";

export default function LoginLandingPage() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-blue-50 via-slate-50 to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-teal-400/20 blur-3xl" />
      <div className="min-h-screen relative flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
          <div className="mb-8 text-center">
            <div className="inline-flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl gradient-bg flex items-center justify-center shadow-lg">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-lg font-bold text-gray-900 leading-tight">
                  MediCare
                </div>
                <div className="text-xs text-gray-500 font-medium">
                  Practice Management
                </div>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mt-6">Sign in</h1>
            <p className="text-gray-600 mt-2">
              Choose how you want to access the system
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-gray-200/60 card-shadow overflow-hidden">
            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Link
                  href="/login/patient"
                  className="group relative rounded-2xl border border-gray-200/60 p-6 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-2xl gradient-bg flex items-center justify-center mb-4 shadow-sm">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        Patient / Client
                      </h2>
                      <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                        Book an appointment, choose a schedule, and manage your
                        visits.
                      </p>
                    </div>
                    <div className="text-sm font-semibold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                      Continue
                    </div>
                  </div>
                </Link>

                <Link
                  href="/login/doctor"
                  className="group relative rounded-2xl border border-gray-200/60 p-6 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-2xl gradient-bg flex items-center justify-center mb-4 shadow-sm">
                        <Stethoscope className="w-6 h-6 text-white" />
                      </div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        Doctor
                      </h2>
                      <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                        Access the dashboard, patients, records, and schedule
                        management.
                      </p>
                    </div>
                    <div className="text-sm font-semibold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                      Continue
                    </div>
                  </div>
                </Link>
              </div>

              <div className="mt-6 text-center text-xs text-gray-500">
                Mock login (no backend yet).
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
