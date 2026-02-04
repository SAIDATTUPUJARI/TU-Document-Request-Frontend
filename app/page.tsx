'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FileText, ArrowRight, Shield, Clock, CheckCircle, User, X } from 'lucide-react'

export default function HomePage() {
    const [showModal, setShowModal] = useState(false)
    const [modalMode, setModalMode] = useState<'login' | 'register'>('login')

    const openModal = (mode: 'login' | 'register') => {
        setModalMode(mode)
        setShowModal(true)
    }

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="container mx-auto px-4 py-20">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full mb-6 animate-fade-in">
                        <Shield className="w-4 h-4 text-primary-600" />
                        <span className="text-sm font-semibold text-primary-700">
                            Secure & Transparent Document Management
                        </span>
                    </div>

                    <h1 className="text-6xl font-bold mb-6 animate-slide-up">
                        <span className="gradient-text">
                            Academic Document Requests
                        </span>
                        <br />
                        Made Simple
                    </h1>

                    <p className="text-xl text-gray-600 mb-12 leading-relaxed">
                        Skip the queues and submit your document requests online. Track your requests in real-time
                        with complete transparency from submission to completion.
                    </p>

                    <div className="flex gap-4 justify-center">
                        <button
                            onClick={() => openModal('login')}
                            className="btn-primary inline-flex items-center gap-2"
                        >
                            Get Started
                            <ArrowRight className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => openModal('register')}
                            className="btn-secondary"
                        >
                            Create Account
                        </button>
                    </div>
                </div>
            </section>

            {/* Role Selection Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-scale-in">
                        <div className="p-6 border-b flex justify-between items-center">
                            <h2 className="text-2xl font-bold text-gray-800">
                                {modalMode === 'login' ? 'Login' : 'Register'} as
                            </h2>
                            <button
                                onClick={() => setShowModal(false)}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <X className="w-6 h-6 text-gray-500" />
                            </button>
                        </div>

                        <div className="p-8 space-y-4">
                            <Link
                                href={modalMode === 'login' ? '/login' : '/register'}
                                className="group flex items-center gap-4 p-6 rounded-xl border-2 border-gray-100 hover:border-primary-500 hover:bg-primary-50 transition-all text-left"
                            >
                                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                                    <User className="w-6 h-6 text-primary-600 group-hover:text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-gray-800">Student</h3>
                                    <p className="text-sm text-gray-500">Access your document requests</p>
                                </div>
                            </Link>

                            <Link
                                href={modalMode === 'login' ? '/login?role=admin' : '/register?role=admin'}
                                className="group flex items-center gap-4 p-6 rounded-xl border-2 border-gray-100 hover:border-secondary-500 hover:bg-secondary-50 transition-all text-left"
                            >
                                <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center group-hover:bg-secondary-500 transition-colors">
                                    <Shield className="w-6 h-6 text-secondary-600 group-hover:text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-gray-800">Admin</h3>
                                    <p className="text-sm text-gray-500">Manage student requests and status</p>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            )}

            {/* Features Section */}
            <section className="container mx-auto px-4 py-20">
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="card text-center group hover:scale-105 transition-transform">
                        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center transform group-hover:rotate-6 transition-transform">
                            <FileText className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Multiple Document Types</h3>
                        <p className="text-gray-600">
                            Request certificates, transcripts, corrections, re-totaling, and more - all in one place.
                        </p>
                    </div>

                    <div className="card text-center group hover:scale-105 transition-transform">
                        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-secondary-500 to-secondary-700 rounded-2xl flex items-center justify-center transform group-hover:rotate-6 transition-transform">
                            <Clock className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Real-Time Tracking</h3>
                        <p className="text-gray-600">
                            Monitor your request status with a visual timeline showing every update and action.
                        </p>
                    </div>

                    <div className="card text-center group hover:scale-105 transition-transform">
                        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-green-700 rounded-2xl flex items-center justify-center transform group-hover:rotate-6 transition-transform">
                            <CheckCircle className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Complete Transparency</h3>
                        <p className="text-gray-600">
                            See admin remarks, status updates, and expected completion dates for every request.
                        </p>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="container mx-auto px-4 py-20">
                <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>
                <div className="max-w-3xl mx-auto space-y-8">
                    {[
                        { step: 1, title: 'Create Account', desc: 'Register with your details and save your profile for future requests' },
                        { step: 2, title: 'Submit Request', desc: 'Choose your document type and fill out the dynamic form with required information' },
                        { step: 3, title: 'Track Progress', desc: 'Monitor your request status in real-time with detailed timeline updates' },
                        { step: 4, title: 'Receive Documents', desc: 'Get notified when your documents are ready for collection' },
                    ].map((item) => (
                        <div key={item.step} className="flex gap-6 items-start group">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-white font-bold text-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                {item.step}
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="text-gray-600">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-4 py-20">
                <div className="card bg-gradient-to-r from-primary-600 to-secondary-600 text-white text-center max-w-4xl mx-auto">
                    <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Join hundreds of users who have simplified their document request process
                    </p>
                    <button
                        onClick={() => openModal('register')}
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-700 font-bold rounded-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all"
                    >
                        Create Your Account
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="container mx-auto px-4 py-8 text-center text-gray-600 border-t">
                <p>&copy; 2026 Document Request Management System. All rights reserved.</p>
            </footer>
        </div>
    )
}
