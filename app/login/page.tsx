'use client'

import { useState, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Mail, Lock, LogIn, Shield, User } from 'lucide-react'
import { authAPI } from '@/lib/api'

function LoginContent() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const roleParam = searchParams.get('role')
    const isAdmin = roleParam === 'admin'

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const response = await authAPI.login(formData)

            if (response.data.success) {
                // Store token and user data
                localStorage.setItem('token', response.data.token)
                localStorage.setItem('user', JSON.stringify(response.data.user))

                // Redirect based on role
                if (response.data.user.role === 'admin') {
                    router.push('/admin-dashboard')
                } else {
                    router.push('/dashboard')
                }
            }
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="max-w-md w-full">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl mb-4">
                        {isAdmin ? (
                            <Shield className="w-8 h-8 text-white" />
                        ) : (
                            <User className="w-8 h-8 text-white" />
                        )}
                    </div>
                    <h1 className="text-4xl font-bold mb-2">
                        <span className="gradient-text">
                            {isAdmin ? 'Admin Login' : 'Welcome Back'}
                        </span>
                    </h1>
                    <p className="text-gray-600">
                        {isAdmin ? 'Access the administration panel' : 'Login to access your account'}
                    </p>
                </div>

                <div className="card">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded">
                                {error}
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <Mail className="w-4 h-4 inline mr-1" />
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="your.email@example.com"
                                autoComplete="email"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <Lock className="w-4 h-4 inline mr-1" />
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="••••••••"
                                autoComplete="current-password"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 ${isAdmin ? 'bg-secondary-600 hover:bg-secondary-700' : ''}`}
                        >
                            {loading ? 'Logging in...' : 'Login'}
                            <LogIn className="w-5 h-5" />
                        </button>
                    </form>

                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-200"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-white text-gray-500">New to the platform?</span>
                            </div>
                        </div>

                        <div className="mt-6 text-center">
                            <Link
                                href={isAdmin ? '/register?role=admin' : '/register'}
                                className="btn-secondary w-full inline-block text-center"
                            >
                                Create an Account
                            </Link>
                        </div>
                    </div>

                    <div className="mt-6 text-center">
                        <Link href="/" className="text-sm text-primary-600 hover:underline">
                            ← Back to Home
                        </Link>
                    </div>
                </div>

                {!isAdmin && (
                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-sm text-blue-800 font-semibold mb-2">Demo Note:</p>
                        <p className="text-xs text-blue-700">
                            Create a new account to get started. For admin access, use the Admin Login option from the home page.
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default function LoginPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        }>
            <LoginContent />
        </Suspense>
    )
}
