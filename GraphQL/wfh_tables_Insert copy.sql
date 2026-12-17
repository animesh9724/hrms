-- ========== 1. WFH POLICY TYPES ==========
CREATE TABLE wfh_policy_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    
    -- Core calculation method
    calculation_method VARCHAR(50) NOT NULL, 
    -- DAYS_PER_MONTH, DAYS_PER_YEAR, DAYS_PER_QUARTER, 
    -- PERCENTAGE, DAYS_PER_WEEK, HYBRID, SPECIAL_DAYS_ONLY
    
    -- UI/UX
    icon VARCHAR(50),
    color VARCHAR(20),
    display_order INT DEFAULT 0,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ========== 2. WFH POLICIES (Main table) ==========
CREATE TABLE wfh_policies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id),
    
    -- Identification
    name VARCHAR(255) NOT NULL,
    code VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    
    -- WHO this policy applies to (Target audience)
    target_category VARCHAR(20) NOT NULL,  -- EMPLOYEE, CONSULTANT, INTERN, CONTRACTOR
    target_work_arrangement VARCHAR(20) NOT NULL, -- FULL_TIME, PART_TIME
    target_min_hours INT DEFAULT 0,  -- For part-time ranges
    target_max_hours INT DEFAULT 999,
    
    -- Policy Type
    policy_type_id UUID REFERENCES wfh_policy_types(id),
    
    -- Basic limits (depends on policy type)
    allowed_days INT,           -- For DAYS_PER_MONTH/YEAR/QUARTER
    allowed_percentage DECIMAL(5,2),  -- For PERCENTAGE (e.g., 50.00)
    allowed_days_per_week INT, -- For DAYS_PER_WEEK
    
    -- Special flags
    is_special_days_only BOOLEAN DEFAULT false,  -- For consultants
    is_hybrid BOOLEAN DEFAULT false,            -- Hybrid model
    is_fixed_schedule BOOLEAN DEFAULT false,    -- Fixed days (e.g., Mon-Wed office, Thu-Fri WFH)
    
    -- Approval rules
    requires_approval BOOLEAN DEFAULT true,
    auto_approve BOOLEAN DEFAULT false,
    min_notice_hours INT DEFAULT 24,
    max_consecutive_days INT,
    
    -- Advanced settings
    can_carry_forward BOOLEAN DEFAULT false,
    carry_forward_limit_days INT,
    carry_forward_expiry_months INT,
    
    -- Blackout periods (store as JSON)
    blackout_periods JSONB DEFAULT '[]',
    
    -- Validity
    valid_from DATE DEFAULT CURRENT_DATE,
    valid_until DATE,
    is_active BOOLEAN DEFAULT true,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT valid_hours_range CHECK (target_max_hours >= target_min_hours),
    CONSTRAINT valid_percentage CHECK (allowed_percentage IS NULL OR (allowed_percentage >= 0 AND allowed_percentage <= 100))
);

-- ========== 3. WFH POLICY RULES (For complex/hybrid policies) ==========
-- CREATE TABLE wfh_policy_rules (
--     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
--     policy_id UUID REFERENCES wfh_policies(id) ON DELETE CASCADE,
    
--     -- Rule definition
--     rule_type VARCHAR(50) NOT NULL,
--     -- DAYS_PER_WEEK, DAYS_PER_MONTH, DAYS_PER_QUARTER, DAYS_PER_YEAR,
--     -- PERCENTAGE, MAX_CONSECUTIVE_DAYS, SPECIAL_DAYS, BLACKOUT_PERIOD
    
--     value DECIMAL(10,2) NOT NULL,  -- e.g., 2 (days), 50.00 (percentage)
    
--     -- Additional configuration
--     period_unit VARCHAR(20),  -- WEEK, MONTH, QUARTER, YEAR, ROLLING_X_DAYS
--     calculation_base VARCHAR(50),  -- WORKING_DAYS, CALENDAR_DAYS
    
--     -- For special days (consultants)
--     special_dates JSONB,  -- ["2024-12-25", "2024-12-31"]
--     special_pattern VARCHAR(100),  -- "last_friday_of_month", "2nd_monday"
    
--     -- For fixed hybrid schedules
--     fixed_pattern JSONB,  -- {"office_days": [1,2,3], "wfh_days": [4,5]}
    
--     -- Priority and status
--     priority INT DEFAULT 1,
--     is_active BOOLEAN DEFAULT true,
    
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );

