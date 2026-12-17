// components/attendance/AttendanceFilters.tsx
"use client";

import { useState, useEffect } from "react";
import { employees } from "@/data/employees";
import { departments } from "@/data/departments";

interface AttendanceFiltersProps {
  onFiltersChange: (filters: {
    employeeName: string;
    departmentId: string;
    month: string;
    year: string;
  }) => void;
}

export default function AttendanceFilters({
  onFiltersChange,
}: AttendanceFiltersProps) {
  const [filters, setFilters] = useState({
    employeeName: "",
    departmentId: "",
    month: (new Date().getMonth() + 1).toString().padStart(2, "0"),
    year: new Date().getFullYear().toString(),
  });

  // Get unique departments
  const uniqueDepartments = departments;

  // Get employee names for autocomplete
  const employeeNames = Array.from(new Set(employees.map((emp) => emp.name)));

  useEffect(() => {
    onFiltersChange(filters);
  }, [filters, onFiltersChange]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      employeeName: "",
      departmentId: "",
      month: (new Date().getMonth() + 1).toString().padStart(2, "0"),
      year: new Date().getFullYear().toString(),
    });
  };

  return (
    <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6">
      <div className="flex flex-col lg:flex-row gap-4 items-end">
        {/* Employee Name Filter */}
        <div className="flex-1 min-w-[200px]">
          <label
            htmlFor="employeeName"
            className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
          >
            Employee Name
          </label>
          <input
            type="text"
            id="employeeName"
            value={filters.employeeName}
            onChange={(e) => handleFilterChange("employeeName", e.target.value)}
            list="employeeNames"
            className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
            placeholder="Search employee..."
          />
          <datalist id="employeeNames">
            {employeeNames.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </div>

        {/* Department Filter */}
        <div className="flex-1 min-w-[200px]">
          <label
            htmlFor="department"
            className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
          >
            Department
          </label>
          <select
            id="department"
            value={filters.departmentId}
            onChange={(e) => handleFilterChange("departmentId", e.target.value)}
            className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
          >
            <option value="">All Departments</option>
            {uniqueDepartments.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.name}
              </option>
            ))}
          </select>
        </div>

        {/* Month Filter */}
        <div className="flex-1 min-w-[150px]">
          <label
            htmlFor="month"
            className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
          >
            Month
          </label>
          <select
            id="month"
            value={filters.month}
            onChange={(e) => handleFilterChange("month", e.target.value)}
            className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
          >
            <option value="01">January</option>
            <option value="02">February</option>
            <option value="03">March</option>
            <option value="04">April</option>
            <option value="05">May</option>
            <option value="06">June</option>
            <option value="07">July</option>
            <option value="08">August</option>
            <option value="09">September</option>
            <option value="10">October</option>
            <option value="11">November</option>
            <option value="12">December</option>
          </select>
        </div>

        {/* Year Filter */}
        <div className="flex-1 min-w-[120px]">
          <label
            htmlFor="year"
            className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
          >
            Year
          </label>
          <select
            id="year"
            value={filters.year}
            onChange={(e) => handleFilterChange("year", e.target.value)}
            className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
          >
            {Array.from({ length: 5 }, (_, i) => {
              const year = new Date().getFullYear() - 2 + i;
              return (
                <option key={year} value={year.toString()}>
                  {year}
                </option>
              );
            })}
          </select>
        </div>

        {/* Clear Filters Button */}
        <div className="lg:flex-shrink-0">
          <button
            onClick={clearFilters}
            className="px-4 py-2 border border-dark-300 dark:border-dark-600 text-dark-700 dark:text-dark-300 rounded-lg font-medium transition-colors duration-200 hover:bg-dark-50 dark:hover:bg-dark-700 whitespace-nowrap"
          >
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  );
}
