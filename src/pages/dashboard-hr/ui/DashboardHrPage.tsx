"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { StatCard } from "@/shared/ui";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/shared/ui/chart";
import { Badge } from "@/shared/ui/badge";
import { 
  Users, 
  UserCheck, 
  UserX, 
  TrendingUp, 
  TrendingDown,
  Calendar,
  Clock,
  Home,
  Award,
  AlertTriangle,
  CheckCircle2,
  XCircle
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
  Legend,
  ResponsiveContainer
} from "recharts";

// Dummy data for HR Dashboard
const employeeStats = {
  total: 856,
  active: 812,
  onLeave: 28,
  wfh: 16,
  overtimeHours: 1248,
  trend: "+5.2%"
};

const attendanceData = [
  { month: "Jan", present: 92, absent: 5, wfh: 3 },
  { month: "Feb", present: 90, absent: 7, wfh: 3 },
  { month: "Mar", present: 93, absent: 4, wfh: 3 },
  { month: "Apr", present: 91, absent: 6, wfh: 3 },
  { month: "May", present: 94, absent: 3, wfh: 3 },
  { month: "Jun", present: 92, absent: 5, wfh: 3 },
];

const overtimeData = [
  { month: "Jan", hours: 1150, employees: 245 },
  { month: "Feb", hours: 1320, employees: 278 },
  { month: "Mar", hours: 980, employees: 198 },
  { month: "Apr", hours: 1450, employees: 312 },
  { month: "May", hours: 1180, employees: 256 },
  { month: "Jun", hours: 1248, employees: 289 },
];

const leaveData = [
  { month: "Jan", approved: 45, pending: 8, rejected: 2 },
  { month: "Feb", approved: 52, pending: 5, rejected: 3 },
  { month: "Mar", approved: 48, pending: 12, rejected: 1 },
  { month: "Apr", approved: 60, pending: 7, rejected: 2 },
  { month: "May", approved: 55, pending: 10, rejected: 4 },
  { month: "Jun", approved: 58, pending: 6, rejected: 1 },
];

const leaveTypeDistribution = [
  { name: "Annual Leave", value: 245, color: "var(--chart-1)" },
  { name: "Sick Leave", value: 89, color: "var(--chart-2)" },
  { name: "Casual Leave", value: 156, color: "var(--chart-3)" },
  { name: "Maternity/Paternity", value: 23, color: "var(--chart-4)" },
  { name: "Unpaid Leave", value: 12, color: "var(--chart-5)" },
];

const wfhTrends = [
  { week: "Week 1", requests: 45, approved: 42, rejected: 3 },
  { week: "Week 2", requests: 52, approved: 48, rejected: 4 },
  { week: "Week 3", requests: 38, approved: 36, rejected: 2 },
  { week: "Week 4", requests: 61, approved: 58, rejected: 3 },
];

const departmentStats = [
  { department: "Engineering", headcount: 245, avgAttendance: 94 },
  { department: "Sales", headcount: 178, avgAttendance: 91 },
  { department: "Marketing", headcount: 89, avgAttendance: 93 },
  { department: "HR", headcount: 34, avgAttendance: 96 },
  { department: "Finance", headcount: 67, avgAttendance: 95 },
  { department: "Operations", headcount: 243, avgAttendance: 92 },
];

const pendingApprovals = {
  leave: 23,
  wfh: 8,
  timesheet: 15,
  overtime: 6
};

const chartConfig = {
  present: {
    label: "Present",
    color: "var(--chart-1)",
  },
  absent: {
    label: "Absent",
    color: "var(--chart-2)",
  },
  wfh: {
    label: "WFH",
    color: "var(--chart-3)",
  },
  hours: {
    label: "Total Hours",
    color: "var(--chart-1)",
  },
  employees: {
    label: "Employees",
    color: "var(--chart-4)",
  },
  approved: {
    label: "Approved",
    color: "var(--chart-1)",
  },
  pending: {
    label: "Pending",
    color: "var(--chart-4)",
  },
  rejected: {
    label: "Rejected",
    color: "var(--chart-2)",
  },
  requests: {
    label: "Requests",
    color: "var(--chart-5)",
  },
};