-- ========== 4. WFH REQUESTS (Main transaction table) ==========
CREATE TABLE wfh_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_number VARCHAR(50) UNIQUE NOT NULL,  -- WFH-2024-001
    
    -- Requester
    person_id UUID REFERENCES persons(id),
    wfh_policy_id UUID REFERENCES wfh_policies(id),  -- Policy at time of request
    
    -- Request details
    request_date DATE NOT NULL,
    request_type VARCHAR(20) DEFAULT 'FULL_DAY',  -- FULL_DAY, FIRST_HALF, SECOND_HALF
    reason TEXT NOT NULL,
    
    -- Special flags
    is_special_request BOOLEAN DEFAULT false,  -- For consultants' special days
    special_reason VARCHAR(255),  -- Why it's special (e.g., "doctor appointment")
    
    -- Location (optional)
    work_location VARCHAR(500),
    contact_number VARCHAR(20),
    
    -- Approval workflow
    status VARCHAR(20) DEFAULT 'PENDING',  -- PENDING, APPROVED, REJECTED, CANCELLED
    approved_by UUID REFERENCES persons(id),
    approved_at TIMESTAMP,
    rejected_by UUID REFERENCES persons(id),
    rejected_at TIMESTAMP,
    rejection_reason TEXT,
    
    -- For recurring requests (optional)
    is_recurring BOOLEAN DEFAULT false,
    recurrence_pattern VARCHAR(50),  -- WEEKLY, BIWEEKLY, MONTHLY
    recurrence_days JSONB,  -- [1,3] for Monday, Wednesday
    recurrence_end_date DATE,
    
    -- Audit trail
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    cancelled_at TIMESTAMP,
    
    -- Indexes for performance
    INDEX idx_person_date (person_id, request_date),
    INDEX idx_status_date (status, request_date),
    INDEX idx_policy_person (wfh_policy_id, person_id)
);



-- ========== SAMPLE POLICY TYPES ==========
INSERT INTO wfh_policy_types (code, name, description, calculation_method, display_order) VALUES
('DAYS_PER_MONTH', 'Days Per Month', 'Fixed number of WFH days per month', 'DAYS_PER_MONTH', 1),
('DAYS_PER_YEAR', 'Days Per Year', 'Fixed number of WFH days per year', 'DAYS_PER_YEAR', 2),
('DAYS_PER_QUARTER', 'Days Per Quarter', 'Fixed days per quarter', 'DAYS_PER_QUARTER', 3),
('PERCENTAGE', 'Percentage Based', 'Percentage of working days can be WFH', 'PERCENTAGE', 4),
('DAYS_PER_WEEK', 'Days Per Week', 'Fixed days per week (hybrid)', 'DAYS_PER_WEEK', 5),
('SPECIAL_DAYS_ONLY', 'Special Days Only', 'Only allowed on specific days', 'SPECIAL_DAYS_ONLY', 6),
('HYBRID_COMPLEX', 'Hybrid Complex', 'Multiple rules combined', 'HYBRID', 7);

-- ========== EXAMPLE POLICIES FOR DIFFERENT CATEGORIES ==========

-- 1. EMPLOYEE - FULL TIME - 2 days/month policy
INSERT INTO wfh_policies (
    id, organization_id, name, code, 
    target_category, target_work_arrangement, target_min_hours, target_max_hours,
    policy_type_id, allowed_days, requires_approval, is_active
) VALUES (
    'wfh-pol-emp-ft-2pm',
    'org-001',
    'Full-time Employee - 2 days/month',
    'POL-EMP-FT-2PM',
    'EMPLOYEE', 'FULL_TIME', 35, 45,
    (SELECT id FROM wfh_policy_types WHERE code = 'DAYS_PER_MONTH'),
    2, true, true
);

-- 2. EMPLOYEE - FULL TIME - 50% home office (hybrid)
INSERT INTO wfh_policies (
    id, organization_id, name, code,
    target_category, target_work_arrangement,
    policy_type_id, allowed_percentage, is_hybrid, requires_approval
) VALUES (
    'wfh-pol-emp-ft-50pct',
    'org-001',
    'Full-time Employee - 50% Hybrid',
    'POL-EMP-FT-50PCT',
    'EMPLOYEE', 'FULL_TIME',
    (SELECT id FROM wfh_policy_types WHERE code = 'PERCENTAGE'),
    50.00, true, true
);

-- Add policy rules for hybrid (max 3 consecutive days)
INSERT INTO wfh_policy_rules (policy_id, rule_type, value) VALUES
('wfh-pol-emp-ft-50pct', 'MAX_CONSECUTIVE_DAYS', 3);

