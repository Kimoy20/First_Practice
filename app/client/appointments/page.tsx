'use client'

import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Calendar, Clock, LogOut, Plus, Stethoscope } from 'lucide-react'
import { clearSession, getSession } from '@/app/lib/auth'

type BookedAppointment = {
  id: string
  patientName: string
  patientEmail: string
  date: string // YYYY-MM-DD
  time: string // HH:mm
  reason: string
  createdAt: number
}

const APPTS_STORAGE_KEY = 'mpm_client_appointments_v1'

function toISODate(d: Date) {
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

function makeId() {
  return `${Date.now()}_${Math.random().toString(16).slice(2)}`
}

export default function ClientAppointmentsPage() {
  const router = useRouter()
  const [ready, setReady] = useState(false)

  const [selectedDate, setSelectedDate] = useState(() => toISODate(new Date()))
  const [selectedTime, setSelectedTime] = useState('')
  const [reason, setReason] = useState('')
  const [booked, setBooked] = useState<BookedAppointment[]>([])

  useEffect(() => {
    const session = getSession()
    if (!session || session.role !== 'patient') {
      router.replace('/login/patient')
      return
    }

    try {
      const raw = window.localStorage.getItem(APPTS_STORAGE_KEY)
      if (raw) setBooked(JSON.parse(raw) as BookedAppointment[])
    } catch {
      // ignore
    }

    setReady(true)
  }, [router])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(APPTS_STORAGE_KEY, JSON.stringify(booked))
    } catch {
      // ignore
    }
  }, [booked, ready])

  const session = useMemo(() => getSession(), [ready])

  const timeSlots = useMemo(() => {
    // Simple mock availability
    const base = ['09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '14:30', '15:00', '15:30', '16:00']
    const alreadyBooked = new Set(booked.filter((b) => b.date === selectedDate).map((b) => b.time))
    return base.map((t) => ({ time: t, available: !alreadyBooked.has(t) }))
  }, [booked, selectedDate])

  const onBook = () => {
    if (!session || session.role !== 'patient') return
    if (!selectedDate || !selectedTime || !reason.trim()) return

    const appt: BookedAppointment = {
      id: makeId(),
      patientName: session.name,
      patientEmail: session.email,
      date: selectedDate,
      time: selectedTime,
      reason: reason.trim(),
      createdAt: Date.now(),
    }

    setBooked((prev) => [appt, ...prev])
    setSelectedTime('')
    setReason('')
  }

  const onLogout = () => {
    clearSession()
    router.push('/login')
  }

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: `rgb(var(--background))` }}>
        <div className="text-gray-600">Loading…</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: `rgb(var(--background))` }}>
      <header className="border-b border-gray-200/60 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl gradient-bg flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm text-gray-500">Patient Portal</div>
              <div className="text-lg font-semibold text-gray-900">Book an Appointment</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900">
              Back to Clinic Site
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl border border-gray-200/60 card-shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900">Choose a Schedule</h2>
          <p className="text-sm text-gray-600 mt-1">Pick a date and an available time slot.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value)
                    setSelectedTime('')
                  }}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
              <input
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Follow-up, check-up"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-gray-700">Available times</label>
              {selectedTime ? (
                <div className="text-xs text-gray-500 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" />
                  Selected: {selectedTime}
                </div>
              ) : (
                <div className="text-xs text-gray-500">Select a slot</div>
              )}
            </div>

            <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {timeSlots.map((slot) => (
                <button
                  key={slot.time}
                  type="button"
                  disabled={!slot.available}
                  onClick={() => setSelectedTime(slot.time)}
                  className={`px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
                    !slot.available
                      ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                      : selectedTime === slot.time
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onBook}
            disabled={!selectedDate || !selectedTime || !reason.trim()}
            className={`mt-6 w-full px-6 py-3 rounded-2xl font-semibold card-shadow flex items-center justify-center gap-2 ${
              !selectedDate || !selectedTime || !reason.trim()
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                : 'gradient-bg text-white hover-scale'
            }`}
          >
            <Plus className="w-5 h-5" />
            Book Appointment
          </button>

          <div className="text-xs text-gray-500 mt-3">
            This is a mock booking flow. It saves on this device only.
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-gray-200/60 card-shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900">Your Requests</h2>
          <p className="text-sm text-gray-600 mt-1">Recent bookings saved on this device.</p>

          <div className="mt-6 space-y-3">
            {booked.length === 0 ? (
              <div className="p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
                No appointment requests yet.
              </div>
            ) : (
              booked.slice(0, 8).map((b) => (
                <div key={b.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200/60">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold text-gray-900">{b.date} at {b.time}</div>
                    <div className="text-xs text-gray-500">{new Date(b.createdAt).toLocaleString()}</div>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">{b.reason}</div>
                  <div className="text-xs text-gray-500 mt-2">{b.patientName} • {b.patientEmail}</div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
