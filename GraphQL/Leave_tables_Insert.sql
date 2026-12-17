# ========== SIMPLE DATABASE SCHEMA ==========

-- ========== ENHANCED TABLES FOR YOUR USE CASES ==========

-- Organizations
-- 1. Organizations: The top-level tenant
-- Stores the configuration for which IAM to use for each client
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    -- on run-time we will determine org by slug, email domain, or code (most likely code if org has no choice)
    slug VARCHAR(100) UNIQUE NOT NULL, -- used for subdomain/URL (e.g., 'acme')
    email_domain VARCHAR(255) UNIQUE NOT NULL, -- optional domain restriction for signups
    code VARCHAR(255) UNIQUE NOT NULL, -- optional domain restriction for signups
    -- IAM Configuration
    iam_type VARCHAR(20) NOT NULL, -- 'keycloak' or 'casdoor'
    iam_issuer_url TEXT NOT NULL,  -- The base URL of the IAM
    iam_client_id TEXT NOT NULL,   -- The Client ID registered in their IAM
    iam_client_secret TEXT,        -- Encrypted secret if using Authorization Code flow
    
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
);

-- 2. Organization Units (Departments/Teams)
-- Synced from Keycloak Groups or Casdoor Organizations
CREATE TABLE org_units (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    org_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    external_id VARCHAR(255) NOT NULL, -- The UUID/ID from Keycloak/Casdoor
    name VARCHAR(255) NOT NULL,
    parent_unit_id UUID REFERENCES org_units(id), -- For hierarchical structures
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- Ensures a unit ID is unique within the context of its own IAM source
    UNIQUE(org_id, external_id)
);

-- 3. Users: The Profile Link
-- Does NOT store passwords. Only links the IAM identity to your functional data.
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    org_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    org_unit_id UUID REFERENCES org_units(id) ON DELETE SET NULL,
    
    -- Identity Link
    external_sub VARCHAR(255) NOT NULL, -- The 'sub' claim from Keycloak/Casdoor JWT
    email VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Ensure the same IAM user isn't duplicated in the same tenant
    UNIQUE(org_id, external_sub)
);

-- Indices for performance
-- Every query will use org_id, so these are mandatory
CREATE INDEX idx_org_units_org_id ON org_units(org_id);
CREATE INDEX idx_users_org_id ON users(org_id);
CREATE INDEX idx_users_external_sub ON users(external_sub);

-- Leave Types
CREATE TABLE leave_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id),
    code VARCHAR(10) NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    
    -- Eligibility rules
    applicable_categories JSONB NOT NULL,  -- Array of categories
    applicable_work_arrangements JSONB NOT NULL,  -- Array of arrangements
    applicable_genders JSONB,  -- NULL means all genders
    min_service_months INT DEFAULT 0,
    requires_marriage_proof BOOLEAN DEFAULT false,
    
    -- Usage rules
    requires_approval BOOLEAN DEFAULT true,
    requires_documentation BOOLEAN DEFAULT false,
    min_notice_days INT DEFAULT 1,
    max_consecutive_days INT,
    can_split BOOLEAN DEFAULT true,
    
    is_active BOOLEAN DEFAULT true,
    display_order INT DEFAULT 0,
    color VARCHAR(20) DEFAULT '#000000',
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Leave Policies
CREATE TABLE leave_policies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    code VARCHAR(50) NOT NULL,
    
    -- Target audience
    employment_category VARCHAR(20) NOT NULL,
    work_arrangement VARCHAR(20) NOT NULL,
    part_time_hours INT,  -- Specific hours for PART_TIME (10,15,20,25,30,35)
    applicable_genders JSONB,  -- NULL means all genders
    
    -- Rules
    probation_period_months INT DEFAULT 3,
    leave_during_probation BOOLEAN DEFAULT false,
    accrual_frequency VARCHAR(20) DEFAULT 'MONTHLY',
    accrual_day_of_month INT DEFAULT 1,
    can_carry_forward BOOLEAN DEFAULT false,
    carry_forward_limit_days DECIMAL(5,2),
    carry_forward_expiry_months INT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Leave Entitlements (links policies to leave types)
