import { gs, GlideDateTime } from '@servicenow/glide'

export function validateLeaveRequest(current, previous) {
    const startDate = current.getValue('start_date')
    const endDate = current.getValue('end_date')
    const employeeId = current.getValue('employee')
    const leaveTypeId = current.getValue('leave_type')
    
    if (!startDate || !endDate) {
        gs.addErrorMessage('Start date and end date are required')
        return false
    }
    
    const start = new GlideDateTime(startDate)
    const end = new GlideDateTime(endDate)
    
    // Check if end date is after start date
    if (end.compareTo(start) < 0) {
        gs.addErrorMessage('End date cannot be before start date')
        return false
    }
    
    // Check for overlapping leave requests
    const gr = new GlideRecord('x_1915979_employee_leave_request')
    gr.addQuery('employee', employeeId)
    gr.addQuery('status', 'IN', 'pending,approved')
    gr.addQuery('sys_id', '!=', current.sys_id)
    gr.query()
    
    while (gr.next()) {
        const existingStart = gr.getValue('start_date')
        const existingEnd = gr.getValue('end_date')
        
        // Check for overlap
        if ((startDate >= existingStart && startDate <= existingEnd) ||
            (endDate >= existingStart && endDate <= existingEnd) ||
            (startDate <= existingStart && endDate >= existingEnd)) {
            gs.addErrorMessage('Leave request overlaps with existing request from ' + existingStart + ' to ' + existingEnd)
            return false
        }
    }
    
    return true
}