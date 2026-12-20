"use client";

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
import { chartConfig } from "../model/data";
import { DashboardAdminStoreProvider, useDashboardAdminStore } from "../model/store";

export function DashboardAdminPage() {
  return (
    <DashboardAdminStoreProvider>
      <DashboardAdminContent />
    </DashboardAdminStoreProvider>
  );
}

function DashboardAdminContent() {
  const orgUnitStats = useDashboardAdminStore((s) => s.orgUnitStats);
  const missingPunchStats = useDashboardAdminStore((s) => s.missingPunchStats);
  const missingPunchEmployees = useDashboardAdminStore((s) => s.missingPunchEmployees);
  const departmentBreakdown = useDashboardAdminStore((s) => s.departmentBreakdown);
  const leaveWfhTrends = useDashboardAdminStore((s) => s.leaveWfhTrends);
  const overtimeByWeek = useDashboardAdminStore((s) => s.overtimeByWeek);
  const performanceTrends = useDashboardAdminStore((s) => s.performanceTrends);
  const capacityMetrics = useDashboardAdminStore((s) => s.capacityMetrics);
  const resourceHealthSummary = useDashboardAdminStore((s) => s.resourceHealthSummary);
  const supervisorWorkload = useDashboardAdminStore((s) => s.supervisorWorkload);
  const selectedWeek = useDashboardAdminStore((s) => s.selectedWeek);
  const setSelectedWeek = useDashboardAdminStore((s) => s.setSelectedWeek);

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