CREATE TABLE leave_entitlements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    policy_id UUID REFERENCES leave_policies(id),
    leave_type_id UUID REFERENCES leave_types(id),
    
    entitlement_days DECIMAL(5,2) NOT NULL,
    pro_rata_calculation VARCHAR(30) DEFAULT 'BASED_ON_HOURS',
    pro_rata_base_hours INT DEFAULT 40,
    max_balance_cap DECIMAL(5,2),
    min_days_per_request INT DEFAULT 0.5,
    max_days_per_request INT,
    requires_manager_approval BOOLEAN DEFAULT true,
    auto_approve_for_days DECIMAL(5,2),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Leave Balances (CRITICAL - this is where we track actual leave)
CREATE TABLE leave_balances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    person_id UUID REFERENCES persons(id),
    leave_type_id UUID REFERENCES leave_types(id),
    
    -- Current fiscal year
    fiscal_year INT NOT NULL,
    valid_from DATE NOT NULL,
    valid_until DATE NOT NULL,
    
    -- Balance components
    opening_balance DECIMAL(5,2) DEFAULT 0,  -- Carried forward
    accrued_ytd DECIMAL(5,2) DEFAULT 0,      -- Accrued this year
    used_ytd DECIMAL(5,2) DEFAULT 0,         -- Used this year
    adjusted_ytd DECIMAL(5,2) DEFAULT 0,     -- Manual adjustments
    current_balance DECIMAL(5,2) DEFAULT 0,  -- Calculated: opening + accrued - used + adjusted
    
    -- Pro-rata calculations
    pro_rata_factor DECIMAL(5,4) DEFAULT 1.0,
    effective_entitlement DECIMAL(5,2) DEFAULT 0,
    
    -- Carry forward info
    will_carry_forward BOOLEAN DEFAULT false,
    carry_forward_amount DECIMAL(5,2),
    carry_forward_expiry DATE,
    
    -- Accrual tracking
    last_accrual_date DATE,
    next_accrual_date DATE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(person_id, leave_type_id, fiscal_year)
);

-- Monthly accrual records (to track monthly accruals)
CREATE TABLE monthly_accruals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    leave_balance_id UUID REFERENCES leave_balances(id),
    month DATE NOT NULL,  -- First day of month
    accrual_days DECIMAL(5,2) NOT NULL,
    pro_rata_applied BOOLEAN DEFAULT true,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Leave Requests
CREATE TABLE leave_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_number VARCHAR(50) UNIQUE NOT NULL,
    person_id UUID REFERENCES persons(id),
    leave_type_id UUID REFERENCES leave_types(id),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    start_period VARCHAR(20) NOT NULL,
    end_period VARCHAR(20) NOT NULL,
    total_days DECIMAL(5,2) NOT NULL,
    reason TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'PENDING',
    approved_by UUID REFERENCES persons(id),
    approved_at TIMESTAMP,
    rejected_by UUID REFERENCES persons(id),
    rejected_at TIMESTAMP,
    rejection_reason TEXT,
    is_medical BOOLEAN DEFAULT false,
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    cancelled_at TIMESTAMP
);

-- Leave Documents
CREATE TABLE leave_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    leave_request_id UUID REFERENCES leave_requests(id),
    document_type VARCHAR(50) NOT NULL,
    file_url TEXT NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Holidays
CREATE TABLE holidays (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id),
    date DATE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    is_recurring BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- Insert organization
INSERT INTO organizations (id, name, code, default_full_time_hours, fiscal_year_start_month) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'Tech Innovations Inc.', 'TECH', 40, 1);

-- Insert leave types (standard types for all categories)
INSERT INTO leave_types (id, organization_id, code, name, description, applicable_categories, applicable_work_arrangements, 
applicable_genders, min_service_months, requires_marriage_proof, requires_approval, requires_documentation, 
min_notice_days, max_consecutive_days, can_split, is_active, display_order, color) VALUES
-- Annual Leave
('110e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'AL', 'Annual Leave', 'Paid time off for vacation', 
 '["EMPLOYEE", "CONSULTANT", "INTERN", "CONTRACTOR"]',
 '["FULL_TIME", "PART_TIME"]',
 NULL,
 0,
 false,
 true,
 false,
 14,
 15,
 true,
 true,
 1,
 '#4CAF50'),

