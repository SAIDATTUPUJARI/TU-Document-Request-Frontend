'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, FileText, Clock, User, MessageSquare, Download, CheckCircle } from 'lucide-react'
import { requestAPI } from '@/lib/api'
import { getStatusColor, formatDate, formatRelativeTime, REQUEST_TYPES } from '@/lib/utils'

export default function RequestDetailPage() {
    const router = useRouter()
    const params = useParams()
    const [request, setRequest] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (params.id) {
            fetchRequest()
        }
    }, [params.id])

    const fetchRequest = async () => {
        try {
            const response = await requestAPI.getById(params.id as string)
            setRequest(response.data.request)
        } catch (error: any) {
            console.error('Error fetching request:', error)
            if (error.response?.status === 401) {
                router.push('/login')
            }
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        )
    }

    if (!request) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Request Not Found</h2>
                    <p className="text-gray-600 mb-6">The request you're looking for doesn't exist</p>
                    <Link href="/dashboard" className="btn-primary">
                        Back to Dashboard
                    </Link>
                </div>
            </div>
        )
    }

    const requestTypeLabel = REQUEST_TYPES.find(t => t.value === request.requestType)?.label

    return (
        <div className="min-h-screen py-8">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="mb-6">
                    <Link
                        href="/dashboard"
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
                                    <Clock className="w-4 h-4" />
                                    Submitted {formatRelativeTime(request.createdAt)}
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
                                            {request.correctionDetails.reason && (
                                                <div>
                                                    <span className="font-medium text-gray-700">Reason:</span>
                                                    <p className="mt-1 text-gray-900">{request.correctionDetails.reason}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {request.rejectionReason && (
                                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                                        <h3 className="font-semibold text-red-900 mb-2">Rejection Reason</h3>
                                        <p className="text-sm text-red-800">{request.rejectionReason}</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Uploaded Documents */}
                        {request.uploadedDocuments && request.uploadedDocuments.length > 0 && (
                            <div className="card">
                                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <FileText className="w-5 h-5" />
                                    Uploaded Documents
                                </h2>
                                <div className="space-y-2">
                                    {request.uploadedDocuments.map((doc: any, index: number) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                                        >
                                            <div className="flex items-center gap-2">
                                                <FileText className="w-5 h-5 text-primary-600" />
                                                <span className="font-medium">{doc.fileName}</span>
                                            </div>
                                            <a
                                                href={`http://localhost:5000${doc.fileUrl}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-primary-600 hover:text-primary-700 flex items-center gap-1"
                                            >
                                                <Download className="w-4 h-4" />
                                                Download
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Admin Remarks */}
                        {request.adminRemarks && request.adminRemarks.length > 0 && (
                            <div className="card">
                                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <MessageSquare className="w-5 h-5" />
                                    Admin Remarks
                                </h2>
                                <div className="space-y-4">
                                    {request.adminRemarks.map((remark: any, index: number) => (
                                        <div key={index} className="p-4 bg-gray-50 rounded-lg border-l-4 border-primary-500">
                                            <div className="flex items-start gap-3">
                                                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                                                    <User className="w-5 h-5 text-primary-700" />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <span className="font-semibold text-gray-900">{remark.adminName}</span>
                                                        <span className="text-xs text-gray-500">{formatDate(remark.timestamp)}</span>
                                                    </div>
                                                    <p className="text-gray-700">{remark.remark}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar - Timeline */}
                    <div className="lg:col-span-1">
                        <div className="card sticky top-4">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <Clock className="w-5 h-5" />
                                Status Timeline
                            </h2>

                            <div className="space-y-4">
                                {request.timeline && request.timeline.length > 0 ? (
                                    request.timeline.slice().reverse().map((event: any, index: number) => (
                                        <div key={index} className="relative pl-6 pb-4">
                                            {/* Timeline Line */}
                                            {index !== request.timeline.length - 1 && (
                                                <div className="absolute left-2 top-6 bottom-0 w-0.5 bg-gray-200"></div>
                                            )}

                                            {/* Timeline Dot */}
                                            <div className="absolute left-0 top-1">
                                                <div className={`w-4 h-4 rounded-full ${index === 0 ? 'bg-primary-500' : 'bg-gray-300'} border-2 border-white`}></div>
                                            </div>

                                            {/* Event Content */}
                                            <div>
                                                <p className={`font-semibold ${index === 0 ? 'text-primary-700' : 'text-gray-800'}`}>
                                                    {event.message}
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    {formatDate(event.timestamp)}
                                                </p>
                                                {event.performedByName && (
                                                    <p className="text-xs text-gray-600 mt-1">
                                                        by {event.performedByName}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-500 text-sm">No timeline events yet</p>
                                )}
                            </div>
                        </div>

                        {/* Quick Info */}
                        <div className="card mt-4">
                            <h3 className="font-semibold mb-3">Request Information</h3>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Priority:</span>
                                    <span className={`status-badge ${request.priority === 'urgent' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                                        {request.priority}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Created:</span>
                                    <span className="font-medium">{formatDate(request.createdAt)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Last Updated:</span>
                                    <span className="font-medium">{formatDate(request.updatedAt)}</span>
                                </div>
                                {request.completedAt && (
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Completed:</span>
                                        <span className="font-medium text-green-600">{formatDate(request.completedAt)}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
