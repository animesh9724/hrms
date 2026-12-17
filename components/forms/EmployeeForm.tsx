// components/forms/EmployeeForm.tsx
"use client";

import { useState, useEffect } from "react";
import { departments } from "@/data/departments";

export interface EmployeeFormData {
  id?: string;
  companyId: string;
  departmentId: string;
  designationId: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  dob: string;
  joiningDate: string;
  availability: "available" | "wfh" | "on-leave" | "unavailable";
  currentProject: string;
  salary: number;
  address: string;
}

interface EmployeeFormProps {
  initialData?: EmployeeFormData;
  onSubmit: (data: EmployeeFormData) => void;
  onCancel: () => void;
  isEditing?: boolean;
  isLoading?: boolean;
}

export default function EmployeeForm({
  initialData,
  onSubmit,
  onCancel,
  isEditing = false,
  isLoading = false,
}: EmployeeFormProps) {
  const [formData, setFormData] = useState<EmployeeFormData>({
    companyId: "",
    departmentId: "",
    designationId: "",
    name: "",
    role: "",
    email: "",
    phone: "",
    dob: "",
    joiningDate: "",
    availability: "available",
    currentProject: "",
    salary: 0,
    address: "",
  });

  const [designations, setDesignations] = useState<any[]>([]);

  // Initialize form with initial data when editing
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
      // Load designations for the initial department
      const department = departments.find(
        (dept) => dept.id === initialData.departmentId
      );
      setDesignations(department?.designations || []);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    if (name === "departmentId") {
      // Update designations when department changes
      const department = departments.find((dept) => dept.id === value);
      setDesignations(department?.designations || []);
      setFormData((prev) => ({
        ...prev,
        [name]: value,
        designationId: "", // Reset designation when department changes
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const getDepartmentDesignations = (departmentId: string) => {
    const department = departments.find((dept) => dept.id === departmentId);
    return department?.designations || [];
  };

  return (
    <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-50 mb-4">
              Personal Information
            </h3>
          </div>

          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              placeholder="Enter employee name"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              placeholder="Enter email address"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              placeholder="Enter phone number"
            />
          </div>

          <div>
            <label
              htmlFor="dob"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Date of Birth <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="dob"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            />
          </div>

          {/* Employment Information */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-50 mb-4">
              Employment Information
            </h3>
          </div>

          <div>
            <label
              htmlFor="companyId"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Company ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="companyId"
              name="companyId"
              value={formData.companyId}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              placeholder="Enter company ID"
            />
          </div>

          <div>
            <label
              htmlFor="departmentId"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Department <span className="text-red-500">*</span>
            </label>
            <select
              id="departmentId"
              name="departmentId"
              value={formData.departmentId}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <option value="">Select Department</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="designationId"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Designation <span className="text-red-500">*</span>
            </label>
            <select
              id="designationId"
              name="designationId"
              value={formData.designationId}
              onChange={handleChange}
              required
              disabled={isLoading || !formData.departmentId}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <option value="">Select Designation</option>
              {designations.map((designation) => (
                <option key={designation.id} value={designation.id}>
                  {designation.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="role"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Role <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              placeholder="Enter job role"
            />
          </div>

          <div>
            <label
              htmlFor="joiningDate"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Joining Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="joiningDate"
              name="joiningDate"
              value={formData.joiningDate}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            />
          </div>

          <div>
            <label
              htmlFor="salary"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Salary (₹)
            </label>
            <input
              type="number"
              id="salary"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              placeholder="Enter salary"
            />
          </div>

          <div>
            <label
              htmlFor="currentProject"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Current Project
            </label>
            <input
              type="text"
              id="currentProject"
              name="currentProject"
              value={formData.currentProject}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              placeholder="Enter project ID"
            />
          </div>

          <div>
            <label
              htmlFor="availability"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Availability <span className="text-red-500">*</span>
            </label>
            <select
              id="availability"
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <option value="available">Available</option>
              <option value="wfh">Work From Home</option>
              <option value="on-leave">On Leave</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="address"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Address
            </label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              disabled={isLoading}
              rows={3}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              placeholder="Enter address"
            />
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex gap-4 pt-6 border-t border-dark-200 dark:border-dark-700">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="px-6 py-2 border border-dark-300 dark:border-dark-600 text-dark-700 dark:text-dark-300 rounded-lg font-medium transition-colors duration-200 hover:bg-dark-50 dark:hover:bg-dark-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-2 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white rounded-lg font-medium transition-colors duration-200 flex items-center gap-2 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <svg
                  className="w-5 h-5 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                {isEditing ? "Updating..." : "Creating..."}
              </>
            ) : (
              <>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                {isEditing ? "Update Employee" : "Create Employee"}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
