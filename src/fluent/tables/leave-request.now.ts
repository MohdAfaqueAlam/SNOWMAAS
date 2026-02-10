import '@servicenow/sdk/global'
import { Table, StringColumn, DateColumn, DateTimeColumn, ReferenceColumn, IntegerColumn, BooleanColumn } from '@servicenow/sdk/core'

export const x_1915979_employee_leave_request = Table({
    name: 'x_1915979_employee_leave_request',
    label: 'Leave Request',
    schema: {
        employee: ReferenceColumn({ 
            label: 'Employee', 
            referenceTable: 'sys_user',
            mandatory: true 
        }),
        leave_type: ReferenceColumn({ 
            label: 'Leave Type', 
            referenceTable: 'x_1915979_employee_leave_type',
            mandatory: true 
        }),
        start_date: DateColumn({ 
            label: 'Start Date',
            mandatory: true 
        }),
        end_date: DateColumn({ 
            label: 'End Date',
            mandatory: true 
        }),
        days_requested: IntegerColumn({ 
            label: 'Days Requested',
            read_only: true
        }),
        reason: StringColumn({ 
            label: 'Reason',
            maxLength: 1000 
        }),
        status: StringColumn({
            label: 'Status',
            choices: {
                pending: { label: 'Pending', sequence: 0 },
                approved: { label: 'Approved', sequence: 1 },
                denied: { label: 'Denied', sequence: 2 },
                cancelled: { label: 'Cancelled', sequence: 3 }
            },
            default: 'pending',
            mandatory: true
        }),
        manager: ReferenceColumn({ 
            label: 'Manager', 
            referenceTable: 'sys_user'
        }),
        manager_comments: StringColumn({ 
            label: 'Manager Comments',
            maxLength: 1000 
        }),
        approved_by: ReferenceColumn({ 
            label: 'Approved By', 
            referenceTable: 'sys_user',
            read_only: true
        }),
        approved_on: DateTimeColumn({ 
            label: 'Approved On',
            read_only: true
        }),
        is_emergency: BooleanColumn({ 
            label: 'Emergency Leave',
            default: false
        })
    },
    display: 'employee',
    extensible: false
})