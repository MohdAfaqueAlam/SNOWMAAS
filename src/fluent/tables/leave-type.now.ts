import '@servicenow/sdk/global'
import { Table, StringColumn, IntegerColumn, BooleanColumn } from '@servicenow/sdk/core'

export const x_1915979_employee_leave_type = Table({
    name: 'x_1915979_employee_leave_type',
    label: 'Leave Type',
    schema: {
        name: StringColumn({ 
            label: 'Name',
            mandatory: true,
            unique: true,
            maxLength: 100
        }),
        description: StringColumn({ 
            label: 'Description',
            maxLength: 500 
        }),
        max_days_per_year: IntegerColumn({ 
            label: 'Max Days Per Year',
            default: 25
        }),
        requires_approval: BooleanColumn({ 
            label: 'Requires Approval',
            default: true
        }),
        advance_notice_days: IntegerColumn({ 
            label: 'Advance Notice Required (Days)',
            default: 7
        }),
        active: BooleanColumn({ 
            label: 'Active',
            default: true
        })
    },
    display: 'name',
    extensible: false
})