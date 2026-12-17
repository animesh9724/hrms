"use client";

import { Fragment, useEffect, useMemo, useState, type ComponentType } from "react";
import { eachDayOfInterval, format, getDay, isAfter, isSameDay } from "date-fns";
import {
  Briefcase,
  Building2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Home,
  MapPin,
  Plane,
  Search,
  Umbrella,
  Users,
  XCircle,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { cn } from "@/shared/lib/utils";
import { getMonthDays, getNextMonth, getPrevMonth } from "../model/calendarUtils";
import {
  teamCalendarMatrix,
  teamMembers,
  type CalendarStatus,
  type TeamMember,
} from "../model/dummyTeamCalendarData";

type ViewerRole = "employee" | "supervisor" | "hr" | "admin";
type ViewMode = "orgUnit" | "activeProject" | "location" | "organization";
type DateMode = "month" | "today" | "range";
type DisplayStatus = CalendarStatus | "holiday";

interface TeamCalendarProps {
  viewerRole?: ViewerRole;
}

const currentEmployeeId = "1";
const allStatuses: DisplayStatus[] = ["holiday", "leave", "wfh", "office", "no-show"];

const statusVariants: Record<DisplayStatus, string> = {
  holiday: "border-accent bg-accent text-accent-foreground",
  leave: "border-destructive/20 bg-destructive/10 text-destructive",
  wfh: "border-secondary bg-secondary text-secondary-foreground",
  office: "border-primary/20 bg-primary/10 text-primary",
  "no-show": "border-muted bg-muted text-muted-foreground",
};

const statusLabels: Record<DisplayStatus, string> = {
  holiday: "Holiday",
  leave: "Leave",
  wfh: "WFH",
  office: "Office",
  "no-show": "No Show",
};

const statusIcons: Record<DisplayStatus, ComponentType<{ className?: string }>> = {
  holiday: Umbrella,
  leave: Plane,
  wfh: Home,
  office: Briefcase,
  "no-show": XCircle,
};

const roleViewOptions: Record<ViewerRole, ViewMode[]> = {
  employee: ["orgUnit", "activeProject", "location"],
  supervisor: ["orgUnit", "activeProject", "location"],
  hr: ["organization", "orgUnit", "location"],
  admin: ["orgUnit", "location"],
};

const viewModeLabels: Record<ViewMode, string> = {
  orgUnit: "Org unit",
  activeProject: "Active projects",
  location: "Office location",
  organization: "Whole organization",
};

const roleSummaries: Record<ViewerRole, string> = {
  employee: "Members from your org unit, active projects, or office location.",
  supervisor: "Members by your org unit, active project teams, or office location.",
  hr: "Whole organization view with drill-down by org unit and office locations.",
  admin: "Admin visibility by assigned org unit and office locations.",
};

function getMemberInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getActiveProjectNames(member: TeamMember) {
  return member.projects
    .filter((project) => project.status === "active")
    .map((project) => project.projectName);
}

function getMemberLocationLabel(member: TeamMember) {
  return `${member.officeLocation}, ${member.building}, ${member.floor}`;
}

export default function TeamCalendar({ viewerRole = "supervisor" }: TeamCalendarProps) {
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(0);
  const [today, setToday] = useState<Date | null>(null);
  const [memberSearch, setMemberSearch] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>(roleViewOptions[viewerRole][0]);
  const [orgUnitFilter, setOrgUnitFilter] = useState("all");
  const [projectFilter, setProjectFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [selectedStatuses, setSelectedStatuses] = useState<DisplayStatus[]>(allStatuses);
  const [dateMode, setDateMode] = useState<DateMode>("month");
  const [rangeStart, setRangeStart] = useState("2026-01-01");
  const [rangeEnd, setRangeEnd] = useState("2026-01-15");

  const monthDays = getMonthDays(year, month);
  const days = useMemo(() => {
    if (dateMode === "month") return monthDays;
    if (dateMode === "today") return [format(today ?? new Date(), "yyyy-MM-dd")];

    const start = new Date(rangeStart);
    const end = new Date(rangeEnd);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || isAfter(start, end)) {
      return monthDays;
    }

    return eachDayOfInterval({ start, end }).map((date) => format(date, "yyyy-MM-dd"));
  }, [dateMode, monthDays, rangeEnd, rangeStart, today]);
  const currentEmployee = (teamMembers.find((member) => member.id === currentEmployeeId) ?? teamMembers[0]) as TeamMember;
  const allowedViewModes = roleViewOptions[viewerRole];

  useEffect(() => {
    setToday(new Date());
  }, []);

  useEffect(() => {
    setViewMode(roleViewOptions[viewerRole][0]);
  }, [viewerRole]);

  const isWeekend = (day: string) => {
    const weekday = getDay(new Date(day));
    return weekday === 0 || weekday === 6;
  };

  const getStatus = (member: TeamMember, day: string): DisplayStatus | undefined => {
    return isWeekend(day) ? "holiday" : teamCalendarMatrix[member.id]?.[day];
  };

  const orgUnits = useMemo(
    () => Array.from(new Set(teamMembers.map((member) => member.orgUnit))).sort(),
    []
  );
  const locations = useMemo(
    () => Array.from(new Set(teamMembers.map(getMemberLocationLabel))).sort(),
    []
  );
  const activeProjects = useMemo(
    () => Array.from(new Set(teamMembers.flatMap(getActiveProjectNames))).sort(),
    []
  );

  const visibleMembers = useMemo(() => {
    const query = memberSearch.trim().toLowerCase();
    const currentProjects = new Set(getActiveProjectNames(currentEmployee));

    return teamMembers.filter((member) => {
      const activeProjectNames = getActiveProjectNames(member);
      const memberLocation = getMemberLocationLabel(member);
      const matchesRole =
        viewerRole === "hr" ? true :
        viewerRole === "admin" ? member.orgUnit === currentEmployee.orgUnit || member.location === currentEmployee.location :
        viewMode === "activeProject" ? activeProjectNames.some((projectName) => currentProjects.has(projectName)) || member.id === currentEmployee.id :
        viewMode === "location" ? memberLocation === getMemberLocationLabel(currentEmployee) :
        member.orgUnit === currentEmployee.orgUnit || member.id === currentEmployee.id;
      const matchesView =
        viewMode === "organization" ? true :
        viewMode === "orgUnit" ? member.orgUnit === (orgUnitFilter === "all" ? member.orgUnit : orgUnitFilter) :
        viewMode === "activeProject" ? activeProjectNames.length > 0 && (projectFilter === "all" || activeProjectNames.includes(projectFilter)) :
        memberLocation === (locationFilter === "all" ? memberLocation : locationFilter);
      const matchesSearch = !query || [
        member.name,
        member.title,
        member.orgUnit,
        member.department,
        member.location,
        member.officeLocation,
        member.building,
        member.floor,
        member.manager,
        ...activeProjectNames,
      ].some((value) => value.toLowerCase().includes(query));
      const matchesStatus = days.some((day) => {
        const status = getStatus(member, day);
        return status ? selectedStatuses.includes(status) : false;
      });

      return matchesRole && matchesView && matchesSearch && matchesStatus;
    });
  }, [currentEmployee, days, locationFilter, memberSearch, orgUnitFilter, projectFilter, selectedStatuses, viewMode, viewerRole]);

  const groupedMembers = useMemo(() => {
    const groups = new Map<string, TeamMember[]>();

    for (const member of visibleMembers) {
      const groupLabels =
        viewMode === "organization" ? [member.orgUnit] :
        viewMode === "orgUnit" ? [member.orgUnit] :
        viewMode === "activeProject" ? ["Team members"] :
        [getMemberLocationLabel(member)];

      for (const label of groupLabels) {
        groups.set(label, [...(groups.get(label) ?? []), member]);
      }
    }

    return Array.from(groups, ([label, members]) => ({ label, members }));
  }, [viewMode, visibleMembers]);

  if (!today) {
    return null;
  }

  const handlePrev = () => {
    const prev = getPrevMonth(year, month);
    setYear(prev.year);
    setMonth(prev.month);
  };

  const handleNext = () => {
    const next = getNextMonth(year, month);
    setYear(next.year);
    setMonth(next.month);
  };

  const toggleStatus = (status: DisplayStatus) => {
    setSelectedStatuses((current) => {
      if (current.includes(status)) {
        const next = current.filter((item) => item !== status);
        return next.length > 0 ? next : current;
      }

      return [...current, status];
    });
  };

  const visibleStatuses = days.flatMap((day) =>
    visibleMembers
      .map((member) => getStatus(member, day))
      .filter((status): status is DisplayStatus => Boolean(status) && selectedStatuses.includes(status))
  );
  const statusCounts = Object.fromEntries(
    allStatuses.map((status) => [status, visibleStatuses.filter((item) => item === status).length])
  ) as Record<DisplayStatus, number>;
  const monthLabel = format(new Date(year, month, 1), "MMMM yyyy");
  const dateRangeLabel = dateMode === "month"
    ? monthLabel
    : dateMode === "today"
    ? `Today: ${format(new Date(days[0]), "MMM d, yyyy")}`
    : `${format(new Date(days[0]), "MMM d")} - ${format(new Date(days[days.length - 1]), "MMM d, yyyy")}`;

  const getDayTitle = (member: TeamMember, day: string, status: DisplayStatus) => {
    return [
      member.name,
      `${format(new Date(day), "MMM d")}: ${statusLabels[status]}`,
      `Org unit: ${member.orgUnit}`,
      `Location: ${getMemberLocationLabel(member)}`,
      viewerRole !== "employee" && (status === "leave" || status === "wfh") ? "Approval: Approved" : undefined,
      viewerRole === "hr" ? `Manager: ${member.manager}` : undefined,
      viewerRole === "admin" ? "Source: Attendance sync" : undefined,
    ].filter(Boolean).join("\n");
  };

  return (
    <Card className="overflow-hidden rounded-2xl">
      <div className="flex flex-col gap-5 border-b bg-muted/40 p-5 xl:flex-row xl:items-start xl:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <CalendarDays className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Team Calendar</h3>
            <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{roleSummaries[viewerRole]}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 xl:justify-end">
          <Button size="sm" variant="outline" onClick={handlePrev}>
            <ChevronLeft className="h-4 w-4" />
            Prev
          </Button>
          <div className="min-w-36 rounded-lg border bg-background px-3 py-2 text-center text-sm font-semibold text-foreground">
            {dateRangeLabel}
          </div>
          <Button size="sm" variant="outline" onClick={handleNext}>
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="border-b bg-background p-4">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1.2fr]">
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">View by</p>
            <Select value={viewMode} onValueChange={(value) => setViewMode(value as ViewMode)}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {allowedViewModes.map((mode) => (
                  <SelectItem key={mode} value={mode}>{viewModeLabels[mode]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {viewMode === "orgUnit" && (
            <div>
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Org unit</p>
              <Select value={orgUnitFilter} onValueChange={setOrgUnitFilter}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All org units</SelectItem>
                  {orgUnits.map((orgUnit) => (
                    <SelectItem key={orgUnit} value={orgUnit}>{orgUnit}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {viewMode === "activeProject" && (
            <div>
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Active project</p>
              <Select value={projectFilter} onValueChange={setProjectFilter}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All active projects</SelectItem>
                  {activeProjects.map((projectName) => (
                    <SelectItem key={projectName} value={projectName}>{projectName}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {viewMode === "location" && (
            <div>
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Office location</p>
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All office locations</SelectItem>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>{location}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Search</p>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={memberSearch}
                onChange={(event) => setMemberSearch(event.target.value)}
                placeholder="Search person, project, org, office"
                className="pl-9"
              />
            </div>
          </div>
        </div>

        <div className="mt-3 grid gap-3 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Calendar range</p>
            <Select value={dateMode} onValueChange={(value) => setDateMode(value as DateMode)}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="month">Monthly view</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="range">Specific date range</SelectItem>
              </SelectContent>
            </Select>
            {dateMode === "range" && (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Input type="date" value={rangeStart} onChange={(event) => setRangeStart(event.target.value)} />
                <Input type="date" value={rangeEnd} onChange={(event) => setRangeEnd(event.target.value)} />
              </div>
            )}
          </div>

          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Status filters</p>
            <div className="flex flex-wrap gap-2">
              {allStatuses.map((status) => {
                const Icon = statusIcons[status];
                const selected = selectedStatuses.includes(status);

                return (
                  <Button
                    key={status}
                    type="button"
                    size="sm"
                    variant={selected ? "default" : "outline"}
                    onClick={() => toggleStatus(status)}
                    className={cn("h-9 gap-2", selected && statusVariants[status])}
                  >
                    <Icon className="h-4 w-4" />
                    {statusLabels[status]}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-3 border-b bg-background p-4 sm:grid-cols-2 xl:grid-cols-5">
        {allStatuses.map((status) => {
          const Icon = statusIcons[status];

          return (
            <button
              key={status}
              type="button"
              onClick={() => toggleStatus(status)}
              className={cn(
                "rounded-xl border bg-card p-3 text-left transition hover:border-primary/40",
                !selectedStatuses.includes(status) && "opacity-50"
              )}
            >
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg border", statusVariants[status])}>
                  <Icon className="h-4 w-4" />
                </span>
                {statusLabels[status]}
              </div>
              <p className="mt-2 text-2xl font-bold text-foreground">{statusCounts[status]}</p>
            </button>
          );
        })}
      </div>

      <div className="p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="h-7 gap-1.5">
              <Users className="h-3.5 w-3.5" />
              {visibleMembers.length} members
            </Badge>
            <Badge variant="outline" className="h-7 gap-1.5">
              <Building2 className="h-3.5 w-3.5" />
              {viewModeLabels[viewMode]}
            </Badge>
            <Badge variant="outline" className="h-7 gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              Office, building, floor
            </Badge>
          </div>
          <span className="rounded-full border bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            Today: {format(today, "MMM d, yyyy")}
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full min-w-[1040px] border-collapse table-fixed">
            <colgroup>
              <col className="w-72" />
              {days.map((day) => (
                <col key={day} />
              ))}
            </colgroup>
            <thead>
              <tr>
                <th className="sticky left-0 z-20 border-b bg-muted/60 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Team Member
                </th>
                {days.map((day) => (
                  <th
                    key={day}
                    className={cn(
                      "border-b bg-muted/60 px-1 py-3 text-center text-xs font-semibold text-muted-foreground",
                      isWeekend(day) && "bg-accent text-accent-foreground",
                      isSameDay(new Date(day), today) && "border-x-2 border-primary bg-primary/20 text-primary ring-1 ring-inset ring-primary/40"
                    )}
                  >
                    <span className="block leading-none">{format(new Date(day), "d")}</span>
                    <span className="mt-1 block text-[10px] font-medium uppercase">
                      {format(new Date(day), "EEE")}
                    </span>
                    {isSameDay(new Date(day), today) && (
                      <span className="mt-1 inline-flex rounded-full bg-primary px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-primary-foreground">
                        Today
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {groupedMembers.length === 0 ? (
                <tr>
                  <td colSpan={days.length + 1} className="h-32 text-center text-sm text-muted-foreground">
                    No team members match the selected view, location, project, org unit, search, and status filters.
                  </td>
                </tr>
              ) : groupedMembers.map((group) => (
                <Fragment key={group.label}>
                  <tr className="border-b bg-muted/30">
                    <td colSpan={days.length + 1} className="sticky left-0 z-10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {group.label} <span className="normal-case tracking-normal">({group.members.length})</span>
                    </td>
                  </tr>
                  {group.members.map((member) => {
                    return (
                      <tr key={`${group.label}-${member.id}`} className="border-b last:border-b-0">
                        <td className="sticky left-0 z-10 bg-card px-4 py-3 align-top">
                          <div className="flex items-start gap-3">
                            <Avatar className="h-9 w-9">
                              <AvatarImage src={member.avatarUrl} alt={member.name} />
                              <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                                {getMemberInitials(member.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-sm font-semibold text-foreground">{member.name}</span>
                                {member.id === currentEmployee.id && <Badge variant="secondary">Me</Badge>}
                              </div>
                              <p className="truncate text-xs text-muted-foreground">{member.title}</p>
                              <p className="mt-1 text-xs text-muted-foreground">{member.orgUnit} · {member.department}</p>
                              <p className="mt-1 text-xs text-muted-foreground">{getMemberLocationLabel(member)}</p>
                            </div>
                          </div>
                        </td>
                        {days.map((day) => {
                          const status = getStatus(member, day);
                          const isFuture = isAfter(new Date(day), today);
                          const isToday = isSameDay(new Date(day), today);
                          const Icon = status ? statusIcons[status] : undefined;
                          const shouldShowStatus = status && selectedStatuses.includes(status) && (!isFuture || status === "leave" || status === "wfh" || status === "holiday");

                          return (
                            <td key={day} className={cn("px-1 py-2 text-center", isToday && "border-x-2 border-primary/70 bg-primary/15 ring-1 ring-inset ring-primary/30")}>
                              {shouldShowStatus && Icon ? (
                                <span
                                  title={getDayTitle(member, day, status)}
                                  className={cn(
                                    "mx-auto flex h-8 w-8 items-center justify-center rounded-lg border transition-transform hover:scale-110",
                                    isToday && "scale-110 shadow-md ring-2 ring-primary/60",
                                    statusVariants[status]
                                  )}
                                >
                                  <Icon className="h-4 w-4" />
                                </span>
                              ) : (
                                <span className="inline-block h-8 w-8" />
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Card>
  );
}
