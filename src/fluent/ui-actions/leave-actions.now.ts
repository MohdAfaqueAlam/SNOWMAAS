import '@servicenow/sdk/global'
import { UiAction } from '@servicenow/sdk/core'
import { leave_manager, leave_hr_admin, leave_employee } from '../roles/leave-roles.now.ts'

// Approve Leave Request UI Action
UiAction({
    $id: Now.ID['approve_leave'],
    name: 'Approve',
    table: 'x_1915979_employee_leave_request',
    actionName: 'approve_leave',
    showUpdate: true,
    form: {
        showButton: true,
        style: 'primary'
    },
    condition: "current.status == 'pending'",
    script: Now.include('../../server/approve-action.js'),
    roles: [leave_manager, leave_hr_admin],
    active: true,
    order: 100
})

// Cancel Leave Request UI Action
UiAction({
    $id: Now.ID['cancel_leave'],
    name: 'Cancel',
    table: 'x_1915979_employee_leave_request',
    actionName: 'cancel_leave',
    showUpdate: true,
    form: {
        showButton: true,
        style: 'unstyled'
    },
    condition: "current.status == 'pending' && current.employee == gs.getUserID()",
    script: `
        if (current.status == 'approved' || current.status == 'denied') {
            gs.addErrorMessage('Cannot cancel processed requests');
        } else {
            current.status = 'cancelled';
            current.update();
            gs.addInfoMessage('Leave request has been cancelled');
        }
    `,
    roles: [leave_employee, leave_manager, leave_hr_admin],
    active: true,
    order: 300
})