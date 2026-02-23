'use client'

import React, { useState } from 'react'
import { FileText, Search, Filter, Download, Eye, Edit, Plus, Calendar, User, AlertTriangle } from 'lucide-react'

interface MedicalRecord {
  id: number
  patientName: string
  recordType: string
  date: string
  doctor: string
  diagnosis: string
  treatment: string
  medications: string[]
  notes: string
  attachments: string[]
  status: 'active' | 'archived' | 'pending'
}

const mockRecords: MedicalRecord[] = [
  {
    id: 1,
    patientName: 'Sarah Johnson',
    recordType: 'Annual Physical',
    date: '2024-01-15',
    doctor: 'Dr. Michael Chen',
    diagnosis: 'Healthy, normal blood pressure',
    treatment: 'Routine checkup completed',
    medications: ['Vitamin D3', 'Omega-3'],
    notes: 'Patient in good health, recommended annual follow-up',
    attachments: ['blood_test_results.pdf', 'ecg_report.pdf'],
    status: 'active'
  },
  {
    id: 2,
    patientName: 'Michael Chen',
    recordType: 'Follow-up Visit',
    date: '2024-01-10',
    doctor: 'Dr. Emily Davis',
    diagnosis: 'Hypertension - controlled',
    treatment: 'Medication adjustment',
    medications: ['Lisinopril 10mg', 'Hydrochlorothiazide 25mg'],
    notes: 'Blood pressure well controlled, continue current regimen',
    attachments: ['bp_chart.png'],
    status: 'active'
  },
  {
    id: 3,
    patientName: 'Emily Davis',
    recordType: 'Lab Results',
    date: '2024-01-08',
    doctor: 'Dr. Robert Wilson',
    diagnosis: 'Pre-diabetes - monitor',
    treatment: 'Lifestyle modification recommended',
    medications: ['Metformin 500mg'],
    notes: 'Patient advised on diet and exercise, follow up in 3 months',
    attachments: ['glucose_test.pdf', 'lipid_panel.pdf'],
    status: 'pending'
  }
]

