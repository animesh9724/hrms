-- ========== 1. PROJECT TABLE (Enhanced) ==========
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    org_unit_id UUID NOT NULL REFERENCES org_units(id),
    
    -- Identification
    code VARCHAR(32) NOT NULL UNIQUE,          -- PROJ-2024-001
    name VARCHAR(255) NOT NULL,
    short_name VARCHAR(100),                   -- For displays
    description TEXT,
    
    -- Classification
    status VARCHAR(32) NOT NULL DEFAULT 'PLANNING',  -- PLANNING, ACTIVE, ON_HOLD, COMPLETED, CANCELLED
    priority VARCHAR(16) NOT NULL DEFAULT 'MEDIUM',  -- LOW, MEDIUM, HIGH, CRITICAL
    category VARCHAR(32) NOT NULL,             -- CLIENT, INTERNAL, R&D, SUPPORT, MAINTENANCE
    sub_category VARCHAR(32),                  -- e.g., "MOBILE_APP", "WEBSITE", "INFRASTRUCTURE"
    
    -- Project Management
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    actual_start_date DATE,                    -- When project actually started
    actual_end_date DATE,                      -- When project actually ended
    estimated_hours DECIMAL(10,2),             -- Initial estimate
    actual_hours DECIMAL(10,2) DEFAULT 0,      -- Tracked hours
    
    -- Financials (if needed)
    estimated_budget DECIMAL(15,2),                     -- Project budget
    currency VARCHAR(3) DEFAULT 'USD',
    cost_center VARCHAR(50),                  -- For accounting
    
    -- People
    project_manager_id UUID REFERENCES users(id),  -- Replaces supervisor_id
    project_lead_id UUID REFERENCES users(id),     -- Technical lead
    sponsor_id UUID REFERENCES users(id),          -- Business sponsor/owner
    client_id UUID,                                 -- FK to clients table (if exists)
    
    -- Tracking
    progress DECIMAL(5,2) DEFAULT 0,          -- 0-100 percentage
    health_status VARCHAR(20) DEFAULT 'GREEN', -- GREEN, YELLOW, RED (traffic light)
    last_review_date DATE,
    next_review_date DATE,
    
    -- Metadata
    tags JSONB DEFAULT '[]',                  -- ["urgent", "q2-2024", "enterprise"]
    external_reference VARCHAR(255),          -- External project ID (Jira, Asana, etc.)
    confidentiality_level VARCHAR(20) DEFAULT 'INTERNAL', -- INTERNAL, CONFIDENTIAL, SECRET
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    archived_at TIMESTAMP,
    
    -- Constraints
    CONSTRAINT valid_progress CHECK (progress >= 0 AND progress <= 100),
    CONSTRAINT end_after_start CHECK (end_date >= start_date),
    
    -- Indexes
    INDEX idx_project_org (org_unit_id),
    INDEX idx_project_status (status),
    INDEX idx_project_dates (start_date, end_date),
    INDEX idx_project_manager (project_manager_id)
);

-- ========== PROJECT PARTICIPANTS (Unified Table) ==========
CREATE TABLE project_participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    person_id UUID NOT NULL REFERENCES persons(id),
    
    -- Participant Classification
    participant_type VARCHAR(50) NOT NULL,  
    -- TEAM_MEMBER, LEADERSHIP_ROLE, STAKEHOLDER, CONSULTANT
    
    -- Role details (different meanings per type)
    role VARCHAR(50) NOT NULL,  -- Specific role name
    role_category VARCHAR(50),  -- For grouping: ENGINEERING, DESIGN, MANAGEMENT, ADVISORY
    
    -- Allocation (only for TEAM_MEMBER)
    allocation_percentage INT CHECK (
        (participant_type = 'TEAM_MEMBER' AND allocation_percentage BETWEEN 1 AND 100)
        OR (participant_type != 'TEAM_MEMBER' AND allocation_percentage IS NULL)
    ),
    
    -- Time commitment (for all except STAKEHOLDER)
    time_commitment VARCHAR(50),  -- FULL_TIME, PART_TIME, AD_HOC, AS_NEEDED
    planned_hours_per_week DECIMAL(5,2),
    
    -- Dates
    start_date DATE NOT NULL,
    end_date DATE,
    
    -- Responsibilities & Authority
    responsibilities TEXT,
    authority_level VARCHAR(50),  -- DECISION_MAKER, APPROVER, CONSULTED, INFORMED
    
    -- Status
    is_active BOOLEAN DEFAULT true,
    is_billable BOOLEAN DEFAULT false,  -- Only for billable resources
    
    -- Performance & Involvement
    involvement_level VARCHAR(50),  -- HIGH, MEDIUM, LOW (for stakeholders)
    performance_rating DECIMAL(3,2),
    
    -- Metadata
    notes TEXT,
    tags JSONB DEFAULT '[]',
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT valid_team_member_allocation CHECK (
        participant_type != 'TEAM_MEMBER' OR allocation_percentage IS NOT NULL
    ),
    
    -- Indexes
    INDEX idx_participants_project (project_id),
    INDEX idx_participants_person (person_id),
    INDEX idx_participants_type (participant_type),
    UNIQUE(project_id, person_id, participant_type, role)
);


