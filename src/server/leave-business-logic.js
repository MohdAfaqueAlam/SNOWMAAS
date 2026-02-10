import { gs, GlideDateTime } from '@servicenow/glide'

export function calculateAndValidateLeave(current, previous) {
    // Calculate days requested
    if (current.start_date && current.end_date) {
        const startDate = current.start_date.getDisplayValue()
        const endDate = current.end_date.getDisplayValue()
        
        const start = new GlideDateTime(startDate)
        const end = new GlideDateTime(endDate)
        
        // Calculate difference and add 1 to include both start and end days
        const diffMs = end.getNumericValue() - start.getNumericValue()
        const days = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1
        
        current.days_requested = Math.max(0, days)
        
        // Validate dates
        if (end.compareTo(start) < 0) {
            gs.addErrorMessage('End date cannot be before start date')
            current.setAbortAction(true)
            return
        }
    }
}