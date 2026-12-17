// components/forms/DepartmentForm.tsx
"use client";

import { useState, useEffect } from "react";

export interface Designation {
  id: string;
  name: string;
  departmentId: string;
}

export interface DepartmentFormData {
  name: string;
  companyId: string;
  designations: Designation[];
}

interface DepartmentFormProps {
  initialData?: DepartmentFormData;
  onSubmit: (data: DepartmentFormData) => void;
  onCancel: () => void;
  isEditing?: boolean;
  isLoading?: boolean;
}

export default function DepartmentForm({
  initialData,
  onSubmit,
  onCancel,
  isEditing = false,
  isLoading = false,
}: DepartmentFormProps) {
  const [formData, setFormData] = useState<DepartmentFormData>({
    name: "",
    companyId: "",
    designations: [],
  });

  const [newDesignation, setNewDesignation] = useState("");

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddDesignation = () => {
    if (newDesignation.trim() === "") return;

    const designation: Designation = {
      id: `temp-${Date.now()}`,
      name: newDesignation.trim(),
      departmentId: formData.id || "",
    };

    setFormData((prev) => ({
      ...prev,
      designations: [...prev.designations, designation],
    }));
    setNewDesignation("");
  };

  const handleRemoveDesignation = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      designations: prev.designations.filter(
        (designation) => designation.id !== id
      ),
    }));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddDesignation();
    }
  };

  return (
    <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6">
          {/* Department Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2"
            >
              Department Name <span className="text-red-500">*</span>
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
              placeholder="Enter department name"
            />
          </div>

          {/* Company ID */}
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
              placeholder="Enter company ID (e.g., C-101)"
            />
          </div>

          {/* Designations Section */}
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
              Designations <span className="text-red-500">*</span>
              <span className="text-xs text-dark-500 dark:text-dark-400 ml-2">
                (Add at least one designation)
              </span>
            </label>

            {/* Add Designation Input */}
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={newDesignation}
                onChange={(e) => setNewDesignation(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                className="flex-1 px-4 py-2 border border-dark-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                placeholder="Enter designation name"
              />
              <button
                type="button"
                onClick={handleAddDesignation}
                disabled={newDesignation.trim() === "" || isLoading}
                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white rounded-lg font-medium transition-colors duration-200 flex items-center gap-2 disabled:cursor-not-allowed"
              >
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
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Add
              </button>
            </div>

            {/* Designations List */}
            {formData.designations.length > 0 ? (
              <div className="space-y-2">
                <p className="text-sm text-dark-600 dark:text-dark-400">
                  {isEditing ? "Current" : "Added"} designations (
                  {formData.designations.length}):
                </p>
                <div className="flex flex-wrap gap-2">
                  {formData.designations.map((designation) => (
                    <div
                      key={designation.id}
                      className="flex items-center gap-2 px-3 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-lg"
                    >
                      <span className="text-sm font-medium">
                        {designation.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveDesignation(designation.id)}
                        disabled={isLoading}
                        className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-4 border-2 border-dashed border-dark-300 dark:border-dark-600 rounded-lg">
                <p className="text-sm text-dark-500 dark:text-dark-400">
                  No designations added yet. Add designations that belong to
                  this department.
                </p>
              </div>
            )}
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
            disabled={formData.designations.length === 0 || isLoading}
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
                {isEditing ? "Update Department" : "Create Department"}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
