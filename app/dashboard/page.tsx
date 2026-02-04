'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { FileText, Plus, Clock, CheckCircle, XCircle, AlertCircle, LogOut } from 'lucide-react'
import { requestAPI } from '@/lib/api'
import { getStatusColor, formatRelativeTime, REQUEST_TYPES } from '@/lib/utils'

export default function DashboardPage() {
    const router = useRouter()
    const [requests, setRequests] = useState([])
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState<any>(null)

    useEffect(() => {
        // Check if user is logged in
        const userData = localStorage.getItem('user')
        if (!userData) {
            router.push('/login')
            return
        }

        const parsedUser = JSON.parse(userData)
        setUser(parsedUser)

        // Redirect admin to admin dashboard
        if (parsedUser.role === 'admin') {
            router.push('/admin-dashboard')
            return
        }

        fetchRequests()
    }, [])

    const fetchRequests = async () => {
        try {
            const response = await requestAPI.getMyRequests()
            setRequests(response.data.requests)
        } catch (error) {
            console.error('Error fetching requests:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        router.push('/login')
    }

    const stats = {
        total: requests.length,
        pending: requests.filter((r: any) => ['submitted', 'under_review'].includes(r.status)).length,
        approved: requests.filter((r: any) => r.status === 'approved').length,
        completed: requests.filter((r: any) => r.status === 'completed').length,
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        )
    }

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold gradient-text">Welcome, {user?.firstName}!</h1>
                            <p className="text-gray-600 text-sm">Manage your document requests</p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                        >
                            <LogOut className="w-4 h-4" />
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8">
                {/* Statistics */}
                <div className="grid md:grid-cols-4 gap-6 mb-8">
                    <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-blue-100 text-sm">Total Requests</p>
                                <p className="text-3xl font-bold mt-1">{stats.total}</p>
                            </div>
                            <FileText className="w-12 h-12 opacity-50" />
                        </div>
                    </div>

                    <div className="card bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-yellow-100 text-sm">Pending</p>
                                <p className="text-3xl font-bold mt-1">{stats.pending}</p>
                            </div>
                            <Clock className="w-12 h-12 opacity-50" />
                        </div>
                    </div>

                    <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-green-100 text-sm">Approved</p>
                                <p className="text-3xl font-bold mt-1">{stats.approved}</p>
                            </div>
                            <CheckCircle className="w-12 h-12 opacity-50" />
                        </div>
                    </div>

                    <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-purple-100 text-sm">Completed</p>
                                <p className="text-3xl font-bold mt-1">{stats.completed}</p>
                            </div>
                            <CheckCircle className="w-12 h-12 opacity-50" />
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mb-8">
                    <Link href="/requests/new" className="btn-primary inline-flex items-center gap-2">
                        <Plus className="w-5 h-5" />
                        Submit New Request
                    </Link>
                </div>

                {/* Requests List */}
                <div className="card">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold">My Requests</h2>
                    </div>

                    {requests.length === 0 ? (
                        <div className="text-center py-12">
                            <FileText className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                            <h3 className="text-xl font-semibold text-gray-600 mb-2">No requests yet</h3>
                            <p className="text-gray-500 mb-6">Get started by submitting your first document request</p>
                            <Link href="/requests/new" className="btn-primary inline-flex items-center gap-2">
                                <Plus className="w-5 h-5" />
                                Create First Request
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {requests.map((request: any) => (
                                <Link
                                    key={request._id}
                                    href={`/requests/${request._id}`}
                                    className="block p-6 border-2 border-gray-100 rounded-lg hover:border-primary-300 hover:shadow-md transition-all"
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex-1">
                                            <h3 className="text-lg font-semibold mb-1">{request.title}</h3>
                                            <p className="text-gray-600 text-sm line-clamp-2">{request.description}</p>
                                        </div>
                                        <span className={`status-badge ${getStatusColor(request.status)} ml-4`}>
                                            {request.status.replace('_', ' ').toUpperCase()}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-6 text-sm text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <FileText className="w-4 h-4" />
                                            {REQUEST_TYPES.find(t => t.value === request.requestType)?.label}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            {formatRelativeTime(request.createdAt)}
                                        </span>
                                        {request.priority && (
                                            <span className={`status-badge ${request.priority === 'urgent' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                                                {request.priority}
                                            </span>
                                        )}
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