-- Sick Leave
('110e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440000', 'SL', 'Sick Leave', 'Leave for illness', 
 '["EMPLOYEE", "CONSULTANT", "INTERN", "CONTRACTOR"]',
 '["FULL_TIME", "PART_TIME"]',
 NULL,
 0,
 false,
 true,
 true,
 0,
 5,
 true,
 true,
 2,
 '#FF9800'),

-- Maternity Leave (for females only)
('110e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440000', 'ML', 'Maternity Leave', 'Leave for childbirth', 
 '["EMPLOYEE", "CONSULTANT"]',
 '["FULL_TIME", "PART_TIME"]',
 '["FEMALE"]',
 12,
 false,
 true,
 true,
 60,
 180,
 false,
 true,
 3,
 '#E91E63'),

-- Paternity Leave (for males only)
('110e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440000', 'PL', 'Paternity Leave', 'Leave for new fathers', 
 '["EMPLOYEE", "CONSULTANT"]',
 '["FULL_TIME", "PART_TIME"]',
 '["MALE"]',
 12,
 false,
 true,
 true,
 30,
 30,
 false,
 true,
 4,
 '#2196F3'),

-- Casual Leave
('110e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440000', 'CL', 'Casual Leave', 'For personal reasons', 
 '["EMPLOYEE", "CONSULTANT", "INTERN"]',
 '["FULL_TIME", "PART_TIME"]',
 NULL,
 3,
 false,
 true,
 false,
 1,
 3,
 true,
 true,
 5,
 '#9C27B0');

 -- Insert leave policies for different employment types
INSERT INTO leave_policies (id, organization_id, name, 
description, code, employment_category, work_arrangement, 
part_time_hours, applicable_genders, probation_period_months, leave_during_probation, accrual_frequency, accrual_day_of_month, 
can_carry_forward, carry_forward_limit_days, carry_forward_expiry_months) VALUES
-- Policy 1: Full-time Employees
('220e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'Full-time Employee Policy', 
'Standard policy for full-time employees', 'POL-EMP-FT', 'EMPLOYEE', 'FULL_TIME', NULL, NULL, 3, false, 'MONTHLY', 1, 
true, 7.5, 12),

-- Policy 2: Part-time Employees (20 hours)
('220e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440000', 'Part-time Employee Policy (20hrs)',
 'Policy for part-time employees working 20hrs/week', 'POL-EMP-PT20', 'EMPLOYEE', 'PART_TIME', 20, NULL, 3, false, 'MONTHLY', 1, 
false, NULL, NULL),

-- Policy 3: Part-time Employees (30 hours)
('220e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440000', 'Part-time Employee Policy (30hrs)', 
'Policy for part-time employees working 30hrs/week', 'POL-EMP-PT30', 'EMPLOYEE', 'PART_TIME', 30, NULL, 3, false, 'MONTHLY', 1, 
false, NULL, NULL),

-- Policy 4: Interns (Full-time)
('220e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440000', 'Intern Policy', 
'Policy for interns', 'POL-INTERN-FT', 'INTERN', 'FULL_TIME', NULL, NULL, 0, false, 'MONTHLY', 1, 
false, NULL, NULL),

-- Policy 5: Consultants
('220e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440000', 'Consultant Policy',
'Policy for consultants', 'POL-CON-FT', 'CONSULTANT', 'FULL_TIME', NULL, NULL, 1, false, 'MONTHLY', 1, 
false, NULL, NULL),

-- Policy 6: Contractors (No leave)
('220e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440000', 'Contractor Policy', 
'Policy for contractors - no paid leave', 'POL-CONTRACTOR', 'CONTRACTOR', 'FULL_TIME', NULL, NULL, 0, false, 'NONE', NULL, 
false, NULL, NULL);


