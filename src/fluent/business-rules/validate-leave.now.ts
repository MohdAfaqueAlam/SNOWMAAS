import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { validateLeaveRequest } from '../../server/leave-validation.js'

BusinessRule({
    $id: Now.ID['validate_leave_request'],
    name: 'Validate Leave Request',
    table: 'x_1915979_employee_leave_request',
    when: 'before',
    action: ['insert', 'update'],
    script: validateLeaveRequest,
    order: 50,
    active: true
})