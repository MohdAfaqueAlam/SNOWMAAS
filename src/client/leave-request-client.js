function onLoad() {
    // Set default employee to current user on new records
    if (g_form.isNewRecord()) {
        g_form.setValue('employee', g_user.userID);
        g_form.setReadOnly('employee', true);
        
        // Set start date to today by default
        var today = new Date();
        var todayStr = today.getFullYear() + '-' + 
            String(today.getMonth() + 1).padStart(2, '0') + '-' + 
            String(today.getDate()).padStart(2, '0');
        g_form.setValue('start_date', todayStr);
        
        // Add helpful information message
        g_form.addInfoMessage('Please select your leave type and dates. The system will automatically calculate the number of days and assign to your manager for approval.');
    }
    
    // Make approval fields read-only for employees
    if (!g_user.hasRole('x_1915979_employee.leave_manager') && !g_user.hasRole('x_1915979_employee.leave_hr_admin')) {
        g_form.setReadOnly('status', true);
        g_form.setReadOnly('manager_comments', true);
        g_form.setReadOnly('approved_by', true);
        g_form.setReadOnly('approved_on', true);
    }
    
    // Show/hide manager comments based on status
    updateManagerCommentsVisibility();
}

function onChange(control, oldValue, newValue, isLoading, isTemplate) {
    if (isLoading) return;
    
    if (control == 'start_date' || control == 'end_date') {
        // Validate that end date is not before start date
        var startDate = g_form.getValue('start_date');
        var endDate = g_form.getValue('end_date');
        
        if (startDate && endDate) {
            if (new Date(endDate) < new Date(startDate)) {
                g_form.showErrorBox('end_date', 'End date cannot be before start date');
                g_form.setValue('end_date', '');
                return false;
            } else {
                g_form.hideErrorBox('end_date');
            }
        }
        
        // Automatically calculate days when both dates are set
        if (startDate && endDate) {
            calculateLeaveDays();
        }
    }
    
    if (control == 'status') {
        updateManagerCommentsVisibility();
    }
    
    if (control == 'leave_type') {
        // Show information about the selected leave type
        if (newValue) {
            var leaveTypeGR = new GlideRecord('x_1915979_employee_leave_type');
            if (leaveTypeGR.get(newValue)) {
                var message = 'Leave Type: ' + leaveTypeGR.getDisplayValue('name');
                if (leaveTypeGR.getValue('max_days_per_year') > 0) {
                    message += ' (Max: ' + leaveTypeGR.getValue('max_days_per_year') + ' days/year)';
                }
                if (leaveTypeGR.getValue('advance_notice_days') > 0) {
                    message += ' - Requires ' + leaveTypeGR.getValue('advance_notice_days') + ' days advance notice';
                }
                g_form.addInfoMessage(message);
            }
        }
    }
}

function calculateLeaveDays() {
    var startDate = g_form.getValue('start_date');
    var endDate = g_form.getValue('end_date');
    
    if (startDate && endDate) {
        var start = new Date(startDate);
        var end = new Date(endDate);
        var daysDiff = Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
        
        if (daysDiff > 0) {
            g_form.setValue('days_requested', daysDiff);
        }
    }
}

function updateManagerCommentsVisibility() {
    var status = g_form.getValue('status');
    
    if (status == 'denied') {
        g_form.setDisplay('manager_comments', true);
        g_form.setMandatory('manager_comments', true);
    } else {
        g_form.setDisplay('manager_comments', status == 'approved' && g_form.getValue('manager_comments'));
        g_form.setMandatory('manager_comments', false);
    }
}