-- Link policies to leave types with entitlements
INSERT INTO leave_entitlements (id, policy_id, leave_type_id, entitlement_days, pro_rata_calculation, pro_rata_base_hours, max_balance_cap, 
min_days_per_request, max_days_per_request, requires_manager_approval, 
auto_approve_for_days) VALUES
-- For Full-time Employees
-- Annual Leave: 15 days/year, can carry forward 7.5 days
('330e8400-e29b-41d4-a716-446655440001', '220e8400-e29b-41d4-a716-446655440001', '110e8400-e29b-41d4-a716-446655440001', 15.00, 'BASED_ON_HOURS', 40, 22.5, 0.5, 15, true, 2),
-- Sick Leave: 10 days/year, no carry forward
('330e8400-e29b-41d4-a716-446655440002', '220e8400-e29b-41d4-a716-446655440001', '110e8400-e29b-41d4-a716-446655440002', 10.00, 'BASED_ON_HOURS', 40, 15, 0.5, 5, true, 3),
-- Casual Leave: 5 days/year
('330e8400-e29b-41d4-a716-446655440003', '220e8400-e29b-41d4-a716-446655440001', '110e8400-e29b-41d4-a716-446655440005', 5.00, 'BASED_ON_HOURS', 40, 7.5, 0.5, 3, true, 1),

-- For Part-time Employees (20 hours/week)
-- Annual Leave: 15 × (20/40) = 7.5 days
('330e8400-e29b-41d4-a716-446655440004', '220e8400-e29b-41d4-a716-446655440002', '110e8400-e29b-41d4-a716-446655440001', 7.50, 'BASED_ON_HOURS', 40, 11.25, 0.5, 7.5, true, 1),
-- Sick Leave: 10 × (20/40) = 5 days
('330e8400-e29b-41d4-a716-446655440005', '220e8400-e29b-41d4-a716-446655440002', '110e8400-e29b-41d4-a716-446655440002', 5.00, 'BASED_ON_HOURS', 40, 7.5, 0.5, 2.5, true, 2),
-- Casual Leave: 5 × (20/40) = 2.5 days
('330e8400-e29b-41d4-a716-446655440006', '220e8400-e29b-41d4-a716-446655440002', '110e8400-e29b-41d4-a716-446655440005', 2.50, 'BASED_ON_HOURS', 40, 3.75, 0.5, 1.5, true, 1),

-- For Interns (reduced entitlements)
('330e8400-e29b-41d4-a716-446655440007', '220e8400-e29b-41d4-a716-446655440004', '110e8400-e29b-41d4-a716-446655440001', 5.00, 'FULL', 40, 5, 0.5, 5, true, 1),
('330e8400-e29b-41d4-a716-446655440008', '220e8400-e29b-41d4-a716-446655440004', '110e8400-e29b-41d4-a716-446655440002', 3.00, 'FULL', 40, 3, 0.5, 3, true, 2),

-- For Consultants
('330e8400-e29b-41d4-a716-446655440009', '220e8400-e29b-41d4-a716-446655440005', '110e8400-e29b-41d4-a716-446655440001', 10.00, 'BASED_ON_HOURS', 40, 15, 0.5, 10, true, 2),
('330e8400-e29b-41d4-a716-446655440010', '220e8400-e29b-41d4-a716-446655440005', '110e8400-e29b-41d4-a716-446655440002', 7.00, 'BASED_ON_HOURS', 40, 10, 0.5, 7, true, 3),

-- Contractors get no leave (no entitlements linked)

-- Insert 12 employees with various combinations
INSERT INTO persons (id, external_user_id, external_org_id, organization_id, email, name,
 employee_id, designation, joining_date, employment_status, category, work_arrangement, weekly_hours, gender, marital_status, manager_id) VALUES
-- ========== EMPLOYEES (Full-time) ==========
-- 1. Full-time employee joined in January
('440e8400-e29b-41d4-a716-446655440001', 'keycloak|001', 'org-tech', '550e8400-e29b-41d4-a716-446655440000', 'john.doe@tech.com', 'John Doe', 
'EMP001', 'Senior Developer', '2024-01-15', 'ACTIVE', 'EMPLOYEE', 'FULL_TIME', 40, 'MALE', 'MARRIED', NULL),

