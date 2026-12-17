"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { StatCard } from "@/shared/ui";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/shared/ui/chart";
import { Badge } from "@/shared/ui/badge";
import { Progress } from "@/shared/ui/progress";
import { 
  Users, 
  UserCheck, 
  Briefcase,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Clock,
  Activity,
  BarChart3
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Legend
} from "recharts";

/**
 * Dummy function to calculate team utilization from timesheet data
 * In production, this would query actual timesheet and attendance entities
 */
function calculateUtilizationFromTimesheets(supervisorName: string): number {
  // Simulate realistic utilization based on team characteristics
  const utilizationMap: Record<string, number> = {
    "John Smith": 87,      // Well-balanced team
    "Sarah Johnson": 92,   // High performing, near capacity
    "Mike Davis": 78,      // Underutilized or new team
    "Lisa Brown": 95,      // At capacity, well-managed
    "Tom Wilson": 82,      // Growing team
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
  if (metrics.utilization > 90 && (metrics.projectsAtRisk + metrics.projectsDelayed) > 1) {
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
  supervisors: Array<{
    supervisor: string;
    teamSize: number;
    activeProjects: number;
    onTrack: number;
    atRisk: number;
    delayed: number;
    utilization: number;
  }>,
  projects: Array<{
    name: string;
    progress: number;
    status: string;
    team: number;
    deadline: string;
  }>
) {
  // Calculate aggregated metrics
  const totalResources = supervisors.reduce((sum, s) => sum + s.teamSize, 0);
  const totalProjects = supervisors.reduce((sum, s) => sum + s.activeProjects, 0);
  const projectsOnTrack = supervisors.reduce((sum, s) => sum + s.onTrack, 0);
  const projectsAtRisk = supervisors.reduce((sum, s) => sum + s.atRisk, 0);
  const projectsDelayed = supervisors.reduce((sum, s) => sum + s.delayed, 0);
  
  // Calculate average utilization
  const avgUtilization = Math.round(
    supervisors.reduce((sum, s) => sum + s.utilization, 0) / supervisors.length
  );
  
  // Identify overloaded teams
  const overloadedTeams = supervisors.filter(supervisor => 
    isTeamOverloaded({
      utilization: supervisor.utilization,
      activeProjects: supervisor.activeProjects,
      teamSize: supervisor.teamSize,
      projectsAtRisk: supervisor.atRisk,
      projectsDelayed: supervisor.delayed
    })
  );
  
  // Generate team issues
  const teamIssues = overloadedTeams.map(team => {
    const isCritical = team.utilization > 95 || team.delayed > 0;
    const problemProjects = team.atRisk + team.delayed;
    
    return {
      type: 'team' as const,
      name: `${team.supervisor} Team`,
      issue: isCritical ? "Critical Overload" : "High Utilization",
      details: `${team.teamSize} resources managing ${team.activeProjects} projects (${problemProjects} need attention) • ${team.utilization}% utilization`,
      severity: isCritical ? ("critical" as const) : ("warning" as const),
      sortOrder: isCritical ? 1 : 2
    };
  });
  
  // Generate project issues (at-risk and delayed projects)
  const projectIssues = projects
    .filter(project => project.status !== "on-track")
    .slice(0, 5) // Top 5 projects needing attention
    .map(project => {
      const isDelayed = project.status === "delayed";
      
      return {
        type: 'project' as const,
        name: project.name,
        issue: isDelayed ? "Delayed" : "At Risk",
        details: `${project.progress}% complete • ${project.team} members • Due: ${project.deadline}`,
        severity: isDelayed ? ("critical" as const) : ("warning" as const),
        sortOrder: isDelayed ? 1 : 2,
        progress: project.progress
      };
    });
  
  // Combine and sort all issues (critical first, then warning)
  const criticalIssues = [...teamIssues, ...projectIssues]
    .sort((a, b) => a.sortOrder - b.sortOrder);
  
  return {
    totalResources,
    totalTeams: supervisors.length,
    activeProjects: totalProjects,
    projectsOnTrack,
    projectsAtRisk,
    projectsDelayed,
    avgUtilization,
    utilizationTrend: "+3", // Could be calculated from historical data
    overloadedTeams: overloadedTeams.length,
    criticalIssues
  };
}

// Dummy data for Admin Dashboard
const orgUnitStats = {
  totalEmployees: 245,
  activeToday: 231,
  onLeave: 8,
  wfh: 6,
  departments: 5,
  activeProjects: 12
};

const missingPunchStats = {
  today: { total: 12, missingIn: 5, missingOut: 7 },
  yesterday: { total: 18, missingIn: 8, missingOut: 10 },
  thisWeek: { total: 67, missingIn: 32, missingOut: 35 },
  thisMonth: { total: 245, missingIn: 118, missingOut: 127 }
};

const missingPunchEmployees = [
  { name: "John Doe", department: "Frontend", type: "Missing Out", date: "Today, 9:00 AM", status: "pending" },
  { name: "Sarah Lee", department: "Backend", type: "Missing In", date: "Yesterday", status: "pending" },
  { name: "Mike Chen", department: "QA", type: "Missing Out", date: "Yesterday", status: "pending" },
  { name: "Lisa Wang", department: "Design", type: "Both", date: "2 days ago", status: "critical" },
  { name: "Tom Baker", department: "DevOps", type: "Missing In", date: "Today, 9:30 AM", status: "pending" },
];

const departmentBreakdown = [
  { name: "Frontend", value: 45, color: "var(--chart-1)" },
  { name: "Backend", value: 68, color: "var(--chart-2)" },
  { name: "QA", value: 32, color: "var(--chart-3)" },
  { name: "DevOps", value: 28, color: "var(--chart-4)" },
  { name: "Design", value: 22, color: "var(--chart-5)" },
];

const leaveWfhTrends = [
  { week: "W1", leave: 12, wfh: 18, overtime: 8, totalAffected: 38 },
  { week: "W2", leave: 15, wfh: 22, overtime: 6, totalAffected: 43 },
  { week: "W3", leave: 10, wfh: 16, overtime: 10, totalAffected: 36 },
  { week: "W4", leave: 14, wfh: 20, overtime: 7, totalAffected: 41 },
];

// Department-level overtime breakdown by week (for admin drill-down)
const overtimeByWeek = {
  "W1": [
    { department: "Backend", count: 3, percentage: 37.5 },
    { department: "DevOps", count: 2, percentage: 25 },
    { department: "Frontend", count: 2, percentage: 25 },
    { department: "QA", count: 1, percentage: 12.5 },
  ],
  "W2": [
    { department: "Frontend", count: 2, percentage: 33.3 },
    { department: "Backend", count: 2, percentage: 33.3 },
    { department: "DevOps", count: 1, percentage: 16.7 },
    { department: "QA", count: 1, percentage: 16.7 },
  ],
  "W3": [
    { department: "Backend", count: 4, percentage: 40 },
    { department: "DevOps", count: 3, percentage: 30 },
    { department: "Frontend", count: 2, percentage: 20 },
    { department: "QA", count: 1, percentage: 10 },
  ],
  "W4": [
    { department: "Backend", count: 3, percentage: 42.9 },
    { department: "DevOps", count: 2, percentage: 28.6 },
    { department: "Frontend", count: 1, percentage: 14.3 },
    { department: "Design", count: 1, percentage: 14.3 },
  ],
};

// Calculate capacity impact and overtime health
const capacityMetrics = {
  avgWeeklyOvertimeCount: Math.round(leaveWfhTrends.reduce((sum, w) => sum + w.overtime, 0) / leaveWfhTrends.length),
  peakOvertimeWeek: leaveWfhTrends.reduce((max, w) => w.overtime > max.overtime ? w : max),
  avgCapacityReduction: Math.round(leaveWfhTrends.reduce((sum, w) => sum + w.totalAffected, 0) / leaveWfhTrends.length),
  overtimeThreshold: 8, // Healthy limit: max 8 people on overtime per week
  isOvertimeHealthy: leaveWfhTrends.every(w => w.overtime <= 8),
  topDepartments: overtimeByWeek["W4"].slice(0, 2).map(d => d.department) // Latest week for alert
};

const projectStatus = [
  { name: "HRMS Portal", progress: 75, status: "on-track", team: 12, deadline: "Mar 2026" },
  { name: "Mobile App", progress: 45, status: "on-track", team: 8, deadline: "Apr 2026" },
  { name: "API Gateway", progress: 90, status: "at-risk", team: 6, deadline: "Feb 2026" },
  { name: "Analytics Dashboard", progress: 30, status: "on-track", team: 5, deadline: "May 2026" },
  { name: "Payment Integration", progress: 60, status: "delayed", team: 7, deadline: "Mar 2026" },
];

const supervisorWorkload = [
  { supervisor: "John Smith", teamSize: 12, activeProjects: 3, onTrack: 2, atRisk: 1, delayed: 0 },
  { supervisor: "Sarah Johnson", teamSize: 15, activeProjects: 4, onTrack: 3, atRisk: 0, delayed: 1 },
  { supervisor: "Mike Davis", teamSize: 10, activeProjects: 2, onTrack: 1, atRisk: 1, delayed: 0 },
  { supervisor: "Lisa Brown", teamSize: 14, activeProjects: 3, onTrack: 3, atRisk: 0, delayed: 0 },
  { supervisor: "Tom Wilson", teamSize: 11, activeProjects: 2, onTrack: 1, atRisk: 0, delayed: 1 },
].map(supervisor => ({
  ...supervisor,
  utilization: calculateUtilizationFromTimesheets(supervisor.supervisor)
}));

// Generate resource health summary dynamically from supervisor workload data
const resourceHealthSummary = generateResourceHealthSummary(supervisorWorkload, projectStatus);

const performanceTrends = [
  { month: "Jan", productivity: 87, quality: 92, onTime: 88 },
  { month: "Feb", productivity: 89, quality: 91, onTime: 90 },
  { month: "Mar", productivity: 91, quality: 93, onTime: 92 },
  { month: "Apr", productivity: 88, quality: 90, onTime: 89 },
  { month: "May", productivity: 92, quality: 94, onTime: 93 },
  { month: "Jun", productivity: 90, quality: 92, onTime: 91 },
];

const chartConfig = {
  present: { label: "Present", color: "var(--chart-1)" },
  absent: { label: "Absent", color: "var(--chart-2)" },
  wfh: { label: "WFH", color: "var(--chart-3)" },
  leave: { label: "Leave", color: "var(--chart-4)" },
  overtime: { label: "Overtime", color: "var(--chart-5)" },
  productivity: { label: "Productivity", color: "var(--chart-1)" },
  quality: { label: "Quality", color: "var(--chart-3)" },
  onTime: { label: "On-Time Delivery", color: "var(--chart-5)" },
};

export function DashboardAdminPage() {
  const [selectedWeek, setSelectedWeek] = useState<string>("W4"); // Default to latest week

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold xl:text-3xl">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">Engineering Department Overview</p>
        </div>
        <Badge variant="outline" className="w-fit shrink-0 text-sm">
          Last updated: {new Date().toLocaleDateString()}
        </Badge>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Team Size" value={orgUnitStats.totalEmployees} subtitle={`Across ${orgUnitStats.departments} departments`} icon={Users} />
        <StatCard title="Active Today" value={orgUnitStats.activeToday} subtitle={`${((orgUnitStats.activeToday / orgUnitStats.totalEmployees) * 100).toFixed(1)}% attendance rate`} icon={UserCheck} />
        <StatCard title="Active Projects" value={orgUnitStats.activeProjects} subtitle="3 at risk, 2 delayed" icon={Briefcase} />
        <StatCard title="Missing Punches" value={missingPunchStats.yesterday.total} subtitle={`Yesterday: ${missingPunchStats.yesterday.missingIn} in, ${missingPunchStats.yesterday.missingOut} out`} icon={AlertCircle} />
      </div>

        {/* Charts Grid */}
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Department Distribution</CardTitle>
            <CardDescription>Team size by department</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <PieChart>
                <Pie
                  data={departmentBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  dataKey="value"
                >
                  {departmentBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Leave & WFH Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Capacity & Overtime Analysis</CardTitle>
            <CardDescription>
              Weekly capacity reduction and overtime trends • Avg {capacityMetrics.avgCapacityReduction} employees affected/week
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Alert Banner for Overtime */}
            {!capacityMetrics.isOvertimeHealthy && (
              <div className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/50 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <div className="font-medium text-foreground">High Overtime Alert</div>
                  <div className="text-muted-foreground">
                    {capacityMetrics.peakOvertimeWeek.week} had {capacityMetrics.peakOvertimeWeek.overtime} people on overtime (threshold: {capacityMetrics.overtimeThreshold})
                    {" • "}
                    Top departments: {capacityMetrics.topDepartments.join(", ")}
                  </div>
                </div>
              </div>
            )}

            {/* Main Chart */}
            <ChartContainer config={chartConfig} className="h-[240px] w-full mb-4">
              <BarChart data={leaveWfhTrends} onClick={(data) => {
                if (data && data.activeLabel) {
                  setSelectedWeek(data.activeLabel);
                }
              }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Bar 
                  dataKey="leave" 
                  fill="var(--color-leave)" 
                  radius={[4, 4, 0, 0]} 
                  onClick={(data) => setSelectedWeek(data.week)}
                  opacity={(entry) => entry.week === selectedWeek ? 1 : 0.6}
                  cursor="pointer"
                />
                <Bar 
                  dataKey="wfh" 
                  fill="var(--color-wfh)" 
                  radius={[4, 4, 0, 0]} 
                  onClick={(data) => setSelectedWeek(data.week)}
                  opacity={(entry) => entry.week === selectedWeek ? 1 : 0.6}
                  cursor="pointer"
                />
                <Bar 
                  dataKey="overtime" 
                  fill="var(--color-overtime)" 
                  radius={[4, 4, 0, 0]} 
                  onClick={(data) => setSelectedWeek(data.week)}
                  opacity={(entry) => entry.week === selectedWeek ? 1 : 0.6}
                  cursor="pointer"
                />
              </BarChart>
            </ChartContainer>

            {/* Department Overtime Breakdown */}
            <div className="border-t pt-4">
              <div className="text-sm font-medium mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                  Overtime by Department
                </div>
                <Badge variant="outline" className="text-xs">{selectedWeek} • {leaveWfhTrends.find(w => w.week === selectedWeek)?.overtime || 0} people</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {overtimeByWeek[selectedWeek]?.map((dept) => (
                  <div key={dept.department} className="flex items-center justify-between p-2 rounded bg-muted/50">
                    <span className="text-sm">{dept.department}</span>
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-medium">{dept.count} {dept.count === 1 ? 'person' : 'people'}</div>
                      <Badge variant="outline" className="text-xs">{dept.percentage.toFixed(0)}%</Badge>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3 text-center">
                💡 Click on any week in the chart to view its overtime breakdown
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Performance Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Team Performance Metrics</CardTitle>
            <CardDescription>Productivity, quality, and delivery trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <LineChart data={performanceTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line type="monotone" dataKey="productivity" stroke="var(--color-productivity)" strokeWidth={2} />
                <Line type="monotone" dataKey="quality" stroke="var(--color-quality)" strokeWidth={2} />
                <Line type="monotone" dataKey="onTime" stroke="var(--color-onTime)" strokeWidth={2} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Resource & Project Health Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Resource & Project Health</CardTitle>
          <CardDescription>Department-wide capacity and project status overview</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Top-level metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6 pb-6 border-b">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm text-muted-foreground">Total Resources</div>
                <Users className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{resourceHealthSummary.totalResources}</div>
              <div className="text-xs text-muted-foreground mt-1">Across {resourceHealthSummary.totalTeams} teams</div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm text-muted-foreground">Active Projects</div>
                <Briefcase className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{resourceHealthSummary.activeProjects}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {resourceHealthSummary.projectsOnTrack} on track, {resourceHealthSummary.projectsAtRisk} at risk, {resourceHealthSummary.projectsDelayed} delayed
              </div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm text-muted-foreground">Avg Utilization</div>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{resourceHealthSummary.avgUtilization}%</div>
              <div className="text-xs text-primary mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                {resourceHealthSummary.utilizationTrend}% vs last month
              </div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm text-muted-foreground">Overloaded Teams</div>
                <AlertCircle className="h-4 w-4 text-destructive" />
              </div>
              <div className="text-2xl font-bold text-destructive">{resourceHealthSummary.overloadedTeams}</div>
              <div className="text-xs text-muted-foreground mt-1">Need rebalancing</div>
            </div>
          </div>
          
          {/* Critical Issues Only */}
          <div className="space-y-2">
            <div className="text-sm font-medium mb-3">Requires Attention:</div>
            {resourceHealthSummary.criticalIssues.map((issue, index) => {
              const isProjectIssue = 'progress' in issue;
              
              return (
                <div 
                  key={index} 
                  className={`p-3 rounded-lg border ${
                    issue.severity === "critical" 
                      ? "border-destructive/50 bg-destructive/10" 
                      : "border-border bg-muted"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        {isProjectIssue ? (
                          <Briefcase className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Users className="h-4 w-4 text-muted-foreground" />
                        )}
                        <div className="font-medium">{issue.name} - {issue.issue}</div>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {issue.details}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 ml-4">
                      {isProjectIssue && 'progress' in issue && (
                        <div className="flex items-center gap-2">
                          <div className="w-24">
                            <Progress 
                              value={issue.progress} 
                              className={`h-1.5 ${
                                issue.severity === "critical" ? "[&>div]:bg-destructive" : "[&>div]:bg-secondary-foreground"
                              }`}
                            />
                          </div>
                          <div className={`text-sm font-medium min-w-[3rem] text-right ${
                            issue.severity === "critical" ? "text-destructive" : "text-foreground"
                          }`}>
                            {issue.progress}%
                          </div>
                        </div>
                      )}
                      <Badge 
                        variant={issue.severity === "critical" ? "destructive" : "secondary"}
                      >
                        {issue.severity === "critical" ? "Action Needed" : "Monitor"}
                      </Badge>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Attendance Punch Compliance */}
      <Card>
        <CardHeader>
          <CardTitle>Attendance Punch Compliance</CardTitle>
          <CardDescription>Employees with incomplete punch records - requires follow-up</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            <div className="p-4 border rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">Today</div>
              <div className="text-2xl font-bold text-destructive">{missingPunchStats.today.total}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {missingPunchStats.today.missingIn} in, {missingPunchStats.today.missingOut} out
              </div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">Yesterday</div>
              <div className="text-2xl font-bold">{missingPunchStats.yesterday.total}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {missingPunchStats.yesterday.missingIn} in, {missingPunchStats.yesterday.missingOut} out
              </div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">This Week</div>
              <div className="text-2xl font-bold">{missingPunchStats.thisWeek.total}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {missingPunchStats.thisWeek.missingIn} in, {missingPunchStats.thisWeek.missingOut} out
              </div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">This Month</div>
              <div className="text-2xl font-bold">{missingPunchStats.thisMonth.total}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {missingPunchStats.thisMonth.missingIn} in, {missingPunchStats.thisMonth.missingOut} out
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-sm font-medium mb-3 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-destructive" />
              Requires Immediate Attention:
            </div>
            {missingPunchEmployees.map((employee, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <UserCheck className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">{employee.name}</div>
                    <div className="text-sm text-muted-foreground">{employee.department}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge 
                    variant={employee.status === "critical" ? "destructive" : "secondary"}
                    className="text-xs"
                  >
                    {employee.type}
                  </Badge>
                  <div className="text-sm text-muted-foreground min-w-[120px] text-right">
                    {employee.date}
                  </div>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Supervisor Workload Monitor */}
      <Card>
        <CardHeader>
          <CardTitle>Supervisor Project & Resource Load</CardTitle>
          <CardDescription>Team leads managing projects and resources</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {supervisorWorkload.map((supervisor) => (
              <div key={supervisor.supervisor} className="flex items-center justify-between p-4 rounded-lg border">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">{supervisor.supervisor}</div>
                    <div className="text-sm text-muted-foreground">
                      {supervisor.teamSize} resources • {supervisor.activeProjects} active projects
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  {/* Project Health */}
                  <div className="flex gap-2">
                    {supervisor.onTrack > 0 && (
                      <Badge variant="default" className="text-xs">
                        {supervisor.onTrack} on track
                      </Badge>
                    )}
                    {supervisor.atRisk > 0 && (
                      <Badge variant="secondary" className="text-xs">
                        {supervisor.atRisk} at risk
                      </Badge>
                    )}
                    {supervisor.delayed > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {supervisor.delayed} delayed
                      </Badge>
                    )}
                  </div>
                  
                  {/* Utilization */}
                  <div className="text-center min-w-[80px]">
                    <div className="text-xs text-muted-foreground">Utilization</div>
                    <div className="text-lg font-bold">{supervisor.utilization}%</div>
                  </div>
                  
                  {/* Alert Icon */}
                  {supervisor.atRisk > 0 || supervisor.delayed > 0 ? (
                    <AlertCircle className="h-6 w-6 text-destructive" />
                  ) : (
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
