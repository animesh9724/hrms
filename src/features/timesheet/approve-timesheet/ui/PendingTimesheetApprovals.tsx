"use client";
import { usePendingTimesheets } from "../model/usePendingTimesheets";
import { Card } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { Clock3 } from "lucide-react";

export default function PendingTimesheetApprovals() {
  const { timesheets, approveTimesheet, rejectTimesheet } = usePendingTimesheets();
  const pending = timesheets.filter(ts => ts.status === "PENDING");

  return (
    <Card className="overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b bg-muted/40 p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Clock3 className="h-6 w-6" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Pending Timesheet Approvals
            </h2>
            <p className="text-sm text-muted-foreground">
              Review submitted hours before payroll processing.
            </p>
          </div>
        </div>

        <Badge variant="secondary">{pending.length} Pending</Badge>
      </div>

      <div className="max-h-80 overflow-y-auto">
        {pending.length === 0 ? (
          <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
            No pending timesheets
          </div>
        ) : (
          pending.map((ts, index) => (
            <div
              key={ts.id}
              className="group flex items-center justify-between gap-4 border-b border-border p-4 transition-colors hover:bg-accent/40 last:border-b-0"
            >
              <div className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div className="h-3 w-3 rounded-full bg-primary" />
                  {index !== pending.length - 1 && (
                    <div className="mt-1 h-14 w-px bg-border" />
                  )}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-foreground">{ts.employee}</p>
                    <Badge variant="secondary">{ts.status}</Badge>
                  </div>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {ts.period}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span>Submitted {ts.submittedOn}</span>
                    <span>•</span>
                    <span>{ts.totalHours} total hours</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => approveTimesheet(ts.id)}>
                  Approve
                </Button>
                <Button size="sm" variant="destructive" onClick={() => rejectTimesheet(ts.id)}>
                  Reject
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="flex justify-end border-t bg-muted/30 p-4">
        <Button variant="outline" size="sm">View All</Button>
      </div>
    </Card>
  );
}