-- 2. Full-time employee joined in March (probation until June)
('440e8400-e29b-41d4-a716-446655440002', 'keycloak|002', 'org-tech', '550e8400-e29b-41d4-a716-446655440000', 'jane.smith@tech.com', 'Jane Smith', 
'EMP002', 'Product Manager', '2024-03-01', 'PROBATION', 'EMPLOYEE', 'FULL_TIME', 40, 'FEMALE', 'SINGLE', '440e8400-e29b-41d4-a716-446655440001'),

-- ========== EMPLOYEES (Part-time) ==========
-- 3. Part-time (20 hrs) joined in January
('440e8400-e29b-41d4-a716-446655440003', 'keycloak|003', 'org-tech', '550e8400-e29b-41d4-a716-446655440000', 'alice.brown@tech.com', 'Alice Brown', 
'EMP003', 'Designer', '2024-01-10', 'ACTIVE', 'EMPLOYEE', 'PART_TIME', 20, 'FEMALE', 'MARRIED', '440e8400-e29b-41d4-a716-446655440001'),

-- 4. Part-time (30 hrs) joined in July
('440e8400-e29b-41d4-a716-446655440004', 'keycloak|004', 'org-tech', '550e8400-e29b-41d4-a716-446655440000', 'bob.white@tech.com', 'Bob White', 
'EMP004', 'QA Engineer', '2024-07-15', 'ACTIVE', 'EMPLOYEE', 'PART_TIME', 30, 'MALE', 'SINGLE', '440e8400-e29b-41d4-a716-446655440001'),

-- 5. Part-time (15 hrs) joined in October
('440e8400-e29b-41d4-a716-446655440005', 'keycloak|005', 'org-tech', '550e8400-e29b-41d4-a716-446655440000', 'charlie.green@tech.com', 'Charlie Green', 
'EMP005', 'Content Writer', '2024-10-01', 'ACTIVE', 'EMPLOYEE', 'PART_TIME', 15, 'MALE', 'DIVORCED', '440e8400-e29b-41d4-a716-446655440002'),

-- ========== INTERNS ==========
-- 6. Intern (full-time) joined in July
('440e8400-e29b-41d4-a716-446655440006', 'keycloak|006', 'org-tech', '550e8400-e29b-41d4-a716-446655440000', 'diana.rose@tech.com', 'Diana Rose', 
'INT001', 'Software Intern', '2024-07-01', 'ACTIVE', 'INTERN', 'FULL_TIME', 40, 'FEMALE', 'SINGLE', '440e8400-e29b-41d4-a716-446655440001'),

-- 7. Intern (part-time 25 hrs) joined in March
('440e8400-e29b-41d4-a716-446655440007', 'keycloak|007', 'org-tech', '550e8400-e29b-41d4-a716-446655440000', 'edward.king@tech.com', 'Edward King', 
'INT002', 'Marketing Intern', '2024-03-15', 'ACTIVE', 'INTERN', 'PART_TIME', 25, 'MALE', 'SINGLE', '440e8400-e29b-41d4-a716-446655440002'),

-- ========== CONSULTANTS ==========
-- 8. Consultant (full-time) joined in January
('440e8400-e29b-41d4-a716-446655440008', 'keycloak|008', 'org-tech', '550e8400-e29b-41d4-a716-446655440000', 'frank.miller@tech.com', 'Frank Miller', 
'CON001', 'Security Consultant', '2024-01-01', 'ACTIVE', 'CONSULTANT', 'FULL_TIME', 40, 'MALE', 'MARRIED', NULL),

-- 9. Consultant (part-time 35 hrs) joined in October
('440e8400-e29b-41d4-a716-446655440009', 'keycloak|009', 'org-tech', '550e8400-e29b-41d4-a716-446655440000', 'grace.lee@tech.com', 'Grace Lee', 
'CON002', 'DevOps Consultant', '2024-10-10', 'ACTIVE', 'CONSULTANT', 'PART_TIME', 35, 'FEMALE', 'SINGLE', '440e8400-e29b-41d4-a716-446655440001'),

