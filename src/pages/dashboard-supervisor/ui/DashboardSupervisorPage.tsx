'use client';

import PageHeader from "@/pages/dashboard-employee/ui/components/PageHeader";
import { Card } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { ApprovalActions } from "@/features/leave/approve-leave/ui/ApprovalActions";
import { Badge } from "@/shared/ui/badge";
import { TeamCalendar } from "@/features/team/calendar";
import { TeamAttendanceStats } from "@/features/team/attendance";
import { PendingTimesheetApprovals } from "@/features/timesheet/approve-timesheet";
import MyTeamWidget from "@/features/team/directory/ui/MyTeamWidget";

// Dummy leave data
const dummyLeaves = [
   {
      id: "L1",
      employeeName: "Alice Johnson",
      leaveType: "ANNUAL",
      status: "PENDING",
      startDate: "2026-02-01",
      endDate: "2026-02-03",
      days: 3,
      reason: "Family function",
   },
   {
      id: "L2",
      employeeName: "Bob Smith",
      leaveType: "SICK",
      status: "PENDING",
      startDate: "2026-02-05",
      endDate: "2026-02-06",
      days: 2,
      reason: "Fever",
   },
   {
      id: "L3",
      employeeName: "Carol Lee",
      leaveType: "CASUAL",
      status: "PENDING",
      startDate: "2026-02-07",
      endDate: "2026-02-07",
      days: 1,
      reason: "Personal work",
   },
];

// Dummy WFH data
const dummyWfhs = [
   {
      id: "W1",
      employeeName: "David Kim",
      wfhType: "FULL_DAY",
      status: "PENDING",
      startDate: "2026-02-02",
      endDate: "2026-02-02",
      totalDays: 1,
      reason: "Plumber visit",
   },
   {
      id: "W2",
      employeeName: "Eva Green",
      wfhType: "HALF_DAY",
      status: "PENDING",
      startDate: "2026-02-03",
      endDate: "2026-02-03",
      totalDays: 0.5,
      reason: "Doctor appointment",
   },
   {
      id: "W3",
      employeeName: "Frank White",
      wfhType: "FULL_DAY",
      status: "PENDING",
      startDate: "2026-02-04",
      endDate: "2026-02-04",
      totalDays: 1,
      reason: "Home repair",
   },
];

function handleApproveWfh(id: string) {
   // Dummy approve handler
   alert(`WFH ${id} approved!`);
}
function handleRejectWfh(id: string) {
   // Dummy reject handler
   alert(`WFH ${id} rejected!`);
}