-- 3. EMPLOYEE - PART TIME (20hrs) - 1 day/month
INSERT INTO wfh_policies (
    id, organization_id, name, code,
    target_category, target_work_arrangement, target_min_hours, target_max_hours,
    policy_type_id, allowed_days, requires_approval
) VALUES (
    'wfh-pol-emp-pt20-1pm',
    'org-001',
    'Part-time Employee (20hrs) - 1 day/month',
    'POL-EMP-PT20-1PM',
    'EMPLOYEE', 'PART_TIME', 20, 20,
    (SELECT id FROM wfh_policy_types WHERE code = 'DAYS_PER_MONTH'),
    1, true
);

-- 4. EMPLOYEE - PART TIME (30hrs) - 25 days/year
INSERT INTO wfh_policies (
    id, organization_id, name, code,
    target_category, target_work_arrangement, target_min_hours, target_max_hours,
    policy_type_id, allowed_days, requires_approval
) VALUES (
    'wfh-pol-emp-pt30-25py',
    'org-001',
    'Part-time Employee (30hrs) - 25 days/year',
    'POL-EMP-PT30-25PY',
    'EMPLOYEE', 'PART_TIME', 30, 30,
    (SELECT id FROM wfh_policy_types WHERE code = 'DAYS_PER_YEAR'),
    25, true
);

-- 5. CONSULTANT - SPECIAL DAYS ONLY
INSERT INTO wfh_policies (
    id, organization_id, name, code,
    target_category, target_work_arrangement,
    policy_type_id, is_special_days_only, requires_approval
) VALUES (
    'wfh-pol-cons-special',
    'org-001',
    'Consultant - Special Days Only',
    'POL-CON-SPECIAL',
    'CONSULTANT', 'FULL_TIME',
    (SELECT id FROM wfh_policy_types WHERE code = 'SPECIAL_DAYS_ONLY'),
    true, true
);

-- Add special days for consultants (last Friday of month + specific dates)
INSERT INTO wfh_policy_rules (policy_id, rule_type, special_pattern, special_dates) VALUES
('wfh-pol-cons-special', 'SPECIAL_DAYS', 'last_friday_of_month', NULL),
('wfh-pol-cons-special', 'SPECIAL_DAYS', 'fixed_dates', '["2024-12-25", "2024-12-31", "2024-01-26"]');

-- 6. INTERN - NO WFH (Policy exists but no days)
INSERT INTO wfh_policies (
    id, organization_id, name, code,
    target_category, target_work_arrangement,
    policy_type_id, allowed_days, requires_approval
) VALUES (
    'wfh-pol-intern-no',
    'org-001',
    'Intern - No WFH Allowed',
    'POL-INTERN-NO',
    'INTERN', 'FULL_TIME',
    (SELECT id FROM wfh_policy_types WHERE code = 'DAYS_PER_MONTH'),
    0, false  -- No approval needed since 0 days
);

-- 7. CONTRACTOR - QUARTERLY ALLOWANCE (5 days/quarter)
INSERT INTO wfh_policies (
    id, organization_id, name, code,
    target_category, target_work_arrangement,
    policy_type_id, allowed_days, requires_approval
) VALUES (
    'wfh-pol-contractor-q',
    'org-001',
    'Contractor - 5 days/quarter',
    'POL-CONTRACTOR-Q5',
    'CONTRACTOR', 'FULL_TIME',
    (SELECT id FROM wfh_policy_types WHERE code = 'DAYS_PER_QUARTER'),
    5, true
);

-- 8. COMPLEX HYBRID: 2 days/week AND max 8 days/month
INSERT INTO wfh_policies (
    id, organization_id, name, code,
    target_category, target_work_arrangement,
    policy_type_id, is_hybrid, requires_approval
) VALUES (
    'wfh-pol-hybrid-complex',
    'org-001',
    'Complex Hybrid - Multiple Rules',
    'POL-HYBRID-COMPLEX',
    'EMPLOYEE', 'FULL_TIME',
    (SELECT id FROM wfh_policy_types WHERE code = 'HYBRID_COMPLEX'),
    true, true
);

-- Add multiple rules for complex hybrid
INSERT INTO wfh_policy_rules (policy_id, rule_type, value, period_unit, priority) VALUES
('wfh-pol-hybrid-complex', 'DAYS_PER_WEEK', 2, 'WEEK', 1),
('wfh-pol-hybrid-complex', 'DAYS_PER_MONTH', 8, 'MONTH', 2),
('wfh-pol-hybrid-complex', 'MAX_CONSECUTIVE_DAYS', 3, NULL, 3);