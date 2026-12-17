"use client";

import { useState } from "react";
import PageHeader from "./PageHeader";
import StatCard from "./StatsCard";
import LeaveBalanceItem from "./LeaveBalance";

export default function EmployeeDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data - in real app, this would come from API
  const employeeData = {
    name: "Sarah Johnson",
    designation: "Senior Software Engineer",
    employeeId: "EMP-2024-789",
    department: "Engineering",
    joinDate: "2022-03-15",
  };

  const noticeBoard = [
    {
      id: 1,
      title: "Annual Company Meet 2024",
      date: "2024-12-20",
      type: "event",
      priority: "high",
    },
    {
      id: 2,
      title: "New HR Policies Effective Jan 1st",
      date: "2024-12-28",
      type: "policy",
      priority: "medium",
    },
    {
      id: 3,
      title: "Server Maintenance - Dec 25th",
      date: "2024-12-25",
      type: "maintenance",
      priority: "medium",
    },
  ];

  const projects = [
    {
      id: 1,
      name: "Project Phoenix",
      progress: 75,
      deadline: "2024-12-30",
      status: "in-progress",
    },
    {
      id: 2,
      name: "Mobile App Redesign",
      progress: 30,
      deadline: "2024-12-25",
      status: "in-progress",
    },
    {
      id: 3,
      name: "API Integration",
      progress: 100,
      deadline: "2024-12-15",
      status: "completed",
    },
  ];

  const holidays = [
    { date: "2024-12-25", name: "Christmas Day" },
    { date: "2025-01-01", name: "New Year's Day" },
    { date: "2025-01-15", name: "Pongal" },
    { date: "2025-03-08", name: "Holi" },
  ];

  const attendance = {
    present: 22,
    absent: 1,
    late: 2,
    totalWorkingDays: 23,
  };

  const leaveBalance = {
    sick: 12,
    casual: 8,
    earned: 18,
    taken: 5,
  };

  const awards = [
    { title: "Employee of the Month", date: "2024-11-30" },
    { title: "Best Team Player", date: "2024-08-15" },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-destructive bg-destructive/10";
      case "medium":
        return "text-secondary-foreground bg-secondary";
      default:
        return "text-primary bg-primary/10";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-primary bg-primary/10";
      case "in-progress":
        return "text-foreground bg-muted";
      default:
        return "text-muted-foreground bg-muted";
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Employee Dashboard"
        subtitle={`Welcome back, ${employeeData.name}! 👋`}
        meta={
          <div className="text-right">
            <p className="text-sm text-dark-500 dark:text-dark-400">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <p className="text-lg font-semibold text-dark-900 dark:text-dark-50">
              {employeeData.designation}
            </p>
          </div>
        }
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Attendance"
          value={`${attendance.present}/${attendance.totalWorkingDays}`}
          subtitle="95.6% Present"
          icon="check"
          color="green"
        />

        <StatCard
          title="Leaves Balance"
          value={`${leaveBalance.sick + leaveBalance.earned}`}
          subtitle="Days Available"
          icon="calendar"
          color="primary"
        />

        <StatCard
          title="Projects"
          value={`${projects.filter((p) => p.status === "in-progress").length}`}
          subtitle="In Progress"
          icon="project"
          color="orange"
        />

        <StatCard
          title="Awards"
          value={`${awards.length}`}
          subtitle="Achievements"
          icon="award"
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Notice Board */}
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6 transition-colors duration-200">
            <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Notice Board
            </h2>
              {/* <span className="text-sm text-primary-600 dark:text-primary-400 font-medium cursor-pointer hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                View All
              </span> */}
            </div>
            <div className="space-y-4">
              {noticeBoard.map((notice) => (
                <div
                  key={notice.id}
                  className="flex items-start gap-4 p-4 border border-dark-200 dark:border-dark-600 rounded-lg hover:bg-dark-50 dark:hover:bg-dark-700/50 transition-colors duration-200"
                >
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                      notice.priority
                    )}`}
                  >
                    {notice.priority}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-dark-900 dark:text-dark-50">
                      {notice.title}
                    </h3>
                    <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">
                      {new Date(notice.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6 transition-colors duration-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-50">
                My Projects
              </h2>
              <span className="text-sm text-primary-600 dark:text-primary-400 font-medium cursor-pointer hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                View All
              </span>
            </div>
            <div className="space-y-6">
              {projects.map((project) => (
                <div key={project.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-dark-900 dark:text-dark-50">
                      {project.name}
                    </h3>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        project.status
                      )}`}
                    >
                      {project.status}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-dark-600 dark:text-dark-400">
                        Progress
                      </span>
                      <span className="font-medium text-dark-900 dark:text-dark-50">
                        {project.progress}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          project.status === "completed"
                            ? "bg-primary"
                            : "bg-primary/70"
                        }`}
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-dark-500 dark:text-dark-400">
                      <span>
                        Deadline:{" "}
                        {new Date(project.deadline).toLocaleDateString()}
                      </span>
                      <span>
                        {Math.ceil(
                          (new Date(project.deadline).getTime() -
                            new Date().getTime()) /
                            (1000 * 3600 * 24)
                        )}{" "}
                        days left
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Upcoming Holidays */}
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6 transition-colors duration-200">
            <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-50 mb-6">
              Upcoming Holidays
            </h2>
            <div className="space-y-4">
              {holidays.slice(0, 3).map((holiday, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-3 border border-dark-200 dark:border-dark-600 rounded-lg hover:bg-dark-50 dark:hover:bg-dark-700/50 transition-colors duration-200"
                >
                  <div className="w-12 h-12 bg-destructive/10 rounded-lg flex flex-col items-center justify-center">
                    <span className="text-sm font-bold text-destructive">
                      {new Date(holiday.date).getDate()}
                    </span>
                    <span className="text-xs text-destructive">
                      {new Date(holiday.date).toLocaleString("default", {
                        month: "short",
                      })}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium text-dark-900 dark:text-dark-50">
                      {holiday.name}
                    </h3>
                    <p className="text-sm text-dark-500 dark:text-dark-400">
                      {new Date(holiday.date).toLocaleDateString("en-US", {
                        weekday: "long",
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leave Balance */}
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6 transition-colors duration-200">
            <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-50 mb-6">
              Leave Balance
            </h2>
            <div className="space-y-4">
              <LeaveBalanceItem
                type="Sick Leave"
                days={leaveBalance.sick}
                color="primary"
              />
              <LeaveBalanceItem
                type="Casual Leave"
                days={leaveBalance.casual}
                color="green"
              />
              <LeaveBalanceItem
                type="Earned Leave"
                days={leaveBalance.earned}
                color="orange"
              />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6 transition-colors duration-200">
            <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-50 mb-6">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <QuickAction
                icon="clock"
                label="Apply Leave"
                color="primary"
                onClick={() => console.log("Apply Leave")}
              />
              <QuickAction
                icon="home"
                label="WFH Request"
                color="green"
                onClick={() => console.log("WFH Request")}
              />
              <QuickAction
                icon="document"
                label="Payslips"
                color="purple"
                onClick={() => console.log("Payslips")}
              />
              <QuickAction
                icon="user"
                label="Profile"
                color="orange"
                onClick={() => console.log("Profile")}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



// Reusable Leave Balance Item


// Reusable Quick Action Component
function QuickAction({
  icon,
  label,
  color,
  onClick,
}: {
  icon: string;
  label: string;
  color: string;
  onClick: () => void;
}) {
  const colorClasses = {
    primary: {
      bg: "bg-primary/10",
      text: "text-primary",
      hover: "hover:bg-primary/20 hover:border-primary",
    },
    green: {
      bg: "bg-primary/10",
      text: "text-primary",
      hover: "hover:bg-primary/20 hover:border-primary",
    },
    purple: {
      bg: "bg-accent",
      text: "text-accent-foreground",
      hover: "hover:bg-accent/80 hover:border-accent-foreground",
    },
    orange: {
      bg: "bg-secondary",
      text: "text-secondary-foreground",
      hover: "hover:bg-secondary/80 hover:border-secondary-foreground",
    },
  };

  const { bg, text, hover } =
    colorClasses[color as keyof typeof colorClasses] || colorClasses.primary;

  const getIconPath = () => {
    switch (icon) {
      case "clock":
        return (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        );
      case "home":
        return (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        );
      case "document":
        return (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        );
      case "user":
        return (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        );
      default:
        return null;
    }
  };

  return (
    <button
      onClick={onClick}
      className={`p-4 border border-dark-200 dark:border-dark-600 rounded-lg text-center transition-colors duration-200 ${hover}`}
    >
      <div
        className={`w-8 h-8 ${bg} rounded-lg flex items-center justify-center mx-auto mb-2`}
      >
        <svg
          className={`w-4 h-4 ${text}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {getIconPath()}
        </svg>
      </div>
      <span className="text-sm font-medium text-dark-700 dark:text-dark-300">
        {label}
      </span>
    </button>
  );
}
