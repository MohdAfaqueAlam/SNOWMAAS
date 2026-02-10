import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

// Employee role for submitting leave requests
export const leave_employee = Role({
    name: 'x_1915979_employee.leave_employee',
    description: 'Employees can submit and view their own leave requests'
})

// Manager role for approving team leave requests  
export const leave_manager = Role({
    name: 'x_1915979_employee.leave_manager',
    description: 'Managers can approve/deny leave requests for their team'
})

// HR Admin role for full leave management
export const leave_hr_admin = Role({
    name: 'x_1915979_employee.leave_hr_admin',
    description: 'HR administrators have full access to leave management'
})