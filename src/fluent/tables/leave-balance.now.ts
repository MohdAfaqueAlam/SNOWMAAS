import '@servicenow/sdk/global'
import { Table, ReferenceColumn, IntegerColumn, StringColumn } from '@servicenow/sdk/core'

export const x_1915979_employee_leave_balance = Table({
    name: 'x_1915979_employee_leave_balance',
    label: 'Leave Balance',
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
        year: StringColumn({ 
            label: 'Year',
            mandatory: true,
            maxLength: 4
        }),
        allocated_days: IntegerColumn({ 
            label: 'Allocated Days',
            default: 0
        }),
        used_days: IntegerColumn({ 
            label: 'Used Days',
            default: 0
        }),
        remaining_days: IntegerColumn({ 
            label: 'Remaining Days',
            read_only: true
        })
    },
    display: 'employee',
    extensible: false
})