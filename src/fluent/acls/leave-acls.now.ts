import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { leave_employee, leave_manager, leave_hr_admin } from '../roles/leave-roles.now.ts'

// Leave Request - Read ACL
Acl({
    $id: Now.ID['leave_request_read'],
    type: 'record',
    table: 'x_1915979_employee_leave_request',
    operation: 'read',
    roles: [leave_employee, leave_manager, leave_hr_admin],
    active: true
})

// Leave Request - Write ACL
Acl({
    $id: Now.ID['leave_request_write'],
    type: 'record',
    table: 'x_1915979_employee_leave_request',
    operation: 'write',
    roles: [leave_employee, leave_manager, leave_hr_admin],
    active: true
})

// Leave Request - Create ACL
Acl({
    $id: Now.ID['leave_request_create'],
    type: 'record',
    table: 'x_1915979_employee_leave_request',
    operation: 'create',
    roles: [leave_employee, leave_manager, leave_hr_admin],
    active: true
})

// Leave Request - Delete ACL  
Acl({
    $id: Now.ID['leave_request_delete'],
    type: 'record',
    table: 'x_1915979_employee_leave_request',
    operation: 'delete',
    roles: [leave_hr_admin],
    active: true
})