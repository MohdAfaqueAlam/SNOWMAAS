import { GlideDateTime } from '@servicenow/glide'

export function calculateLeaveDays(startDate, endDate) {
    if (!startDate || !endDate) return 0
    
    const start = new GlideDateTime(startDate)
    const end = new GlideDateTime(endDate)
    
    // Calculate difference in milliseconds and convert to days
    const diffMs = end.getNumericValue() - start.getNumericValue()
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1 // +1 to include both start and end days
    
    return Math.max(0, days)
}