import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Annual Leave Type
Record({
    $id: Now.ID['leave_type_annual'],
    table: 'x_1915979_employee_leave_type',
    data: {
        name: 'Annual Leave',
        description: 'Regular paid vacation days for employees',
        max_days_per_year: 25,
        requires_approval: true,
        advance_notice_days: 14,
        active: true
    }
})

// Sick Leave Type
Record({
    $id: Now.ID['leave_type_sick'],
    table: 'x_1915979_employee_leave_type',
    data: {
        name: 'Sick Leave',
        description: 'Leave for medical reasons',
        max_days_per_year: 12,
        requires_approval: false,
        advance_notice_days: 1,
        active: true
    }
})

// Maternity Leave Type
Record({
    $id: Now.ID['leave_type_maternity'],
    table: 'x_1915979_employee_leave_type',
    data: {
        name: 'Maternity Leave',
        description: 'Leave for new mothers',
        max_days_per_year: 120,
        requires_approval: true,
        advance_notice_days: 30,
        active: true
    }
})

// Emergency Leave Type
Record({
    $id: Now.ID['leave_type_emergency'],
    table: 'x_1915979_employee_leave_type',
    data: {
        name: 'Emergency Leave',
        description: 'Unexpected leave for family emergencies',
        max_days_per_year: 5,
        requires_approval: true,
        advance_notice_days: 0,
        active: true
    }
})