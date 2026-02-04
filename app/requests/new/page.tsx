'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FileText, Upload, X } from 'lucide-react'
import { requestAPI, uploadAPI } from '@/lib/api'
import { REQUEST_TYPES, PRIORITY_LEVELS } from '@/lib/utils'

export default function NewRequestPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [uploadingFiles, setUploadingFiles] = useState(false)
    const [formData, setFormData] = useState({
        requestType: '',
        title: '',
        description: '',
        priority: 'medium',
        correctionDetails: {
            currentValue: '',
            requestedValue: '',
            reason: '',
        },
    })
    const [uploadedDocuments, setUploadedDocuments] = useState<any[]>([])
    const [error, setError] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target

        if (name.startsWith('correction.')) {
            const field = name.split('.')[1]
            setFormData({
                ...formData,
                correctionDetails: {
                    ...formData.correctionDetails,
                    [field]: value,
                },
            })
        } else {
            setFormData({ ...formData, [name]: value })
        }
    }

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files
        if (!files || files.length === 0) return

        setUploadingFiles(true)
        try {
            for (let i = 0; i < files.length; i++) {
                const file = files[i]
                const response = await uploadAPI.uploadFile(file)

                if (response.data.success) {
                    setUploadedDocuments(prev => [...prev, response.data.file])
                }
            }
        } catch (err: any) {
            setError(err.response?.data?.message || 'File upload failed')
        } finally {
            setUploadingFiles(false)
        }
    }

    const removeDocument = (index: number) => {
        setUploadedDocuments(prev => prev.filter((_, i) => i !== index))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')

        if (!formData.requestType || !formData.title || !formData.description) {
            setError('Please fill in all required fields')
            return
        }

        setLoading(true)

        try {
            const requestData = {
                ...formData,
                uploadedDocuments,
            }

            const response = await requestAPI.create(requestData)

            if (response.data.success) {
                router.push('/dashboard')
            }
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to submit request')
        } finally {
            setLoading(false)
        }
    }

    const isCorrectionRequest = ['name_correction', 'dob_correction'].includes(formData.requestType)

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-3xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2">
                        <span className="gradient-text">Submit New Request</span>
                    </h1>
                    <p className="text-gray-600">Fill in the details below to submit your document request</p>
                </div>

                <div className="card">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded">
                                {error}
                            </div>
                        )}

                        {/* Request Type */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Request Type *
                            </label>
                            <select
                                name="requestType"
                                required
                                value={formData.requestType}
                                onChange={handleChange}
                                className="input-field"
                            >
                                <option value="">Select a request type</option>
                                {REQUEST_TYPES.map(type => (
                                    <option key={type.value} value={type.value}>
                                        {type.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Title */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Request Title *
                            </label>
                            <input
                                type="text"
                                name="title"
                                required
                                value={formData.title}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="e.g., Degree Certificate Request for Academic Year 2023-24"
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Description *
                            </label>
                            <textarea
                                name="description"
                                required
                                value={formData.description}
                                onChange={handleChange}
                                rows={4}
                                className="input-field"
                                placeholder="Provide detailed information about your request..."
                            />
                        </div>

                        {/* Correction Details (conditional) */}
                        {isCorrectionRequest && (
                            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                                <h3 className="font-semibold text-blue-900 mb-4 flex items-center gap-2">
                                    <FileText className="w-5 h-5" />
                                    Correction Details
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Current Value
                                        </label>
                                        <input
                                            type="text"
                                            name="correction.currentValue"
                                            value={formData.correctionDetails.currentValue}
                                            onChange={handleChange}
                                            className="input-field"
                                            placeholder="Current value in records"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Requested Value
                                        </label>
                                        <input
                                            type="text"
                                            name="correction.requestedValue"
                                            value={formData.correctionDetails.requestedValue}
                                            onChange={handleChange}
                                            className="input-field"
                                            placeholder="Correct value to be updated"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Reason for Correction
                                        </label>
                                        <textarea
                                            name="correction.reason"
                                            value={formData.correctionDetails.reason}
                                            onChange={handleChange}
                                            rows={3}
                                            className="input-field"
                                            placeholder="Explain why this correction is needed"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Priority */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Priority Level
                            </label>
                            <select
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                className="input-field"
                            >
                                {PRIORITY_LEVELS.map(level => (
                                    <option key={level.value} value={level.value}>
                                        {level.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* File Upload */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <Upload className="w-4 h-4 inline mr-1" />
                                Upload Supporting Documents
                            </label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-400 transition">
                                <input
                                    type="file"
                                    multiple
                                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                                    onChange={handleFileUpload}
                                    className="hidden"
                                    id="file-upload"
                                    disabled={uploadingFiles}
                                />
                                <label
                                    htmlFor="file-upload"
                                    className="cursor-pointer flex flex-col items-center"
                                >
                                    <Upload className="w-12 h-12 text-gray-400 mb-2" />
                                    <span className="text-sm text-gray-600">
                                        {uploadingFiles ? 'Uploading...' : 'Click to upload or drag and drop'}
                                    </span>
                                    <span className="text-xs text-gray-500 mt-1">
                                        PDF, Images, Word documents (Max 5MB each)
                                    </span>
                                </label>
                            </div>

                            {/* Uploaded Files List */}
                            {uploadedDocuments.length > 0 && (
                                <div className="mt-4 space-y-2">
                                    {uploadedDocuments.map((doc, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                        >
                                            <div className="flex items-center gap-2">
                                                <FileText className="w-5 h-5 text-primary-600" />
                                                <span className="text-sm font-medium">{doc.originalName}</span>
                                                <span className="text-xs text-gray-500">
                                                    ({(doc.fileSize / 1024).toFixed(1)} KB)
                                                </span>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeDocument(index)}
                                                className="text-red-600 hover:bg-red-50 p-1 rounded"
                                            >
                                                <X className="w-5 h-5" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div className="flex gap-4">
                            <button
                                type="submit"
                                disabled={loading || uploadingFiles}
                                className="btn-primary flex-1 disabled:opacity-50"
                            >
                                {loading ? 'Submitting...' : 'Submit Request'}
                            </button>
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="btn-secondary"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