-- ========== CONTRACTORS ==========
-- 10. Contractor (full-time) joined in January
('440e8400-e29b-41d4-a716-446655440010', 'keycloak|010', 'org-tech', '550e8400-e29b-41d4-a716-446655440000', 'henry.ford@tech.com', 'Henry Ford', 
'CTR001', 'Contract Developer', '2024-01-01', 'ACTIVE', 'CONTRACTOR', 'FULL_TIME', 40, 'MALE', 'MARRIED', NULL),

-- 11. Contractor (part-time 10 hrs) joined in July
('440e8400-e29b-41d4-a716-446655440011', 'keycloak|011', 'org-tech', '550e8400-e29b-41d4-a716-446655440000', 'isabel.cruz@tech.com', 'Isabel Cruz', 
'CTR002', 'Contract Designer', '2024-07-01', 'ACTIVE', 'CONTRACTOR', 'PART_TIME', 10, 'FEMALE', 'SINGLE', '440e8400-e29b-41d4-a716-446655440001'),

-- 12. Pregnant employee for maternity leave test
('440e8400-e29b-41d4-a716-446655440012', 'keycloak|012', 'org-tech', '550e8400-e29b-41d4-a716-446655440000', 'sarah.johnson@tech.com', 'Sarah Johnson', 
'EMP006', 'Senior Manager', '2023-06-01', 'ACTIVE', 'EMPLOYEE', 'FULL_TIME', 40, 'FEMALE', 'MARRIED', NULL);


-- Function to calculate pro-rata factor
-- Pro-rata factor = weekly_hours / base_hours (usually 40)
-- For mid-year joiners: Additional pro-rata based on months worked

-- Let's manually calculate and insert leave balances for 2024
-- We'll calculate as of December 2024 (end of year)

INSERT INTO leave_balances (id, person_id, leave_type_id, fiscal_year, valid_from, valid_until, opening_balance, accrued_ytd, used_ytd, adjusted_ytd, current_balance, pro_rata_factor, effective_entitlement, will_carry_forward, carry_forward_amount, carry_forward_expiry, last_accrual_date, next_accrual_date) VALUES
-- ========== JOHN DOE (Full-time, joined Jan 15) ==========
-- Annual Leave: 15 days entitlement, worked full year
('550e8400-e29b-41d4-a716-446655440001', '440e8400-e29b-41d4-a716-446655440001', '110e8400-e29b-41d4-a716-446655440001', 2024, '2024-01-01', '2024-12-31', 
 2.5,  -- Opening balance (carried from 2023)
 15.0, -- Accrued YTD (full entitlement)
 8.0,  -- Used 8 days
 0.0,  -- No adjustments
 9.5,  -- Current: 2.5 + 15 - 8 = 9.5
 1.0,  -- Pro-rata factor (40/40)
 15.0, -- Effective entitlement
 true, -- Will carry forward
 7.5,  -- Max carry forward
 '2025-12-31', '2024-12-01', '2025-01-01'),

-- Sick Leave for John
('550e8400-e29b-41d4-a716-446655440002', '440e8400-e29b-41d4-a716-446655440001', '110e8400-e29b-41d4-a716-446655440002', 2024, '2024-01-01', '2024-12-31',
 0.0, 10.0, 3.0, 0.0, 7.0, 1.0, 10.0, false, NULL, NULL, '2024-12-01', '2025-01-01'),

-- ========== JANE SMITH (Full-time, joined Mar 1) ==========
-- Pro-rata: Joined March 1, so 10 months out of 12 = 10/12 = 0.8333
-- Annual Leave: 15 × 0.8333 = 12.5 days
('550e8400-e29b-41d4-a716-446655440003', '440e8400-e29b-41d4-a716-446655440002', '110e8400-e29b-41d4-a716-446655440001', 2024, '2024-01-01', '2024-12-31',
 0.0, 12.5, 5.0, 0.0, 7.5, 0.8333, 12.5, true, 5.0, '2025-12-31', '2024-12-01', '2025-01-01'),

-- ========== ALICE BROWN (Part-time 20hrs, joined Jan 10) ==========
-- Pro-rata factor: 20/40 = 0.5
-- Annual Leave: 15 × 0.5 = 7.5 days (full year)
('550e8400-e29b-41d4-a716-446655440004', '440e8400-e29b-41d4-a716-446655440003', '110e8400-e29b-41d4-a716-446655440001', 2024, '2024-01-01', '2024-12-31',
 0.0, 7.5, 2.0, 0.0, 5.5, 0.5, 7.5, false, NULL, NULL, '2024-12-01', '2025-01-01'),

