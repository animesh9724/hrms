// components/forms/LeaveTypeForm.tsx
"use client";

import { useState, useEffect } from "react";

export interface LeaveTypeFormData {
  id?: string;
  companyId: string;
  name: string;
  description: string;
  maxDays: number;
  requiresApproval: boolean;
  isPaid: boolean;
  accrualType: "annual" | "monthly" | "none";
  accrualRate?: number;
  carryOverAllowed: boolean;
  maxCarryOverDays?: number;
  genderSpecific: "all" | "male" | "female";
  probationPeriodDays?: number;
  colorCode: string;
  isActive: boolean;
}

interface LeaveTypeFormProps {
  initialData?: LeaveTypeFormData;
  onSubmit: (data: LeaveTypeFormData) => void;
  onCancel: () => void;
  isEditing?: boolean;
  isLoading?: boolean;
}

const colorOptions = [
  "#3B82F6",
  "#EF4444",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
  "#EC4899",
  "#06B6D4",
  "#84CC16",
  "#F97316",
  "#6366F1",
];

export default function LeaveTypeForm({
  initialData,
  onSubmit,
  onCancel,
  isEditing = false,
  isLoading = false,
}: LeaveTypeFormProps) {
  const [formData, setFormData] = useState<LeaveTypeFormData>({
    companyId: "",
    name: "",
    description: "",
    maxDays: 0,
    requiresApproval: true,
    isPaid: true,
    accrualType: "annual",
    accrualRate: 0,
    carryOverAllowed: false,
    maxCarryOverDays: 0,
    genderSpecific: "all",
    probationPeriodDays: 0,
    colorCode: "#3B82F6",
    isActive: true,
  });

  // Initialize form with initial data when editing
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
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
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    } else if (type === "number") {
      setFormData((prev) => ({
        ...prev,
        [name]: value === "" ? 0 : Number(value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  return (
    <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Information */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-50 mb-4">
              Basic Information
            </h3>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Leave Type Name <span className="text-red-500">*</span>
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
              placeholder="Enter leave type name"
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="description"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              disabled={isLoading}
              rows={3}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              placeholder="Enter leave type description"
            />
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
              htmlFor="colorCode"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Color Code
            </label>
            <div className="flex gap-2">
              <input
                type="color"
                id="colorCode"
                name="colorCode"
                value={formData.colorCode}
                onChange={handleChange}
                disabled={isLoading}
                className="w-12 h-12 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <div className="flex-1 grid grid-cols-5 gap-1">
                {colorOptions.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, colorCode: color }))
                    }
                    disabled={isLoading}
                    className="w-8 h-8 rounded border border-dark-300 dark:border-dark-600 disabled:opacity-50"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Leave Configuration */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-50 mb-4">
              Leave Configuration
            </h3>
          </div>

          <div>
            <label
              htmlFor="maxDays"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Maximum Days Per Year <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="maxDays"
              name="maxDays"
              value={formData.maxDays}
              onChange={handleChange}
              required
              min="0"
              disabled={isLoading}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              placeholder="Enter maximum days"
            />
          </div>

          <div>
            <label
              htmlFor="accrualType"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Accrual Type <span className="text-red-500">*</span>
            </label>
            <select
              id="accrualType"
              name="accrualType"
              value={formData.accrualType}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <option value="annual">Annual</option>
              <option value="monthly">Monthly</option>
              <option value="none">None</option>
            </select>
          </div>

          {formData.accrualType !== "none" && (
            <div>
              <label
                htmlFor="accrualRate"
                className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
              >
                Accrual Rate (days) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="accrualRate"
                name="accrualRate"
                value={formData.accrualRate}
                onChange={handleChange}
                required
                min="0"
                step="0.1"
                disabled={isLoading}
                className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                placeholder="Enter accrual rate"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="genderSpecific"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Gender Specific
            </label>
            <select
              id="genderSpecific"
              name="genderSpecific"
              value={formData.genderSpecific}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <option value="all">All Genders</option>
              <option value="male">Male Only</option>
              <option value="female">Female Only</option>
            </select>
          </div>

          {/* Additional Settings */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-50 mb-4">
              Additional Settings
            </h3>
          </div>

          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="requiresApproval"
                name="requiresApproval"
                checked={formData.requiresApproval}
                onChange={handleChange}
                disabled={isLoading}
                className="w-4 h-4 text-primary-600 border-dark-300 rounded focus:ring-primary-500"
              />
              <label
                htmlFor="requiresApproval"
                className="text-sm font-medium text-dark-700 dark:text-dark-300"
              >
                Requires Manager Approval
              </label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="isPaid"
                name="isPaid"
                checked={formData.isPaid}
                onChange={handleChange}
                disabled={isLoading}
                className="w-4 h-4 text-primary-600 border-dark-300 rounded focus:ring-primary-500"
              />
              <label
                htmlFor="isPaid"
                className="text-sm font-medium text-dark-700 dark:text-dark-300"
              >
                Paid Leave
              </label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="carryOverAllowed"
                name="carryOverAllowed"
                checked={formData.carryOverAllowed}
                onChange={handleChange}
                disabled={isLoading}
                className="w-4 h-4 text-primary-600 border-dark-300 rounded focus:ring-primary-500"
              />
              <label
                htmlFor="carryOverAllowed"
                className="text-sm font-medium text-dark-700 dark:text-dark-300"
              >
                Allow Carry Over to Next Year
              </label>
            </div>

            {formData.carryOverAllowed && (
              <div>
                <label
                  htmlFor="maxCarryOverDays"
                  className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
                >
                  Maximum Carry Over Days
                </label>
                <input
                  type="number"
                  id="maxCarryOverDays"
                  name="maxCarryOverDays"
                  value={formData.maxCarryOverDays}
                  onChange={handleChange}
                  min="0"
                  disabled={isLoading}
                  className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                  placeholder="Enter maximum carry over days"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="probationPeriodDays"
                className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
              >
                Probation Period (days)
              </label>
              <input
                type="number"
                id="probationPeriodDays"
                name="probationPeriodDays"
                value={formData.probationPeriodDays}
                onChange={handleChange}
                min="0"
                disabled={isLoading}
                className="w-full px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                placeholder="Enter probation period in days"
              />
              <p className="text-xs text-dark-500 dark:text-dark-400 mt-1">
                Leave will be available after this many days of employment
              </p>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="isActive"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
                disabled={isLoading}
                className="w-4 h-4 text-primary-600 border-dark-300 rounded focus:ring-primary-500"
              />
              <label
                htmlFor="isActive"
                className="text-sm font-medium text-dark-700 dark:text-dark-300"
              >
                Active Leave Type
              </label>
            </div>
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
                {isEditing ? "Update Leave Type" : "Create Leave Type"}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