export function DashboardSupervisorPage() {
   const supervisorData = {
      name: "John Smith", // Replace with real supervisor name
      designation: "Team Supervisor",
      date: new Date(),
   };

   return (
      <div className="space-y-6">
         <PageHeader
            title="Supervisor Dashboard"
            subtitle={`Welcome back, ${supervisorData.name}! 👋`}
            meta={
               <div className="text-sm text-muted-foreground">
                  {supervisorData.date.toLocaleDateString(undefined, {
                     weekday: 'long',
                     year: 'numeric',
                     month: 'long',
                     day: 'numeric'
                  })}
               </div>
            }
            actions={
               <div className="text-base font-medium text-muted-foreground">
                  {supervisorData.designation}
               </div>
            }
         />
             <TeamAttendanceStats />
             <div className="grid grid-cols-1 gap-6">
                {/* Timesheet Approvals */}
                <div className="flex flex-col h-full">
                   <PendingTimesheetApprovals />
                </div>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {/* Top Leaves Section */}
            <Card className="overflow-hidden rounded-2xl">
               <div className="flex items-center justify-between border-b bg-muted/40 p-5">
                  <div className="flex items-center gap-4">
                     <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <span className="text-xl font-semibold">L</span>
                     </div>

                     <div>
                        <h2 className="text-lg font-semibold text-foreground">Top Leave Requests</h2>
                        <p className="text-sm text-muted-foreground">
                           Review time-off requests awaiting your approval.
                        </p>
                     </div>
                  </div>

                  <Badge variant="secondary">
                     {dummyLeaves.filter((leave) => leave.status === "PENDING").length} Pending
                  </Badge>
               </div>

               <div className="max-h-80 overflow-y-auto">
                  {dummyLeaves.slice(0, 3).map((leave, index) => (
                     <div
                        key={leave.id}
                        className="group flex items-center justify-between gap-4 border-b border-border p-4 transition-colors hover:bg-accent/40 last:border-b-0"
                     >
                        <div className="flex items-start gap-4">
                           <div className="flex flex-col items-center">
                              <div className="h-3 w-3 rounded-full bg-primary" />
                              {index !== dummyLeaves.slice(0, 3).length - 1 && (
                                 <div className="mt-1 h-14 w-px bg-border" />
                              )}
                           </div>

                           <div>
                              <div className="flex flex-wrap items-center gap-2">
                                 <p className="font-semibold text-foreground">{leave.employeeName}</p>
                                 <Badge variant="secondary">{leave.leaveType}</Badge>
                              </div>

                              <p className="mt-1 text-sm text-muted-foreground">{leave.reason}</p>

                              <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
                                 <span>{leave.startDate} to {leave.endDate}</span>
                                 <span>•</span>
                                 <span>{leave.days} days</span>
                                 <span>•</span>
                                 <span>{leave.status}</span>
                              </div>
                           </div>
                        </div>

                        <ApprovalActions leaveId={leave.id} />
                     </div>
                  ))}
               </div>

               <div className="flex justify-end border-t bg-muted/30 p-4">
                  <Button variant="outline" size="sm">View All</Button>
               </div>
            </Card>

            {/* Top WFH Section */}
            <Card className="overflow-hidden rounded-2xl">
               <div className="flex items-center justify-between border-b bg-muted/40 p-5">
                  <div className="flex items-center gap-4">
                     <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <span className="text-xl font-semibold">W</span>
                     </div>

                     <div>
                        <h2 className="text-lg font-semibold text-foreground">Top WFH Requests</h2>
                        <p className="text-sm text-muted-foreground">
                           Track remote work requests pending supervisor action.
                        </p>
                     </div>
                  </div>

                  <Badge variant="secondary">
                     {dummyWfhs.filter((wfh) => wfh.status === "PENDING").length} Pending
                  </Badge>
               </div>

               <div className="max-h-80 overflow-y-auto">
                  {dummyWfhs.slice(0, 3).map((wfh, index) => (
                     <div
                        key={wfh.id}
                        className="group flex items-center justify-between gap-4 border-b border-border p-4 transition-colors hover:bg-accent/40 last:border-b-0"
                     >
                        <div className="flex items-start gap-4">
                           <div className="flex flex-col items-center">
                              <div className="h-3 w-3 rounded-full bg-primary" />
                              {index !== dummyWfhs.slice(0, 3).length - 1 && (
                                 <div className="mt-1 h-14 w-px bg-border" />
                              )}
                           </div>

                           <div>
                              <div className="flex flex-wrap items-center gap-2">
                                 <p className="font-semibold text-foreground">{wfh.employeeName}</p>
                                 <Badge variant="secondary">{wfh.wfhType}</Badge>
                              </div>

                              <p className="mt-1 text-sm text-muted-foreground">{wfh.reason}</p>

                              <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
                                 <span>{wfh.startDate} to {wfh.endDate}</span>
                                 <span>•</span>
                                 <span>{wfh.totalDays} day(s)</span>
                                 <span>•</span>
                                 <span>{wfh.status}</span>
                              </div>
                           </div>
                        </div>

                        <div className="flex gap-2">
                           <Button variant="default" size="sm" onClick={() => handleApproveWfh(wfh.id)}>Approve</Button>
                           <Button variant="secondary" size="sm" onClick={() => handleRejectWfh(wfh.id)}>Reject</Button>
                        </div>
                     </div>
                  ))}
               </div>

               <div className="flex justify-end border-t bg-muted/30 p-4">
                  <Button variant="outline" size="sm">View All</Button>
               </div>
            </Card>
         </div>

         {/* Team Calendar Section */}
         <TeamCalendar />
         <MyTeamWidget />
      </div>
   );
}

// export function DashboardSupervisorPage() {
//   return (
//     <div className="space-y-6">
//       <h1 className="text-3xl font-bold">Supervisor Dashboard</h1>
      
//       {/* Approval Pending Banner */}
//       {/* TODO: Add Approval Pending Banner */}
      
//       {/* Widget Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//         {/* TODO: Add supervisor widgets:
//           - Pending Approvals (Leave/WFH/Timesheet)
//           - Team Attendance Summary
//           - Team Availability Calendar
//           - Team Events
//           - Attendance Compliance
//           - Project Status Overview
//           - Team Member Cards
//         */}
//         <EventSummaryCard />
//         <UpcomingEventsWidget />
//       </div>
//     </div>
//   );
// }