export function DashboardHrPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold xl:text-3xl">HR Dashboard</h1>
        <Badge variant="outline" className="w-fit shrink-0 text-sm">
          Last updated: {new Date().toLocaleDateString()}
        </Badge>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
        <StatCard title="Total Employees" value={employeeStats.total} subtitle={`${employeeStats.trend} from last month`} icon={Users} />
        <StatCard title="Active Today" value={employeeStats.active} subtitle={`${((employeeStats.active / employeeStats.total) * 100).toFixed(1)}% attendance rate`} icon={UserCheck} />
        <StatCard title="On Leave" value={employeeStats.onLeave} subtitle={`${((employeeStats.onLeave / employeeStats.total) * 100).toFixed(1)}% of workforce`} icon={Calendar} />
        <StatCard title="Working from Home" value={employeeStats.wfh} subtitle={`${((employeeStats.wfh / employeeStats.total) * 100).toFixed(1)}% remote today`} icon={Home} />
        <StatCard title="Total Overtime" value={`${employeeStats.overtimeHours}h`} subtitle={`${(employeeStats.overtimeHours / employeeStats.active).toFixed(1)}h avg per employee`} icon={Clock} />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Attendance Trends (6 Months)</CardTitle>
            <CardDescription>Monthly attendance percentage breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Bar dataKey="present" fill="var(--color-present)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="absent" fill="var(--color-absent)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="wfh" fill="var(--color-wfh)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Overtime Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Overtime Trends (6 Months)</CardTitle>
            <CardDescription>Total overtime hours and employee count</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <LineChart data={overtimeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="hours" stroke="var(--color-hours)" strokeWidth={2} name="Total Hours" />
                <Line yAxisId="right" type="monotone" dataKey="employees" stroke="var(--color-employees)" strokeWidth={2} name="Employees" />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Leave Type Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Leave Type Distribution</CardTitle>
            <CardDescription>Breakdown by leave category (YTD)</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <PieChart>
                <Pie
                  data={leaveTypeDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {leaveTypeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* WFH Trends */}
        <Card>
          <CardHeader>
            <CardTitle>WFH Request Trends</CardTitle>
            <CardDescription>Weekly work from home statistics</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart data={wfhTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Bar dataKey="requests" fill="var(--color-requests)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="approved" fill="var(--color-approved)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="rejected" fill="var(--color-rejected)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Department Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Department-wise Overview</CardTitle>
          <CardDescription>Headcount and attendance metrics by department</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {departmentStats.map((dept) => (
              <div key={dept.department} className="flex items-center justify-between p-4 rounded-lg border">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">{dept.department}</div>
                    <div className="text-sm text-muted-foreground">{dept.headcount} employees</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-medium">Avg Attendance</div>
                    <div className="text-lg font-bold">{dept.avgAttendance}%</div>
                  </div>
                  {dept.avgAttendance >= 94 ? (
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  ) : dept.avgAttendance >= 90 ? (
                    <AlertTriangle className="h-6 w-6 text-destructive" />
                  ) : (
                    <XCircle className="h-6 w-6 text-destructive" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Insights</CardTitle>
          <CardDescription>Key highlights and action items</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-primary/10 border border-primary/20">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <div className="font-medium text-sm">Excellent Attendance Rate</div>
                <div className="text-xs text-muted-foreground">Overall attendance at 94.8% this month - above target of 93%</div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
              <div>
                <div className="font-medium text-sm">Pending Approvals Require Attention</div>
                <div className="text-xs text-muted-foreground">52 total items pending across leave, WFH, and timesheet requests</div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-accent border border-border">
              <TrendingUp className="h-5 w-5 text-accent-foreground mt-0.5" />
              <div>
                <div className="font-medium text-sm">WFH Adoption Increasing</div>
                <div className="text-xs text-muted-foreground">WFH requests up 15% compared to last quarter - consider policy review</div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted border border-border">
              <Award className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <div className="font-medium text-sm">HR Department Leading Performance</div>
                <div className="text-xs text-muted-foreground">HR team maintains highest attendance rate at 96%</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
