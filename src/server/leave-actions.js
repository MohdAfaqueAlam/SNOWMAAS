import { gs, GlideDateTime } from '@servicenow/glide'

export function approveLeaveRequest(current) {
    if (current.status != 'pending') {
        gs.addErrorMessage('Only pending requests can be approved')
        return
    }
    
    current.status = 'approved'
    current.approved_by = gs.getUserID()
    current.approved_on = new GlideDateTime().getDisplayValue()
    current.update()
    
    gs.addInfoMessage('Leave request has been approved')
}

export function denyLeaveRequest(current) {
    if (current.status != 'pending') {
        gs.addErrorMessage('Only pending requests can be denied')
        return
    }
    
    current.status = 'denied'
    current.approved_by = gs.getUserID()
    current.approved_on = new GlideDateTime().getDisplayValue()
    current.update()
    
    gs.addInfoMessage('Leave request has been denied')
}

export function cancelLeaveRequest(current) {
    if (current.status == 'approved' || current.status == 'denied') {
        gs.addErrorMessage('Cannot cancel processed requests')
        return
    }
    
    current.status = 'cancelled'
    current.update()
    
    gs.addInfoMessage('Leave request has been cancelled')
}