export default function MedicalRecordsPage() {
  const [records, setRecords] = useState(mockRecords)
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null)
  const [showViewModal, setShowViewModal] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const handleViewRecord = (record: MedicalRecord) => {
    setSelectedRecord(record)
    setShowViewModal(true)
  }

  const handleAddRecord = (newRecord: Omit<MedicalRecord, 'id'>) => {
    const recordWithId = {
      ...newRecord,
      id: Math.max(...records.map(r => r.id)) + 1
    }
    setRecords(prevRecords => [...prevRecords, recordWithId])
    setShowAddModal(false)
  }

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.treatment.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = typeFilter === 'all' || record.recordType === typeFilter
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter
    
    return matchesSearch && matchesType && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'archived':
        return 'bg-gray-100 text-gray-800 border-gray-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Medical Records</h1>
            <p className="text-gray-600 mt-2 text-lg">Manage patient medical records and documents</p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="gradient-bg text-white px-6 py-3 rounded-2xl font-semibold hover-scale card-shadow flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Record</span>
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl border border-gray-200/60 p-6 mb-6 card-shadow">
        <div className="flex flex-col xl:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search records by patient, diagnosis, or treatment..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 border border-gray-200/60 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 bg-gray-50/50"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center space-x-3">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-3.5 border border-gray-200/60 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 bg-gray-50/50"
              >
                <option value="all">All Types</option>
                <option value="Annual Physical">Annual Physical</option>
                <option value="Follow-up Visit">Follow-up Visit</option>
                <option value="Lab Results">Lab Results</option>
                <option value="Emergency Visit">Emergency Visit</option>
                <option value="Surgery">Surgery</option>
                <option value="Consultation">Consultation</option>
              </select>
            </div>

            <div className="flex items-center space-x-3">
              <FileText className="w-5 h-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3.5 border border-gray-200/60 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 bg-gray-50/50"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="archived">Archived</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Records List */}
      <div className="bg-white rounded-2xl border border-gray-200/60 card-shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50/50 border-b border-gray-200/60">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Doctor
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Diagnosis
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200/40">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50/50 transition-all duration-200">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center text-white font-bold text-sm">
                        {record.patientName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{record.patientName}</p>
                        <p className="text-sm text-gray-500">ID: {record.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-900 font-medium">{record.recordType}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-sm text-gray-900">
                      <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                      {record.date}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-sm text-gray-900">
                      <User className="w-4 h-4 mr-2 text-gray-400" />
                      {record.doctor}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="max-w-xs">
                      <p className="text-sm text-gray-900 truncate">{record.diagnosis}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getStatusColor(record.status)}`}>
                      {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleViewRecord(record)}
                        className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group"
                      >
                        <Eye className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      </button>
                      <button className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors group">
                        <Download className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Record Modal */}
      {showAddModal && (
        <AddRecordModal
          onSave={handleAddRecord}
          onCancel={() => setShowAddModal(false)}
        />
      )}

      {/* View Record Modal */}
      {showViewModal && selectedRecord && (
        <ViewRecordModal
          record={selectedRecord}
          onClose={() => {
            setShowViewModal(false)
            setSelectedRecord(null)
          }}
        />
      )}
    </div>
  )
}

function AddRecordModal({ onSave, onCancel }: {
  onSave: (record: Omit<MedicalRecord, 'id'>) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState({
    patientName: '',
    recordType: 'Annual Physical',
    date: new Date().toISOString().split('T')[0],
    doctor: '',
    diagnosis: '',
    treatment: '',
    medications: [] as string[],
    notes: '',
    attachments: [] as string[],
    status: 'active' as const
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  const handleChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Add Medical Record</h2>
            <button
              onClick={onCancel}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              ×
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient Name *</label>
                <input
                  type="text"
                  value={formData.patientName}
                  onChange={(e) => handleChange('patientName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Record Type *</label>
                <select
                  value={formData.recordType}
                  onChange={(e) => handleChange('recordType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                >
                  <option value="Annual Physical">Annual Physical</option>
                  <option value="Follow-up Visit">Follow-up Visit</option>
                  <option value="Lab Results">Lab Results</option>
                  <option value="Emergency Visit">Emergency Visit</option>
                  <option value="Surgery">Surgery</option>
                  <option value="Consultation">Consultation</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Attending Doctor *</label>
                <input
                  type="text"
                  value={formData.doctor}
                  onChange={(e) => handleChange('doctor', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  required
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Diagnosis *</label>
                <textarea
                  value={formData.diagnosis}
                  onChange={(e) => handleChange('diagnosis', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  rows={3}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Treatment</label>
                <textarea
                  value={formData.treatment}
                  onChange={(e) => handleChange('treatment', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Medications</label>
                <textarea
                  value={formData.medications.join(', ')}
                  onChange={(e) => handleChange('medications', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  rows={3}
                  placeholder="Separate with commas"
                />
              </div>
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              rows={4}
              placeholder="Additional notes about this medical record..."
            />
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              <option value="active">Active</option>
              <option value="archived">Archived</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          <div className="mt-8 flex justify-end space-x-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add Record
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function ViewRecordModal({ record, onClose }: {
  record: MedicalRecord
  onClose: () => void
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Medical Record Details</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              ×
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Patient Information</h3>
                <p className="text-sm text-gray-900"><strong>Name:</strong> {record.patientName}</p>
                <p className="text-sm text-gray-900"><strong>Record ID:</strong> {record.id}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Visit Details</h3>
                <p className="text-sm text-gray-900"><strong>Type:</strong> {record.recordType}</p>
                <p className="text-sm text-gray-900"><strong>Date:</strong> {record.date}</p>
                <p className="text-sm text-gray-900"><strong>Doctor:</strong> {record.doctor}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Medical Information</h3>
                <p className="text-sm text-gray-900"><strong>Diagnosis:</strong></p>
                <p className="text-sm text-gray-600 mt-1">{record.diagnosis}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Treatment</h3>
                <p className="text-sm text-gray-600 mt-1">{record.treatment}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Medications</h3>
                <div className="space-y-1">
                  {record.medications.map((med, index) => (
                    <div key={index} className="text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
                      {med}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Attachments</h3>
                <div className="space-y-2">
                  {record.attachments.map((attachment, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-blue-500" />
                        <span className="text-sm text-gray-900">{attachment}</span>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Status</h3>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getStatusColor(record.status)}`}>
                  {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Notes</h3>
            <p className="text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">{record.notes}</p>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function getStatusColor(status: string) {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800 border-green-200'
    case 'archived':
      return 'bg-gray-100 text-gray-800 border-gray-200'
    case 'pending':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200'
  }
}
