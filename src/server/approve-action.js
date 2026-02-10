import { gs, GlideDateTime } from '@servicenow/glide'

if (current.status != 'pending') {
    gs.addErrorMessage('Only pending requests can be approved')
} else {
    current.status = 'approved'
    current.approved_by = gs.getUserID()
    current.approved_on = new GlideDateTime().getDisplayValue()
    current.update()
    gs.addInfoMessage('Leave request has been approved')
}