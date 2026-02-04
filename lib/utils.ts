export const REQUEST_TYPES = [
    { value: 'degree_certificate', label: 'Degree Certificate' },
    { value: 'provisional_certificate', label: 'Provisional Certificate' },
    { value: 'migration_certificate', label: 'Migration Certificate' },
    { value: 'transcript', label: 'Transcript/Marksheet' },
    { value: 'marksheet', label: 'Marksheet' },
    { value: 'name_correction', label: 'Name Correction' },
    { value: 'dob_correction', label: 'Date of Birth Correction' },
    { value: 'retotaling', label: 'Re-totaling' },
    { value: 'rechecking', label: 'Rechecking' },
    { value: 'other', label: 'Other' },
];

export const REQUEST_STATUSES = [
    { value: 'submitted', label: 'Submitted', color: 'bg-blue-100 text-blue-800' },
    { value: 'under_review', label: 'Under Review', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'correction_required', label: 'Correction Required', color: 'bg-orange-100 text-orange-800' },
    { value: 'approved', label: 'Approved', color: 'bg-green-100 text-green-800' },
    { value: 'rejected', label: 'Rejected', color: 'bg-red-100 text-red-800' },
    { value: 'in_processing', label: 'In Processing', color: 'bg-indigo-100 text-indigo-800' },
    { value: 'ready', label: 'Ready', color: 'bg-teal-100 text-teal-800' },
    { value: 'completed', label: 'Completed', color: 'bg-green-100 text-green-800' },
];

export const PRIORITY_LEVELS = [
    { value: 'low', label: 'Low', color: 'bg-gray-100 text-gray-800' },
    { value: 'medium', label: 'Medium', color: 'bg-blue-100 text-blue-800' },
    { value: 'high', label: 'High', color: 'bg-orange-100 text-orange-800' },
    { value: 'urgent', label: 'Urgent', color: 'bg-red-100 text-red-800' },
];

export function getStatusColor(status: string): string {
    const statusObj = REQUEST_STATUSES.find(s => s.value === status);
    return statusObj?.color || 'bg-gray-100 text-gray-800';
}

export function getPriorityColor(priority: string): string {
    const priorityObj = PRIORITY_LEVELS.find(p => p.value === priority);
    return priorityObj?.color || 'bg-gray-100 text-gray-800';
}

export function formatDate(date: string | Date): string {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

export function formatRelativeTime(date: string | Date): string {
    const now = new Date();
    const past = new Date(date);
    const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;

    return formatDate(date);
}
