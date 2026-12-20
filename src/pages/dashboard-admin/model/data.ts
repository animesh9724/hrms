/**
 * Page: Dashboard Admin - Data
 * Dummy dataset and derived metrics for the admin dashboard
 */

export interface OrgUnitStats {
  totalEmployees: number;
  activeToday: number;
  onLeave: number;
  wfh: number;
  departments: number;
  activeProjects: number;
}

export interface MissingPunchPeriod {
  total: number;
  missingIn: number;
  missingOut: number;
}

export interface MissingPunchStats {
  today: MissingPunchPeriod;
  yesterday: MissingPunchPeriod;
  thisWeek: MissingPunchPeriod;
  thisMonth: MissingPunchPeriod;
}

export interface MissingPunchEmployee {
  name: string;
  department: string;
  type: string;
  date: string;
  status: 'pending' | 'critical';
}

export interface DepartmentBreakdownEntry {
  name: string;
  value: number;
  color: string;
}

export interface LeaveWfhTrendEntry {
  week: string;
  leave: number;
  wfh: number;
  overtime: number;
  totalAffected: number;
}

export interface OvertimeDepartmentEntry {
  department: string;
  count: number;
  percentage: number;
}

export interface CapacityMetrics {
  avgWeeklyOvertimeCount: number;
  peakOvertimeWeek: LeaveWfhTrendEntry;
  avgCapacityReduction: number;
  overtimeThreshold: number;
  isOvertimeHealthy: boolean;
  topDepartments: string[];
}

export interface ProjectStatusEntry {
  name: string;
  progress: number;
  status: 'on-track' | 'at-risk' | 'delayed';
  team: number;
  deadline: string;
}

export interface SupervisorWorkloadEntry {
  supervisor: string;
  teamSize: number;
  activeProjects: number;
  onTrack: number;
  atRisk: number;
  delayed: number;
  utilization: number;
}

export interface PerformanceTrendEntry {
  month: string;
  productivity: number;
  quality: number;
  onTime: number;
}

export interface ResourceHealthIssue {
  type: 'team' | 'project';
  name: string;
  issue: string;
  details: string;
  severity: 'critical' | 'warning';
  sortOrder: number;
  progress?: number;
}

export interface ResourceHealthSummary {
  totalResources: number;
  totalTeams: number;
  activeProjects: number;
  projectsOnTrack: number;
  projectsAtRisk: number;
  projectsDelayed: number;
  avgUtilization: number;
  utilizationTrend: string;
  overloadedTeams: number;
  criticalIssues: ResourceHealthIssue[];
}

/**
 * Dummy function to calculate team utilization from timesheet data
 * In production, this would query actual timesheet and attendance entities
 */
function calculateUtilizationFromTimesheets(supervisorName: string): number {
  // Simulate realistic utilization based on team characteristics
  const utilizationMap: Record<string, number> = {
    'John Smith': 87, // Well-balanced team
    'Sarah Johnson': 92, // High performing, near capacity
    'Mike Davis': 78, // Underutilized or new team
    'Lisa Brown': 95, // At capacity, well-managed
    'Tom Wilson': 82, // Growing team
  };

  // Return calculated utilization, or random if supervisor not found
  return utilizationMap[supervisorName] || Math.floor(Math.random() * 20) + 75;
}

/**
 * Dummy function to determine if team is overloaded based on metrics
 */
function isTeamOverloaded(metrics: {
  utilization: number;
  activeProjects: number;
  teamSize: number;
  projectsAtRisk: number;
  projectsDelayed: number;
}): boolean {
  // Rule 1: Utilization over 95%
  if (metrics.utilization > 95) return true;

  // Rule 2: High utilization + problem projects
  if (
    metrics.utilization > 90 &&
    metrics.projectsAtRisk + metrics.projectsDelayed > 1
  ) {
    return true;
  }

  // Rule 3: Too many projects for team size
  const projectsPerPerson = metrics.activeProjects / metrics.teamSize;
  if (projectsPerPerson > 0.5 && metrics.utilization > 85) {
    return true;
  }

  return false;
}

/**
 * Generate resource health summary based on supervisor workload data
 */
