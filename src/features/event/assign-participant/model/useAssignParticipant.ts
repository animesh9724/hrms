/**
 * Feature: Assign Participant - Hook
 */

'use client';

import { useState, useEffect } from 'react';
import type { EmployeeListItem } from './types';

interface UseAssignParticipantProps {
  eventId: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

// Mock employees data
const MOCK_EMPLOYEES: EmployeeListItem[] = [
  {
    id: 'EMP-001',
    name: 'John Doe',
    email: 'john.doe@company.com',
    position: 'Senior Developer',
    department: 'IT Department',
  },
  {
    id: 'EMP-002',
    name: 'Jane Smith',
    email: 'jane.smith@company.com',
    position: 'Project Manager',
    department: 'IT Department',
  },
  {
    id: 'EMP-003',
    name: 'Robert Johnson',
    email: 'robert.johnson@company.com',
    position: 'DevOps Engineer',
    department: 'IT Department',
  },
  {
    id: 'EMP-004',
    name: 'Emily Davis',
    email: 'emily.davis@company.com',
    position: 'UI/UX Designer',
    department: 'Design Department',
  },
  {
    id: 'EMP-005',
    name: 'Sarah Connor',
    email: 'sarah.connor@company.com',
    position: 'Frontend Developer',
    department: 'IT Department',
  },
  {
    id: 'EMP-006',
    name: 'Michael Brown',
    email: 'michael.brown@company.com',
    position: 'QA Engineer',
    department: 'IT Department',
  },
  {
    id: 'EMP-007',
    name: 'Lisa Anderson',
    email: 'lisa.anderson@company.com',
    position: 'Business Analyst',
    department: 'IT Department',
  },
  {
    id: 'EMP-008',
    name: 'David Wilson',
    email: 'david.wilson@company.com',
    position: 'Security Specialist',
    department: 'IT Department',
  },
  {
    id: 'EMP-009',
    name: 'Jennifer Taylor',
    email: 'jennifer.taylor@company.com',
    position: 'Data Scientist',
    department: 'IT Department',
  },
  {
    id: 'EMP-010',
    name: 'Thomas Moore',
    email: 'thomas.moore@company.com',
    position: 'Cloud Architect',
    department: 'IT Department',
  },
  {
    id: 'EMP-011',
    name: 'Maria Garcia',
    email: 'maria.garcia@company.com',
    position: 'HR Manager',
    department: 'HR Department',
  },
  {
    id: 'EMP-012',
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    position: 'Backend Developer',
    department: 'IT Department',
  },
];

export function useAssignParticipant({
  eventId,
  onSuccess,
  onError,
}: UseAssignParticipantProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [employees, setEmployees] = useState<EmployeeListItem[]>([]);
  const [isLoadingEmployees, setIsLoadingEmployees] = useState(true);

  // Simulate loading employees
  useEffect(() => {
    const loadEmployees = async () => {
      setIsLoadingEmployees(true);
      try {
        // In production: const response = await fetchEmployees();
        await new Promise((resolve) => setTimeout(resolve, 500));
        setEmployees(MOCK_EMPLOYEES);
      } catch (error) {
        console.error('Failed to load employees:', error);
      } finally {
        setIsLoadingEmployees(false);
      }
    };

    loadEmployees();
  }, []);

  const addParticipant = async (employeeId: string) => {
    setIsLoading(true);
    try {
      // In production: await assignParticipantAPI(eventId, employeeId);
      console.log('Adding participant to event:', { eventId, employeeId });
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      onSuccess?.();
    } catch (error) {
      const err = error instanceof Error ? error : new Error('Failed to add participant');
      onError?.(err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    addParticipant,
    isLoading,
    employees,
    isLoadingEmployees,
  };
}
