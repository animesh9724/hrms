"use client";

import { useState } from "react";
import { employees } from "@/data/employees";
import {
  Mail,
  User,
  Badge,
  Briefcase,
  Clock,
  Building2,
  Edit3,
  Calendar,
} from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";

export default function MyProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const employee = employees.find((u) => u.id === "E-201");

  if (!employee) {
    return (
      <div className="space-y-8">
        <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-8 text-center transition-colors duration-200">
          <div className="w-16 h-16 mx-auto mb-4 bg-dark-100 dark:bg-dark-700 rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-dark-400 dark:text-dark-500" />
          </div>
          <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-50 mb-2">
            Profile Not Found
          </h2>
          <p className="text-dark-600 dark:text-dark-400">
            Unable to load your profile information.
          </p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    const statusColors: { [key: string]: string } = {
      available:
        "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
      busy: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800",
      "on leave":
        "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
      offline:
        "bg-dark-100 text-dark-800 border-dark-200 dark:bg-dark-700 dark:text-dark-300 dark:border-dark-600",
    };
    return (
      statusColors[status.toLowerCase()] ||
      "bg-dark-100 text-dark-800 border-dark-200 dark:bg-dark-700 dark:text-dark-300 dark:border-dark-600"
    );
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="My Profile"
        subtitle="View and manage your professional information and preferences"
        actions={
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-dark-800 border border-dark-300 dark:border-dark-600 rounded-xl text-dark-700 dark:text-dark-300 hover:bg-dark-50 dark:hover:bg-dark-700 transition-colors duration-200"
          >
            <Edit3 className="w-4 h-4" />
            <span>{isEditing ? "Cancel Editing" : "Edit Profile"}</span>
          </button>
        }
      />

      {/* Profile Overview Card */}
      <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 overflow-hidden transition-colors duration-200">
        <div className="bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 px-6 py-8 border-b border-primary-200 dark:border-primary-800">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-20 h-20 bg-white dark:bg-dark-800 rounded-2xl border border-primary-200 dark:border-primary-700 flex items-center justify-center shadow-sm">
              <div className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                {employee.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-semibold text-dark-900 dark:text-dark-50 mb-2">
                {employee.name}
              </h2>
              <p className="text-dark-600 dark:text-dark-400 mb-3">
                {employee.role}
              </p>
              <div
                className={`inline-flex items-center px-3 py-1 rounded-lg border text-sm font-medium transition-colors ${getStatusColor(
                  employee.availability
                )}`}
              >
                <Clock className="w-4 h-4 mr-2" />
                {employee.availability.charAt(0).toUpperCase() +
                  employee.availability.slice(1)}
              </div>
            </div>
          </div>
        </div>

        {/* Profile Details Grid */}
        <div className="grid lg:grid-cols-2 gap-8 p-8">
          {/* Personal Information */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                <User className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-50">
                Personal Information
              </h3>
            </div>

            <div className="space-y-4">
              <InfoItem
                icon={Mail}
                label="Email Address"
                value={employee.email}
                isEditing={isEditing}
              />
              <InfoItem
                icon={Badge}
                label="Employee ID"
                value={employee.id}
                isEditing={isEditing}
              />
            </div>
          </div>

          {/* Work Details */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <Building2 className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-50">
                Work Details
              </h3>
            </div>

            <div className="space-y-4">
              <InfoItem
                icon={Briefcase}
                label="Current Role"
                value={employee.role}
                isEditing={isEditing}
              />
              <InfoItem
                icon={Calendar}
                label="Current Project New"
                value={employee.currentProject || "No active project"}
                isEditing={isEditing}
                isEmpty={!employee.currentProject}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Projects Completed" value="12" color="primary" />
        <StatCard label="Current Tasks" value="8" color="green" />
        <StatCard label="Team Members" value="24" color="orange" />
        <StatCard label="Years with Company" value="2" color="purple" />
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6 transition-colors duration-200">
        <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-50 mb-6">
          Recent Activity
        </h2>
        <div className="space-y-4">
          {[
            {
              action: "Profile information updated",
              time: "2 hours ago",
              type: "profile",
            },
            {
              action: "Completed project milestone",
              time: "1 day ago",
              type: "project",
            },
            {
              action: "Team meeting attended",
              time: "2 days ago",
              type: "meeting",
            },
            {
              action: "Training session completed",
              time: "3 days ago",
              type: "training",
            },
          ].map((activity, index) => (
            <ActivityItem
              key={index}
              action={activity.action}
              time={activity.time}
              type={activity.type}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Reusable Info Item Component
function InfoItem({
  icon: Icon,
  label,
  value,
  isEditing,
  isEmpty = false,
}: {
  icon: React.ComponentType<any>;
  label: string;
  value: string;
  isEditing: boolean;
  isEmpty?: boolean;
}) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl border border-dark-200 dark:border-dark-600 bg-dark-50 dark:bg-dark-700/50 hover:bg-white dark:hover:bg-dark-700 transition-colors duration-200">
      <div className="flex items-center gap-3">
        <Icon className="w-4 h-4 text-dark-400 dark:text-dark-500" />
        <div>
          <p className="text-sm text-dark-500 dark:text-dark-400">{label}</p>
          <p
            className={`font-medium ${
              isEmpty
                ? "text-dark-400 dark:text-dark-500"
                : "text-dark-900 dark:text-dark-50"
            }`}
          >
            {value}
          </p>
        </div>
      </div>
      {isEditing && (
        <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium px-3 py-1 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors">
          Edit
        </button>
      )}
    </div>
  );
}

// Reusable Stat Card Component
function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  const colorClasses = {
    primary: {
      bg: "bg-primary-100 dark:bg-primary-900/30",
      gradient: "from-primary-600 to-primary-700",
    },
    green: {
      bg: "bg-green-100 dark:bg-green-900/30",
      gradient: "from-green-600 to-green-700",
    },
    orange: {
      bg: "bg-orange-100 dark:bg-orange-900/30",
      gradient: "from-orange-600 to-orange-700",
    },
    purple: {
      bg: "bg-purple-100 dark:bg-purple-900/30",
      gradient: "from-purple-600 to-purple-700",
    },
  };

  const { bg, gradient } =
    colorClasses[color as keyof typeof colorClasses] || colorClasses.primary;

  return (
    <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6 text-center transition-colors duration-200">
      <div
        className={`w-12 h-12 mx-auto mb-3 ${bg} rounded-2xl flex items-center justify-center`}
      >
        <div className={`w-6 h-6 bg-gradient-to-r ${gradient} rounded-lg`} />
      </div>
      <p className="text-2xl font-bold text-dark-900 dark:text-dark-50 mb-1">
        {value}
      </p>
      <p className="text-sm text-dark-600 dark:text-dark-400">{label}</p>
    </div>
  );
}

// Reusable Activity Item Component
function ActivityItem({
  action,
  time,
  type,
}: {
  action: string;
  time: string;
  type: string;
}) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case "profile":
        return "bg-primary-500";
      case "project":
        return "bg-green-500";
      case "meeting":
        return "bg-purple-500";
      case "training":
        return "bg-orange-500";
      default:
        return "bg-dark-500";
    }
  };

  return (
    <div className="flex items-center space-x-4 p-3 rounded-lg hover:bg-dark-50 dark:hover:bg-dark-700/50 transition-colors duration-200">
      <div className={`w-3 h-3 rounded-full ${getTypeColor(type)}`} />
      <div className="flex-1">
        <p className="text-sm font-medium text-dark-900 dark:text-dark-50">
          {action}
        </p>
        <p className="text-xs text-dark-500 dark:text-dark-400">{time}</p>
      </div>
      <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium px-3 py-1 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors">
        View
      </button>
    </div>
  );
}