-- ========== BOB WHITE (Part-time 30hrs, joined Jul 15) ==========
-- Double pro-rata: 
-- 1. Hours: 30/40 = 0.75
-- 2. Months: Joined Jul 15, so ~5.5 months ≈ 5.5/12 = 0.4583
-- Combined: 0.75 × 0.4583 = 0.3437
-- Annual Leave: 15 × 0.3437 = 5.16 days
('550e8400-e29b-41d4-a716-446655440005', '440e8400-e29b-41d4-a716-446655440004', '110e8400-e29b-41d4-a716-446655440001', 2024, '2024-01-01', '2024-12-31',
 0.0, 5.16, 1.0, 0.0, 4.16, 0.3437, 5.16, false, NULL, NULL, '2024-12-01', '2025-01-01'),

-- ========== DIANA ROSE (Intern, full-time, joined Jul 1) ==========
-- Interns get 5 days AL regardless of joining date
('550e8400-e29b-41d4-a716-446655440006', '440e8400-e29b-41d4-a716-446655440006', '110e8400-e29b-41d4-a716-446655440001', 2024, '2024-01-01', '2024-12-31',
 0.0, 5.0, 0.0, 0.0, 5.0, 1.0, 5.0, false, NULL, NULL, '2024-12-01', '2025-01-01'),

-- ========== EDWARD KING (Intern, part-time 25hrs, joined Mar 15) ==========
-- Hours: 25/40 = 0.625
-- Months: ~8.5/12 = 0.7083
-- Combined: 0.625 × 0.7083 = 0.4427
-- BUT interns get fixed 5 days, so: 5 × 0.4427 = 2.21 days
('550e8400-e29b-41d4-a716-446655440007', '440e8400-e29b-41d4-a716-446655440007', '110e8400-e29b-41d4-a716-446655440001', 2024, '2024-01-01', '2024-12-31',
 0.0, 2.21, 1.0, 0.0, 1.21, 0.4427, 2.21, false, NULL, NULL, '2024-12-01', '2025-01-01'),

-- ========== FRANK MILLER (Consultant, full-time, joined Jan 1) ==========
-- Consultants: 10 days AL
('550e8400-e29b-41d4-a716-446655440008', '440e8400-e29b-41d4-a716-446655440008', '110e8400-e29b-41d4-a716-446655440001', 2024, '2024-01-01', '2024-12-31',
 0.0, 10.0, 4.0, 0.0, 6.0, 1.0, 10.0, false, NULL, NULL, '2024-12-01', '2025-01-01'),

-- ========== GRACE LEE (Consultant, part-time 35hrs, joined Oct 10) ==========
-- Hours: 35/40 = 0.875
-- Months: ~2.5/12 = 0.2083
-- Combined: 0.875 × 0.2083 = 0.1823
-- Annual Leave: 10 × 0.1823 = 1.82 days
('550e8400-e29b-41d4-a716-446655440009', '440e8400-e29b-41d4-a716-446655440009', '110e8400-e29b-41d4-a716-446655440001', 2024, '2024-01-01', '2024-12-31',
 0.0, 1.82, 0.0, 0.0, 1.82, 0.1823, 1.82, false, NULL, NULL, '2024-12-01', '2025-01-01'),

-- ========== SARAH JOHNSON (Pregnant employee) ==========
-- Eligible for maternity leave (joined 2023-06-01, so >12 months service)
('550e8400-e29b-41d4-a716-446655440010', '440e8400-e29b-41d4-a716-446655440012', '110e8400-e29b-41d4-a716-446655440003', 2024, '2024-01-01', '2024-12-31',
 0.0, 180.0, 0.0, 0.0, 180.0, 1.0, 180.0, false, NULL, NULL, NULL, NULL);


 -- Show how monthly accruals work for John Doe (full-time, monthly accrual)
