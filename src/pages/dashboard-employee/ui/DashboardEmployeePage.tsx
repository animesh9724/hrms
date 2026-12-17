"use client";

import {
  PageHeader,
  UpcomingEventsSummary,
  MyProjectsSummary,
} from "./components";
import {
  MOCK_DASHBOARD_DATA,
} from "../model";
import type { DashboardData } from "../model";
import { Badge, Button, Card, StatCard } from "@/shared/ui";


import AttendenceIcon from "@/shared/assets/icons/attendence.svg";
import LeaveBalanceIcon from "@/shared/assets/icons/leavebalance.svg";
import OvertimeIcon from "@/shared/assets/icons/overtime.svg";
import MissingPunchIcon from "@/shared/assets/icons/missingPunch.svg";
import PendingApprovalIcon  from "@/shared/assets/icons/pending-approvals.svg";

export function DashboardEmployeePage() {
  // Mock data - in real app, this would come from API
  const dashboardData: DashboardData = MOCK_DASHBOARD_DATA;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Employee Dashboard"
        subtitle={`Welcome back, ${dashboardData.employeeData.name}! 👋`}
        meta={
          <div className="text-right">
            <p className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <p className="text-lg font-semibold text-foreground">
              {dashboardData.employeeData.designation}
            </p>
          </div>
        }
      />

      {/* Today's Shift Banner */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-background rounded-xl shadow-sm border border-border p-4 transition-all hover:shadow-md">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center shadow-sm">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Today's Shift</p>
              <h3 className="text-lg font-semibold text-foreground">{dashboardData.todayShift.shiftName} • {dashboardData.todayShift.startTime} - {dashboardData.todayShift.endTime}</h3>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="font-semibold text-foreground flex items-center gap-1">
                {dashboardData.todayShift.workLocation === "Office" ? "🏢" : "🏠"} {dashboardData.todayShift.workLocation}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Status</p>
              <div className="flex items-center gap-2">
                {dashboardData.todayShift.isMarked ? (
                  <>
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                    <span className="text-sm font-semibold text-foreground">Marked at {dashboardData.todayShift.markedAt}</span>
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 bg-destructive rounded-full animate-pulse"></span>
                    <span className="text-sm font-semibold text-destructive">Not Marked</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Attendance" value={`${dashboardData.attendance.present}/${dashboardData.attendance.totalWorkingDays}`} subtitle="95.6% Present" icon={AttendenceIcon} />
        <StatCard title="Leaves Balance" value={dashboardData.leaveBalance.sick + dashboardData.leaveBalance.earned} subtitle="Days Available" icon={LeaveBalanceIcon} />
        <StatCard title="Overtime" value={`${dashboardData.overtime.totalHours}h`} subtitle="This Month" icon={OvertimeIcon} />
        <StatCard title="Missing Punch" value={dashboardData.missingPunch.count} subtitle="This Month" icon={MissingPunchIcon} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Notice Board */}
          <UpcomingEventsSummary />

          {/* Projects */}
          <MyProjectsSummary
            projects={dashboardData.projects}
            onViewAll={() => console.log("View all projects")}
          />

          {/* Team Today */}
          <div className="bg-card rounded-xl shadow-sm border border-border p-6 transition-colors duration-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Team Today</h2>
                <p className="text-xs text-muted-foreground mt-1">
                  {dashboardData.teamAvailability.filter(m => m.status === "present").length} Present •
                  {dashboardData.teamAvailability.filter(m => m.status === "wfh").length} WFH •
                  {dashboardData.teamAvailability.filter(m => m.status === "leave").length} On Leave
                </p>
              </div>
              <button 
                onClick={() => console.log("View all team")}
                className="text-xs text-primary hover:underline font-medium"
              >
                View All
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-96 overflow-y-auto pr-2">
              {dashboardData.teamAvailability.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-accent/50 transition-colors duration-200 cursor-pointer border border-border"
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center font-semibold text-xs">
                      {member.avatar}
                    </div>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card
                      ${member.status === "present" ? "bg-primary" : 
                        member.status === "wfh" ? "bg-accent-foreground" : 
                        "bg-destructive"}`}>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">
                      {member.name}
                    </p>
                    <p className="text-[10px] text-muted-foreground truncate">
                      {member.status === "present" && `🏢 ${member.location}`}
                      {member.status === "wfh" && `🏠 ${member.location}`}
                      {member.status === "leave" && `📅 ${member.leaveType}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
       {/* Pending Approvals */}
<Card className="overflow-hidden rounded-2xl">

  {/* Header */}
  <div className="flex items-center justify-between border-b bg-muted/40 p-5">
    <div className="flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <PendingApprovalIcon className="h-6 w-6" />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Pending Approvals
        </h2>
        <p className="text-sm text-muted-foreground">
          Track requests awaiting approval.
        </p>
      </div>
    </div>

    <Badge variant="secondary">
      {
        dashboardData.pendingApprovals.filter(
          (a) => a.status === "pending"
        ).length
      }{" "}
      Pending
    </Badge>
  </div>

  {/* Approval List */}
  <div className="max-h-80 overflow-y-auto">
    {dashboardData.pendingApprovals.map((approval, index) => (
      <div
        key={approval.id}
        className="group flex items-center justify-between border-b border-border p-4 transition-colors hover:bg-accent/40 last:border-b-0"
      >
        <div className="flex items-start gap-4">

          {/* Timeline */}
          <div className="flex flex-col items-center">
            <div
              className={`h-3 w-3 rounded-full ${
                approval.status === "approved"
                  ? "bg-primary"
                  : approval.status === "rejected"
                  ? "bg-destructive"
                  : "bg-primary"
              }`}
            />

            {index !== dashboardData.pendingApprovals.length - 1 && (
              <div className="mt-1 h-12 w-px bg-border" />
            )}
          </div>

          {/* Details */}
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-semibold text-foreground">
                {approval.type}
              </p>

              <Badge
                variant={
                  approval.status === "pending"
                    ? "secondary"
                    : approval.status === "approved"
                    ? "default"
                    : "destructive"
                }
              >
                {approval.status}
              </Badge>
            </div>

            <p className="mt-1 text-sm text-muted-foreground">
              {approval.description}
            </p>

            <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted-foreground">
              <span>{approval.date}</span>
              <span>•</span>
              <span>{approval.daysAgo} days ago</span>
            </div>
          </div>
        </div>

        {/* Action */}
        {approval.status === "pending" ? (
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              console.log(`Reminder for ${approval.type}`)
            }
          >
            Remind
          </Button>
        ) : (
          <Badge
            variant={
              approval.status === "approved"
                ? "default"
                : "destructive"
            }
          >
            {approval.status}
          </Badge>
        )}
      </div>
    ))}
  </div>

  {/* Footer */}
  <div className="flex justify-end border-t bg-muted/30 p-4">
    <Button>View All</Button>
  </div>
</Card>

         

{/* Missing Punch Details */}
{dashboardData.missingPunch.count > 0 && (
  <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">

    {/* Header */}
    <div className="flex items-center justify-between border-b bg-muted/40 p-5">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl">
          <MissingPunchIcon className="h-12 w-12" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Missing Punches
          </h2>
          <p className="text-sm text-muted-foreground">
            Complete your missing punches to avoid attendance issues.
          </p>
        </div>
      </div>

      <div className="rounded-full bg-destructive/10 px-3 py-1 text-sm font-semibold text-destructive">
        {dashboardData.missingPunch.count}
      </div>
    </div>

    {/* Records */}
    <div className="max-h-80 overflow-y-auto">
      {dashboardData.missingPunch.records.map((record, index) => (
        <div
          key={index}
          className="group flex items-center justify-between border-b last:border-b-0 border-border p-4 transition-colors hover:bg-accent/40"
        >
          <div className="flex items-start gap-4">

            {/* Timeline */}
            <div className="flex flex-col items-center">
              <div className="h-3 w-3 rounded-full bg-destructive" />

              {index !== dashboardData.missingPunch.records.length - 1 && (
                <div className="mt-1 h-12 w-px bg-border" />
              )}
            </div>

            {/* Details */}
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <p className="font-semibold text-foreground">
                  {new Date(record.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>

                <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-[10px] font-semibold text-destructive">
                  Missing {record.missing}
                </span>
              </div>

              <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted-foreground">
                {record.timeIn ? (
                  <span>🟢 In: {record.timeIn}</span>
                ) : (
                  <span className="text-destructive">
                    In Missing
                  </span>
                )}

                {record.timeOut ? (
                  <span>🔵 Out: {record.timeOut}</span>
                ) : (
                  <span className="text-destructive">
                    Out Missing
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Action */}
          <button className="
              rounded-lg
              border
              border-primary/20
              bg-primary/10
              px-4
              py-2
              text-xs
              font-medium
              text-primary
              transition-all
              hover:bg-primary
              hover:text-primary-foreground
            "
          >
            Regularize
          </button>
        </div>
      ))}
    </div>

    {/* Footer */}
   <div className="flex justify-end border-t bg-muted/30 p-4">
    <button className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90">
      Regularize All
    </button>
   </div>
  </div>
)}

          {/* Upcoming Holidays */}
          {/* <div className="bg-card rounded-xl shadow-sm border border-border p-6 transition-colors duration-200">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Upcoming Holidays
            </h2>
            <div className="space-y-4">
              {holidays.slice(0, 3).map((holiday, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-3 border border-border rounded-lg hover:bg-accent/50 transition-colors duration-200"
                >
                  <div className="w-12 h-12 bg-destructive/10 rounded-lg flex flex-col items-center justify-center">
                    <span className="text-sm font-bold text-destructive">
                      {new Date(holiday.date).getDate()}
                    </span>
                    <span className="text-xs text-destructive/80">
                      {new Date(holiday.date).toLocaleString("default", {
                        month: "short",
                      })}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">
                      {holiday.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {new Date(holiday.date).toLocaleDateString("en-US", {
                        weekday: "long",
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div> */}

          
        </div>
      </div>
    </div>
  );
}



// Reusable Leave Balance Item


// Reusable Quick Action Component



// export function DashboardEmployeePage() {
//   return (
//     <div className="space-y-6">
//       <h1 className="text-3xl font-bold">Employee Dashboard</h1>
      
//       {/* Today's Events Banner */}
//       <TodaysEventsBanner />
      
//       {/* Widget Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//         <EventSummaryCard />
//         <UpcomingEventsWidget />
//         {/* TODO: Add more widgets:
//           - Attendance Summary
//           - Leave Balance
//           - My Projects
//           - My Tickets
//           - Recent Timesheets
//         */}
//       </div>
//     </div>
//   );
// }