-- ========== 3. PROJECT LINKS (Enhanced) ==========
CREATE TABLE project_links (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    
    -- Link info
    url VARCHAR(512) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    link_type VARCHAR(50) NOT NULL,           -- DOCUMENTATION, REPOSITORY, DESIGN, PRODUCTION, STAGING
    category VARCHAR(50),                     -- DEVELOPMENT, TESTING, DEPLOYMENT, MONITORING
    
    -- Access info
    requires_auth BOOLEAN DEFAULT false,
    auth_type VARCHAR(50),                    -- BASIC, OAUTH, API_KEY
    
    -- Metadata
    is_active BOOLEAN DEFAULT true,
    last_verified_at TIMESTAMP,
    
    created_by UUID REFERENCES persons(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Indexes
    INDEX idx_links_project (project_id),
    INDEX idx_links_type (link_type)
);

-- ========== 4. PROJECT FILES (Enhanced) ==========
CREATE TABLE project_files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    
    -- File info
    file_url VARCHAR(512) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_type VARCHAR(100),                   -- MIME type: application/pdf, image/png
    file_size BIGINT,                         -- In bytes
    file_extension VARCHAR(20),
    
    -- Classification
    category VARCHAR(50) NOT NULL,            -- REQUIREMENT, DESIGN, CONTRACT, DELIVERABLE, REPORT
    sub_category VARCHAR(50),                 -- WIREFRAME, MOCKUP, FINAL_DESIGN
    version VARCHAR(20),                      -- v1.0, v2.1
    is_latest_version BOOLEAN DEFAULT true,
    previous_version_id UUID REFERENCES project_files(id),  -- For version tracking
    
    -- Access & Security
    access_level VARCHAR(20) DEFAULT 'TEAM',  -- PUBLIC, TEAM, RESTRICTED
    is_encrypted BOOLEAN DEFAULT false,
    
    -- Metadata
    description TEXT,
    tags JSONB DEFAULT '[]',
    
    uploaded_by UUID REFERENCES persons(id),
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_modified_at TIMESTAMP,
    
    -- Indexes
    INDEX idx_files_project (project_id),
    INDEX idx_files_category (category),
    INDEX idx_files_uploaded (uploaded_at)
);

-- ========== 5. PROJECT UPDATES / NOTES (NEW - Important!) ==========
CREATE TABLE project_updates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    
    -- Update content
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    update_type VARCHAR(50) DEFAULT 'STATUS_UPDATE',  -- STATUS_UPDATE, RISK, ISSUE, DECISION, MEETING_MINUTES
    
    -- Status fields (for risk/issues)
    severity VARCHAR(20),                      -- LOW, MEDIUM, HIGH, CRITICAL
    status VARCHAR(20) DEFAULT 'OPEN',        -- OPEN, IN_PROGRESS, RESOLVED, CLOSED
    resolution TEXT,
    
    -- Associated items
    milestone_id UUID REFERENCES project_milestones(id),
    linked_to UUID REFERENCES project_updates(id),  -- For threading
    
    -- People
    created_by UUID REFERENCES persons(id),
    assigned_to UUID REFERENCES persons(id),   -- Who's handling this issue
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP,
    
    -- Indexes
    INDEX idx_updates_project (project_id),
    INDEX idx_updates_type (update_type),
    INDEX idx_updates_created (created_at)
);