INSERT INTO monthly_accruals (id, leave_balance_id, month, accrual_days, pro_rata_applied, notes) VALUES
-- John gets 15/12 = 1.25 days per month
('660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '2024-01-01', 1.25, true, 'Monthly accrual'),
('660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', '2024-02-01', 1.25, true, 'Monthly accrual'),
('660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001', '2024-03-01', 1.25, true, 'Monthly accrual'),
-- ... continues for all months
('660e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440001', '2024-12-01', 1.25, true, 'Monthly accrual');



-- ========== QUERY 1: Get all employees with their leave balances ==========
SELECT 
    p.employee_id,
    p.name,
    p.category,
    p.work_arrangement,
    p.weekly_hours,
    p.joining_date,
    lt.name as leave_type,
    lb.current_balance,
    lb.effective_entitlement,
    ROUND((lb.current_balance / lb.effective_entitlement) * 100, 2) as percentage_remaining
FROM persons p
JOIN leave_balances lb ON p.id = lb.person_id
JOIN leave_types lt ON lb.leave_type_id = lt.id
WHERE lt.code = 'AL'  -- Annual Leave
ORDER BY p.category, p.work_arrangement, p.joining_date;

-- ========== QUERY 2: Show pro-rata calculations ==========
SELECT 
    p.name,
    p.category,
    p.work_arrangement,
    p.weekly_hours,
    p.joining_date,
    -- Calculate months worked in 2024
    EXTRACT(MONTH FROM AGE('2024-12-31', p.joining_date)) as months_worked,
    -- Hours pro-rata factor
    ROUND(p.weekly_hours::DECIMAL / 40, 4) as hours_factor,
    -- Time pro-rata factor (months worked / 12)
    ROUND(
        CASE 
            WHEN p.joining_date < '2024-01-01' THEN 1.0
            ELSE EXTRACT(MONTH FROM AGE('2024-12-31', p.joining_date)) / 12.0
        END, 4
    ) as time_factor,
    -- Combined pro-rata factor
    ROUND(
        (p.weekly_hours::DECIMAL / 40) * 
        CASE 
            WHEN p.joining_date < '2024-01-01' THEN 1.0
            ELSE EXTRACT(MONTH FROM AGE('2024-12-31', p.joining_date)) / 12.0
        END, 4
    ) as combined_factor,
    lb.pro_rata_factor as stored_factor,
    lb.effective_entitlement
FROM persons p
JOIN leave_balances lb ON p.id = lb.person_id
JOIN leave_types lt ON lb.leave_type_id = lt.id
WHERE lt.code = 'AL'
ORDER BY p.joining_date;

-- ========== QUERY 3: Check maternity leave eligibility ==========
SELECT 
    p.name,
    p.gender,
    p.joining_date,
    -- Check if eligible for maternity leave
    CASE 
        WHEN p.gender = 'FEMALE' 
        AND p.category IN ('EMPLOYEE', 'CONSULTANT')
        AND EXTRACT(MONTH FROM AGE(CURRENT_DATE, p.joining_date)) >= 12
        THEN 'ELIGIBLE'
        ELSE 'NOT ELIGIBLE'
    END as maternity_eligibility,
    lb.effective_entitlement as maternity_days_entitled
FROM persons p
LEFT JOIN leave_balances lb ON p.id = lb.person_id 
    AND lb.leave_type_id = '110e8400-e29b-41d4-a716-446655440003'
WHERE p.gender = 'FEMALE';

-- ========== QUERY 4: Part-time employees summary ==========
SELECT 
    p.work_arrangement,
    p.weekly_hours,
    COUNT(DISTINCT p.id) as employee_count,
    ROUND(AVG(lb.pro_rata_factor), 4) as avg_pro_rata_factor,
    ROUND(AVG(lb.effective_entitlement), 2) as avg_annual_leave,
    ROUND(AVG(lb.current_balance), 2) as avg_balance_remaining
FROM persons p
JOIN leave_balances lb ON p.id = lb.person_id
JOIN leave_types lt ON lb.leave_type_id = lt.id
WHERE lt.code = 'AL'
    AND p.work_arrangement = 'PART_TIME'
GROUP BY p.work_arrangement, p.weekly_hours
ORDER BY p.weekly_hours;