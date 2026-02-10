import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { calculateAndValidateLeave } from '../../server/leave-business-logic.js'

BusinessRule({
    $id: Now.ID['calculate_leave_days'],
    name: 'Calculate Leave Days',
    table: 'x_1915979_employee_leave_request',
    when: 'before',
    action: ['insert', 'update'],
    script: calculateAndValidateLeave,
    order: 100,
    active: true
})