function generateResourceHealthSummary(
  supervisors: SupervisorWorkloadEntry[],
  projects: ProjectStatusEntry[]
): ResourceHealthSummary {
  // Calculate aggregated metrics
  const totalResources = supervisors.reduce((sum, s) => sum + s.teamSize, 0);
  const totalProjects = supervisors.reduce(
    (sum, s) => sum + s.activeProjects,
    0
  );
  const projectsOnTrack = supervisors.reduce((sum, s) => sum + s.onTrack, 0);
  const projectsAtRisk = supervisors.reduce((sum, s) => sum + s.atRisk, 0);
  const projectsDelayed = supervisors.reduce(
    (sum, s) => sum + s.delayed,
    0
  );

  // Calculate average utilization
  const avgUtilization = Math.round(
    supervisors.reduce((sum, s) => sum + s.utilization, 0) / supervisors.length
  );

  // Identify overloaded teams
  const overloadedTeams = supervisors.filter((supervisor) =>
    isTeamOverloaded({
      utilization: supervisor.utilization,
      activeProjects: supervisor.activeProjects,
      teamSize: supervisor.teamSize,
      projectsAtRisk: supervisor.atRisk,
      projectsDelayed: supervisor.delayed,
    })
  );

  // Generate team issues
  const teamIssues = overloadedTeams.map((team) => {
    const isCritical = team.utilization > 95 || team.delayed > 0;
    const problemProjects = team.atRisk + team.delayed;

    return {
      type: 'team' as const,
      name: `${team.supervisor} Team`,
      issue: isCritical ? 'Critical Overload' : 'High Utilization',
      details: `${team.teamSize} resources managing ${team.activeProjects} projects (${problemProjects} need attention) • ${team.utilization}% utilization`,
      severity: isCritical ? ('critical' as const) : ('warning' as const),
      sortOrder: isCritical ? 1 : 2,
    };
  });

  // Generate project issues (at-risk and delayed projects)
  const projectIssues = projects
    .filter((project) => project.status !== 'on-track')
    .slice(0, 5) // Top 5 projects needing attention
    .map((project) => {
      const isDelayed = project.status === 'delayed';

      return {
        type: 'project' as const,
        name: project.name,
        issue: isDelayed ? 'Delayed' : 'At Risk',
        details: `${project.progress}% complete • ${project.team} members • Due: ${project.deadline}`,
        severity: isDelayed ? ('critical' as const) : ('warning' as const),
        sortOrder: isDelayed ? 1 : 2,
        progress: project.progress,
      };
    });

  // Combine and sort all issues (critical first, then warning)
  const criticalIssues = [...teamIssues, ...projectIssues].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );

  return {
    totalResources,
    totalTeams: supervisors.length,
    activeProjects: totalProjects,
    projectsOnTrack,
    projectsAtRisk,
    projectsDelayed,
    avgUtilization,
    utilizationTrend: '+3', // Could be calculated from historical data
    overloadedTeams: overloadedTeams.length,
    criticalIssues,
  };
}

export const orgUnitStats: OrgUnitStats = {
  totalEmployees: 245,
  activeToday: 231,
  onLeave: 8,
  wfh: 6,
  departments: 5,
  activeProjects: 12,
};

export const missingPunchStats: MissingPunchStats = {
  today: { total: 12, missingIn: 5, missingOut: 7 },
  yesterday: { total: 18, missingIn: 8, missingOut: 10 },
  thisWeek: { total: 67, missingIn: 32, missingOut: 35 },
  thisMonth: { total: 245, missingIn: 118, missingOut: 127 },
};

export const missingPunchEmployees: MissingPunchEmployee[] = [
  {
    name: 'John Doe',
    department: 'Frontend',
    type: 'Missing Out',
    date: 'Today, 9:00 AM',
    status: 'pending',
  },
  {
    name: 'Sarah Lee',
    department: 'Backend',
    type: 'Missing In',
    date: 'Yesterday',
    status: 'pending',
  },
  {
    name: 'Mike Chen',
    department: 'QA',
    type: 'Missing Out',
    date: 'Yesterday',
    status: 'pending',
  },
  {
    name: 'Lisa Wang',
    department: 'Design',
    type: 'Both',
    date: '2 days ago',
    status: 'critical',
  },
  {
    name: 'Tom Baker',
    department: 'DevOps',
    type: 'Missing In',
    date: 'Today, 9:30 AM',
    status: 'pending',
  },
];

export const departmentBreakdown: DepartmentBreakdownEntry[] = [
  { name: 'Frontend', value: 45, color: 'var(--chart-1)' },
  { name: 'Backend', value: 68, color: 'var(--chart-2)' },
  { name: 'QA', value: 32, color: 'var(--chart-3)' },
  { name: 'DevOps', value: 28, color: 'var(--chart-4)' },
  { name: 'Design', value: 22, color: 'var(--chart-5)' },
];

export const leaveWfhTrends: LeaveWfhTrendEntry[] = [
  { week: 'W1', leave: 12, wfh: 18, overtime: 8, totalAffected: 38 },
  { week: 'W2', leave: 15, wfh: 22, overtime: 6, totalAffected: 43 },
  { week: 'W3', leave: 10, wfh: 16, overtime: 10, totalAffected: 36 },
  { week: 'W4', leave: 14, wfh: 20, overtime: 7, totalAffected: 41 },
];

