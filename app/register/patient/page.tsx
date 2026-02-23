'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, User, UserPlus } from 'lucide-react'
import { registerUser, setSession } from '@/app/lib/auth'

export default function PatientRegisterPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!email.trim()) {
      setError('Please enter your email.')
      return
    }

    if (!password) {
      setError('Please enter a password.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try {
      const user = registerUser({
        role: 'patient',
        name: name.trim() || 'Patient',
        email: email.trim(),
        password,
      })

      setSession({
        role: user.role,
        name: user.name,
        email: user.email,
        createdAt: Date.now(),
      })

      router.push('/client/appointments')
    } catch (err: any) {
      if (err?.message === 'USER_EXISTS') {
        setError('An account with this email already exists.')
      } else {
        setError('Registration failed. Please try again.')
      }
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-blue-50 via-slate-50 to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-teal-400/20 blur-3xl" />

      <div className="min-h-screen relative flex items-center justify-center p-6">
        <div className="w-full max-w-4xl bg-white/90 backdrop-blur-sm rounded-3xl border border-gray-200/60 card-shadow overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <div className="p-8 border-b md:border-b-0 md:border-r border-gray-200/60">
            <Link
              href="/register"
              className="text-sm text-gray-600 hover:text-gray-900 inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Link>

            <div className="mt-8">
              <div className="w-12 h-12 rounded-2xl gradient-bg flex items-center justify-center shadow-lg">
                <User className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mt-5">Patient / Client</h1>
              <p className="text-gray-600 mt-2 leading-relaxed">
                Create an account to book appointments and manage your visits.
              </p>

              <div className="mt-6 text-sm text-gray-600">
                Already have an account?{' '}
                <Link href="/login/patient" className="text-blue-600 font-semibold hover:underline">
                  Sign in
                </Link>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div>
              <div className="text-sm text-gray-500">Get started</div>
              <div className="text-xl font-semibold text-gray-900">Create account</div>
            </div>

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Juan Dela Cruz"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="patient@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                <input
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  type="password"
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full gradient-bg text-white px-6 py-3 rounded-2xl font-semibold hover-scale card-shadow flex items-center justify-center gap-2"
              >
                <UserPlus className="w-5 h-5" />
                Create account
              </button>

              <div className="text-xs text-gray-500">Mock registration only. Saved on this device.</div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
