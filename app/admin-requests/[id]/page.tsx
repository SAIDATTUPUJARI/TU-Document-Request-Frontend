'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, FileText, User, CheckCircle, XCircle, MessageSquare, Clock } from 'lucide-react'
import { requestAPI } from '@/lib/api'
import { getStatusColor, formatDate, REQUEST_TYPES } from '@/lib/utils'

export default function AdminRequestDetailPage() {
    const router = useRouter()
    const params = useParams()
    const [request, setRequest] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [actionLoading, setActionLoading] = useState(false)
    const [newStatus, setNewStatus] = useState('')
    const [statusMessage, setStatusMessage] = useState('')
    const [remarkText, setRemarkText] = useState('')
    const [rejectionReason, setRejectionReason] = useState('')
    const [showStatusUpdate, setShowStatusUpdate] = useState(false)
    const [showRemarkForm, setShowRemarkForm] = useState(false)
    const [showRejectForm, setShowRejectForm] = useState(false)

    useEffect(() => {
        if (params.id) {
            fetchRequest()
        }
    }, [params.id])

    const fetchRequest = async () => {
        try {
            const response = await requestAPI.getById(params.id as string)
            setRequest(response.data.request)
            setNewStatus(response.data.request.status)
        } catch (error) {
            console.error('Error fetching request:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleStatusUpdate = async () => {
        if (!newStatus || !statusMessage) {
            alert('Please select status and provide a message')
            return
        }

        setActionLoading(true)
        try {
            await requestAPI.updateStatus(params.id as string, {
                status: newStatus,
                message: statusMessage,
            })

            await fetchRequest()
            setShowStatusUpdate(false)
            setStatusMessage('')
        } catch (error: any) {
            alert(error.response?.data?.message || 'Failed to update status')
        } finally {
            setActionLoading(false)
        }
    }

    const handleAddRemark = async () => {
        if (!remarkText) {
            alert('Please enter a remark')
            return
        }

        setActionLoading(true)
        try {
            await requestAPI.addRemark(params.id as string, { remark: remarkText })

            await fetchRequest()
            setShowRemarkForm(false)
            setRemarkText('')
        } catch (error: any) {
            alert(error.response?.data?.message || 'Failed to add remark')
        } finally {
            setActionLoading(false)
        }
    }

    const handleReject = async () => {
        if (!rejectionReason) {
            alert('Please provide a rejection reason')
            return
        }

        setActionLoading(true)
        try {
            await requestAPI.reject(params.id as string, { reason: rejectionReason })

            await fetchRequest()
            setShowRejectForm(false)
            setRejectionReason('')
        } catch (error: any) {
            alert(error.response?.data?.message || 'Failed to reject request')
        } finally {
            setActionLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        )
    }

    if (!request) return null

    const requestTypeLabel = REQUEST_TYPES.find(t => t.value === request.requestType)?.label

    return (
        <div className="min-h-screen py-8 bg-gray-50">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="mb-6">
                    <Link
                        href="/admin-dashboard"
                        className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-4"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Dashboard
                    </Link>

                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">{request.title}</h1>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span className="flex items-center gap-1">
                                    <FileText className="w-4 h-4" />
                                    {requestTypeLabel}
                                </span>
                                <span className="flex items-center gap-1">
                                    <User className="w-4 h-4" />
                                    {request.userId?.firstName} {request.userId?.lastName}
                                </span>
                            </div>
                        </div>
                        <span className={`status-badge ${getStatusColor(request.status)}`}>
                            {request.status.replace('_', ' ').toUpperCase()}
                        </span>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Request Details */}
                        <div className="card">
                            <h2 className="text-xl font-bold mb-4">Request Details</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-700">Description</label>
                                    <p className="mt-1 text-gray-900">{request.description}</p>
                                </div>

                                {request.correctionDetails && (request.correctionDetails.currentValue || request.correctionDetails.requestedValue) && (
                                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                                        <h3 className="font-semibold text-blue-900 mb-3">Correction Details</h3>
                                        <div className="space-y-2 text-sm">
                                            {request.correctionDetails.currentValue && (
                                                <div>
                                                    <span className="font-medium text-gray-700">Current Value:</span>
                                                    <span className="ml-2 text-gray-900">{request.correctionDetails.currentValue}</span>
                                                </div>
                                            )}
                                            {request.correctionDetails.requestedValue && (
                                                <div>
                                                    <span className="font-medium text-gray-700">Requested Value:</span>
                                                    <span className="ml-2 text-gray-900">{request.correctionDetails.requestedValue}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* User Information */}
                        <div className="card">
                            <h2 className="text-xl font-bold mb-4">User Information</h2>
                            <div className="grid md:grid-cols-2 gap-4 text-sm">
                                <div>
                                    <span className="text-gray-600">Name:</span>
                                    <p className="font-medium">{request.userId?.firstName} {request.userId?.lastName}</p>
                                </div>
                                <div>
                                    <span className="text-gray-600">Email:</span>
                                    <p className="font-medium">{request.userId?.email}</p>
                                </div>
                                {request.userId?.studentId && (
                                    <div>
                                        <span className="text-gray-600">Student ID:</span>
                                        <p className="font-medium">{request.userId.studentId}</p>
                                    </div>
                                )}
                                {request.userId?.phone && (
                                    <div>
                                        <span className="text-gray-600">Phone:</span>
                                        <p className="font-medium">{request.userId.phone}</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Admin Actions */}
                        <div className="card">
                            <h2 className="text-xl font-bold mb-4">Admin Actions</h2>
                            <div className="flex flex-wrap gap-3">
                                <button
                                    onClick={() => setShowStatusUpdate(!showStatusUpdate)}
                                    className="btn-primary flex items-center gap-2"
                                >
                                    <CheckCircle className="w-4 h-4" />
                                    Update Status
                                </button>
                                <button
                                    onClick={() => setShowRemarkForm(!showRemarkForm)}
                                    className="btn-secondary flex items-center gap-2"
                                >
                                    <MessageSquare className="w-4 h-4" />
                                    Add Remark
                                </button>
                                <button
                                    onClick={() => setShowRejectForm(!showRejectForm)}
                                    className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition flex items-center gap-2"
                                >
                                    <XCircle className="w-4 h-4" />
                                    Reject Request
                                </button>
                            </div>

                            {/* Status Update Form */}
                            {showStatusUpdate && (
                                <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                                    <h3 className="font-semibold mb-3">Update Status</h3>
                                    <div className="space-y-3">
                                        <select
                                            value={newStatus}
                                            onChange={(e) => setNewStatus(e.target.value)}
                                            className="input-field"
                                        >
                                            <option value="submitted">Submitted</option>
                                            <option value="under_review">Under Review</option>
                                            <option value="correction_required">Correction Required</option>
                                            <option value="approved">Approved</option>
                                            <option value="in_processing">In Processing</option>
                                            <option value="ready">Ready</option>
                                            <option value="completed">Completed</option>
                                        </select>
                                        <input
                                            type="text"
                                            value={statusMessage}
                                            onChange={(e) => setStatusMessage(e.target.value)}
                                            placeholder="Status update message..."
                                            className="input-field"
                                        />
                                        <div className="flex gap-2">
                                            <button
                                                onClick={handleStatusUpdate}
                                                disabled={actionLoading}
                                                className="btn-primary disabled:opacity-50"
                                            >
                                                {actionLoading ? 'Updating...' : 'Update'}
                                            </button>
                                            <button
                                                onClick={() => setShowStatusUpdate(false)}
                                                className="btn-secondary"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Remark Form */}
                            {showRemarkForm && (
                                <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                                    <h3 className="font-semibold mb-3">Add Remark</h3>
                                    <div className="space-y-3">
                                        <textarea
                                            value={remarkText}
                                            onChange={(e) => setRemarkText(e.target.value)}
                                            placeholder="Enter your remark..."
                                            rows={3}
                                            className="input-field"
                                        />
                                        <div className="flex gap-2">
                                            <button
                                                onClick={handleAddRemark}
                                                disabled={actionLoading}
                                                className="btn-primary disabled:opacity-50"
                                            >
                                                {actionLoading ? 'Adding...' : 'Add Remark'}
                                            </button>
                                            <button
                                                onClick={() => setShowRemarkForm(false)}
                                                className="btn-secondary"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Reject Form */}
                            {showRejectForm && (
                                <div className="mt-4 p-4 bg-red-50 rounded-lg border border-red-200">
                                    <h3 className="font-semibold mb-3">Reject Request</h3>
                                    <div className="space-y-3">
                                        <textarea
                                            value={rejectionReason}
                                            onChange={(e) => setRejectionReason(e.target.value)}
                                            placeholder="Reason for rejection..."
                                            rows={3}
                                            className="input-field"
                                        />
                                        <div className="flex gap-2">
                                            <button
                                                onClick={handleReject}
                                                disabled={actionLoading}
                                                className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition disabled:opacity-50"
                                            >
                                                {actionLoading ? 'Rejecting...' : 'Reject Request'}
                                            </button>
                                            <button
                                                onClick={() => setShowRejectForm(false)}
                                                className="btn-secondary"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Timeline */}
                        <div className="card sticky top-4">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Clock className="w-5 h-5" />
                                Timeline
                            </h2>

                            <div className="space-y-4">
                                {request.timeline && request.timeline.slice().reverse().map((event: any, index: number) => (
                                    <div key={index} className="relative pl-6 pb-4">
                                        {index !== request.timeline.length - 1 && (
                                            <div className="absolute left-2 top-6 bottom-0 w-0.5 bg-gray-200"></div>
                                        )}
                                        <div className="absolute left-0 top-1">
                                            <div className={`w-4 h-4 rounded-full ${index === 0 ? 'bg-primary-500' : 'bg-gray-300'} border-2 border-white`}></div>
                                        </div>
                                        <div>
                                            <p className={`font-semibold text-sm ${index === 0 ? 'text-primary-700' : 'text-gray-800'}`}>
                                                {event.message}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1">{formatDate(event.timestamp)}</p>
                                            {event.performedByName && (
                                                <p className="text-xs text-gray-600 mt-1">by {event.performedByName}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
