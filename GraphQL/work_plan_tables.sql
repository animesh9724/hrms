CREATE TABLE work_plans (
    work_plan_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    project_id INT NOT NULL,
    period_type ENUM('Weekly', 'Bi-Monthly', 'Monthly'),
    period_start_date DATE NOT NULL,
    period_end_date DATE NOT NULL,
    
    -- Planning content
    objectives TEXT,
    key_tasks TEXT,
    total_planned_hours DECIMAL(5,2) DEFAULT 0,
    
    -- Status tracking
    plan_status ENUM('Draft', 'Active', 'Completed', 'Archived') DEFAULT 'Draft',
    
    -- Metadata
    created_by INT, -- Supervisor who created it
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (project_id) REFERENCES projects(project_id),
    FOREIGN KEY (created_by) REFERENCES users(user_id),
    
    UNIQUE KEY unique_user_project_period (user_id, project_id, period_type, period_start_date),
    INDEX idx_user_period (user_id, period_type, period_start_date),
    INDEX idx_project_period (project_id, period_type, period_start_date)
);


CREATE TABLE timesheets (
    timesheet_id INT PRIMARY KEY AUTO_INCREMENT,
    work_plan_id INT NOT NULL,
    
    -- Timesheet status
    timesheet_status ENUM('Draft', 'Submitted', 'Approved', 'Rejected', 'Paid') DEFAULT 'Draft',
    
    -- Supervisor approval
    approved_by INT,
    approved_date DATETIME,
    rejection_reason TEXT,
    
    -- Summary fields (calculated or manual)
    total_hours DECIMAL(6,2) DEFAULT 0,
    billable_hours DECIMAL(6,2) DEFAULT 0,
    overtime_hours DECIMAL(6,2) DEFAULT 0,
    
    -- Metadata
    submitted_date DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (work_plan_id) REFERENCES work_plans(work_plan_id),
    FOREIGN KEY (approved_by) REFERENCES users(user_id),
    FOREIGN KEY (client_id) REFERENCES clients(client_id),
    
    UNIQUE KEY unique_timesheet_plan (work_plan_id), -- One timesheet per work plan
    INDEX idx_approval_status (timesheet_status, approved_by),
);

CREATE TABLE timesheet_entries (
    entry_id INT PRIMARY KEY AUTO_INCREMENT,
    timesheet_id INT NOT NULL,
    
    -- Task details
    entry_date DATE NOT NULL,
    task_type VARCHAR(100) NOT NULL, -- e.g., 'Development', 'Testing', 'Meeting'
    task_description TEXT,
    
    -- Time breakdown
    regular_hours DECIMAL(4,2) DEFAULT 0,
    overtime_hours DECIMAL(4,2) DEFAULT 0,
    is_billable BOOLEAN DEFAULT TRUE,
    
    -- Metadata
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (timesheet_id) REFERENCES timesheets(timesheet_id) ON DELETE CASCADE,
    
    INDEX idx_timesheet_date (timesheet_id, entry_date),
    INDEX idx_task_type (task_type),
    INDEX idx_billable (is_billable)
);