// Department-level overtime breakdown by week (for admin drill-down)
export const overtimeByWeek: Record<string, OvertimeDepartmentEntry[]> = {
  W1: [
    { department: 'Backend', count: 3, percentage: 37.5 },
    { department: 'DevOps', count: 2, percentage: 25 },
    { department: 'Frontend', count: 2, percentage: 25 },
    { department: 'QA', count: 1, percentage: 12.5 },
  ],
  W2: [
    { department: 'Frontend', count: 2, percentage: 33.3 },
    { department: 'Backend', count: 2, percentage: 33.3 },
    { department: 'DevOps', count: 1, percentage: 16.7 },
    { department: 'QA', count: 1, percentage: 16.7 },
  ],
  W3: [
    { department: 'Backend', count: 3, percentage: 30 },
    { department: 'DevOps', count: 3, percentage: 30 },
    { department: 'Frontend', count: 2, percentage: 20 },
    { department: 'QA', count: 1, percentage: 10 },
    { department: 'Design', count: 1, percentage: 10 },
  ],
  W4: [
    { department: 'Backend', count: 3, percentage: 42.9 },
    { department: 'DevOps', count: 2, percentage: 28.6 },
    { department: 'Frontend', count: 1, percentage: 14.3 },
    { department: 'Design', count: 1, percentage: 14.3 },
  ],
};

// Calculate capacity impact and overtime health
export const capacityMetrics: CapacityMetrics = {
  avgWeeklyOvertimeCount: Math.round(
    leaveWfhTrends.reduce((sum, w) => sum + w.overtime, 0) /
      leaveWfhTrends.length
  ),
  peakOvertimeWeek: leaveWfhTrends.reduce((max, w) =>
    w.overtime > max.overtime ? w : max
  ),
  avgCapacityReduction: Math.round(
    leaveWfhTrends.reduce((sum, w) => sum + w.totalAffected, 0) /
      leaveWfhTrends.length
  ),
  overtimeThreshold: 8, // Healthy limit: max 8 people on overtime per week
  isOvertimeHealthy: leaveWfhTrends.every((w) => w.overtime <= 8),
  topDepartments: overtimeByWeek['W4'].slice(0, 2).map((d) => d.department), // Latest week for alert
};

export const projectStatus: ProjectStatusEntry[] = [
  {
    name: 'HRMS Portal',
    progress: 75,
    status: 'on-track',
    team: 12,
    deadline: 'Mar 2026',
  },
  {
    name: 'Mobile App',
    progress: 45,
    status: 'on-track',
    team: 8,
    deadline: 'Apr 2026',
  },
  {
    name: 'API Gateway',
    progress: 90,
    status: 'at-risk',
    team: 6,
    deadline: 'Feb 2026',
  },
  {
    name: 'Analytics Dashboard',
    progress: 30,
    status: 'on-track',
    team: 5,
    deadline: 'May 2026',
  },
  {
    name: 'Payment Integration',
    progress: 60,
    status: 'delayed',
    team: 7,
    deadline: 'Mar 2026',
  },
];

export const supervisorWorkload: SupervisorWorkloadEntry[] = [
  {
    supervisor: 'John Smith',
    teamSize: 12,
    activeProjects: 3,
    onTrack: 2,
    atRisk: 1,
    delayed: 0,
  },
  {
    supervisor: 'Sarah Johnson',
    teamSize: 15,
    activeProjects: 4,
    onTrack: 3,
    atRisk: 0,
    delayed: 1,
  },
  {
    supervisor: 'Mike Davis',
    teamSize: 10,
    activeProjects: 2,
    onTrack: 1,
    atRisk: 1,
    delayed: 0,
  },
  {
    supervisor: 'Lisa Brown',
    teamSize: 14,
    activeProjects: 3,
    onTrack: 3,
    atRisk: 0,
    delayed: 0,
  },
  {
    supervisor: 'Tom Wilson',
    teamSize: 11,
    activeProjects: 2,
    onTrack: 1,
    atRisk: 0,
    delayed: 1,
  },
].map((supervisor) => ({
  ...supervisor,
  utilization: calculateUtilizationFromTimesheets(supervisor.supervisor),
}));

// Generate resource health summary dynamically from supervisor workload data
export const resourceHealthSummary = generateResourceHealthSummary(
  supervisorWorkload,
  projectStatus
);

export const performanceTrends: PerformanceTrendEntry[] = [
  { month: 'Jan', productivity: 87, quality: 92, onTime: 88 },
  { month: 'Feb', productivity: 89, quality: 91, onTime: 90 },
  { month: 'Mar', productivity: 91, quality: 93, onTime: 92 },
  { month: 'Apr', productivity: 88, quality: 90, onTime: 89 },
  { month: 'May', productivity: 92, quality: 94, onTime: 93 },
  { month: 'Jun', productivity: 90, quality: 92, onTime: 91 },
];

export const chartConfig = {
  present: { label: 'Present', color: 'var(--chart-1)' },
  absent: { label: 'Absent', color: 'var(--chart-2)' },
  wfh: { label: 'WFH', color: 'var(--chart-3)' },
  leave: { label: 'Leave', color: 'var(--chart-4)' },
  overtime: { label: 'Overtime', color: 'var(--chart-5)' },
  productivity: { label: 'Productivity', color: 'var(--chart-1)' },
  quality: { label: 'Quality', color: 'var(--chart-3)' },
  onTime: { label: 'On-Time Delivery', color: 'var(--chart-5)' },
};
