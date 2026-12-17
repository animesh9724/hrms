export type CalendarStatus = "office" | "wfh" | "leave" | "no-show";
export type ProjectStatus = "active" | "completed" | "paused";

export interface TeamProjectMembership {
  projectId: string;
  projectName: string;
  status: ProjectStatus;
  allocationPercent: number;
  role: string;
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  orgUnit: string;
  department: string;
  location: string;
  officeLocation: string;
  building: string;
  floor: string;
  manager: string;
  avatarUrl?: string;
  projects: TeamProjectMembership[];
}

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Alice Johnson",
    title: "Frontend Engineer",
    orgUnit: "Engineering",
    department: "Product Engineering",
    location: "Pune",
    officeLocation: "Pune HQ",
    building: "Tower A",
    floor: "6th Floor",
    manager: "Maya Iyer",
    projects: [
      { projectId: "hrms", projectName: "HRMS Revamp", status: "active", allocationPercent: 70, role: "UI Lead" },
      { projectId: "analytics", projectName: "People Analytics", status: "active", allocationPercent: 30, role: "Frontend" },
    ],
  },
  {
    id: "2",
    name: "Bob Smith",
    title: "QA Analyst",
    orgUnit: "Quality",
    department: "Delivery Assurance",
    location: "Bengaluru",
    officeLocation: "Bengaluru Campus",
    building: "Block C",
    floor: "3rd Floor",
    manager: "Ravi Menon",
    projects: [
      { projectId: "hrms", projectName: "HRMS Revamp", status: "active", allocationPercent: 100, role: "QA" },
    ],
  },
  {
    id: "3",
    name: "Charlie Davis",
    title: "HR Operations Specialist",
    orgUnit: "People Operations",
    department: "Human Resources",
    location: "Mumbai",
    officeLocation: "Mumbai Office",
    building: "West Wing",
    floor: "2nd Floor",
    manager: "Neha Rao",
    projects: [],
  },
  {
    id: "4",
    name: "Diana Prince",
    title: "Delivery Manager",
    orgUnit: "Engineering",
    department: "Platform Delivery",
    location: "Pune",
    officeLocation: "Pune HQ",
    building: "Tower A",
    floor: "7th Floor",
    manager: "Maya Iyer",
    projects: [
      { projectId: "payroll", projectName: "Payroll Migration", status: "completed", allocationPercent: 20, role: "Delivery" },
      { projectId: "analytics", projectName: "People Analytics", status: "active", allocationPercent: 80, role: "Scrum Master" },
    ],
  },
  {
    id: "5",
    name: "Ethan Wilson",
    title: "Backend Engineer",
    orgUnit: "Engineering",
    department: "Platform Delivery",
    location: "Hyderabad",
    officeLocation: "Hyderabad Tech Park",
    building: "Orion",
    floor: "5th Floor",
    manager: "Maya Iyer",
    projects: [
      { projectId: "benefits", projectName: "Benefits Portal", status: "paused", allocationPercent: 40, role: "API" },
    ],
  },
  {
    id: "6",
    name: "Fatima Khan",
    title: "Recruiter",
    orgUnit: "People Operations",
    department: "Talent Acquisition",
    location: "Delhi",
    officeLocation: "Delhi Office",
    building: "North Block",
    floor: "4th Floor",
    manager: "Neha Rao",
    projects: [
      { projectId: "onboarding", projectName: "Onboarding Sprint", status: "active", allocationPercent: 50, role: "Process Owner" },
    ],
  },
];

export const teamProjects = Array.from(
  new Map(
    teamMembers.flatMap((member) =>
      member.projects.map((project) => [
        project.projectId,
        {
          id: project.projectId,
          name: project.projectName,
          status: project.status,
        },
      ])
    )
  ).values()
);

// Generate dummy data for January 2026 and February 2026
const daysInJan = Array.from({ length: 31 }, (_, i) => `2026-01-${String(i + 1).padStart(2, '0')}`);
const daysInFeb = Array.from({ length: 29 }, (_, i) => `2026-02-${String(i + 1).padStart(2, '0')}`);
const allDays = [...daysInJan, ...daysInFeb];

// Ensure at least one WFH per member for demo
const wfhDays = [
  '2026-01-05', '2026-01-12', '2026-01-19', '2026-01-26',
  '2026-02-02', '2026-02-09', '2026-02-16', '2026-02-23',
];

function randomStatus(day: string, memberId: string): CalendarStatus {
  if (wfhDays.includes(day) && parseInt(memberId) % 2 === 0) return 'wfh';
  // Weighted: office is most common
  const pool: CalendarStatus[] = ['office','office','office','wfh','leave','no-show'];
  return pool[Math.floor(Math.random() * pool.length)];
}

export const teamCalendarMatrix: Record<string, Record<string, CalendarStatus>> = {};
for (const member of teamMembers) {
  teamCalendarMatrix[member.id] = {};
  for (const day of allDays) {
    teamCalendarMatrix[member.id][day] = randomStatus(day, member.id);
  }
}
