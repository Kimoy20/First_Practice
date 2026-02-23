'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { mockPatients } from '../../../data/mockData'
import { 
  User, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin, 
  AlertTriangle,
  FileText,
  Pill,
  Clock
} from 'lucide-react'

export default function PatientProfilePage() {
  const params = useParams()
  const patientId = parseInt(params.id as string)
  
  const patient = mockPatients.find(p => p.id === patientId)
  
  if (!patient) {
    return (
      <div className="p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Patient Not Found</h1>
          <p className="text-gray-600 mt-2">The patient you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 bg-medical-blue rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{patient.name}</h1>
            <p className="text-gray-600">Patient ID: {patient.id}</p>
            <div className="flex items-center space-x-4 mt-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                patient.status === 'active' ? 'bg-green-100 text-green-800' :
                patient.status === 'new' ? 'bg-blue-100 text-blue-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
              </span>
              <span className="text-sm text-gray-500">Age: {patient.age}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Information */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-sm font-medium text-gray-900">{patient.email}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="text-sm font-medium text-gray-900">{patient.phone}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="text-sm font-medium text-gray-900">{patient.address}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Last Visit</p>
                  <p className="text-sm font-medium text-gray-900">{patient.lastVisit}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Emergency Contact</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="text-sm font-medium text-gray-900">{patient.emergencyContact.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Relationship</p>
                <p className="text-sm font-medium text-gray-900">{patient.emergencyContact.relationship}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="text-sm font-medium text-gray-900">{patient.emergencyContact.phone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Medical Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Current Condition */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Current Condition</h2>
            <div className="flex items-center space-x-3">
              <FileText className="w-5 h-5 text-medical-blue" />
              <p className="text-gray-900 font-medium">{patient.condition}</p>
            </div>
          </div>

          {/* Medical History */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Medical History</h2>
            
            {/* Chronic Conditions */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                <AlertTriangle className="w-4 h-4 mr-2 text-orange-500" />
                Chronic Conditions
              </h3>
              {patient.medicalHistory.chronicConditions.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {patient.medicalHistory.chronicConditions.map((condition, index) => (
                    <span key={index} className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">
                      {condition}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">None recorded</p>
              )}
            </div>

            {/* Allergies */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                <AlertTriangle className="w-4 h-4 mr-2 text-red-500" />
                Allergies
              </h3>
              {patient.medicalHistory.allergies.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {patient.medicalHistory.allergies.map((allergy, index) => (
                    <span key={index} className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">
                      {allergy}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">No known allergies</p>
              )}
            </div>

            {/* Current Medications */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                <Pill className="w-4 h-4 mr-2 text-blue-500" />
                Current Medications
              </h3>
              {patient.medicalHistory.medications.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {patient.medicalHistory.medications.map((medication, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {medication}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">No current medications</p>
              )}
            </div>
          </div>

          {/* Recent Visits Timeline */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Visits Timeline</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-medical-blue rounded-full mt-2"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-gray-900">Regular Checkup</p>
                    <span className="text-sm text-gray-500 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {patient.lastVisit}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">Routine examination and blood pressure monitoring</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-gray-300 rounded-full mt-2"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-gray-900">Follow-up Consultation</p>
                    <span className="text-sm text-gray-500 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      2024-01-15
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">Review of treatment progress and medication adjustment</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-gray-300 rounded-full mt-2"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-gray-900">Initial Consultation</p>
                    <span className="text-sm text-gray-500 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      2023-12-01
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">First visit - comprehensive medical evaluation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
