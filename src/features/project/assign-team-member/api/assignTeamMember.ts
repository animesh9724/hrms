/**
 * Feature: Assign Team Member - API
 */

import type { AddTeamMemberRequest, AddTeamMemberResponse, EmployeeListItem } from '../model/types';

/**
 * Fetch all employees in the organization
 */
export async function fetchEmployeesQuery(): Promise<EmployeeListItem[]> {
  // TODO: Replace with actual API call
  // For now, simulate API call with dummy data
  return new Promise((resolve) => {
    setTimeout(() => {
      const employees: EmployeeListItem[] = [
        {
          id: 'emp_1',
          name: 'John Smith',
          email: 'john.smith@company.com',
          position: 'Senior Developer',
          department: 'Engineering',
          avatar: undefined,
          status: 'ACTIVE',
          isAssigned: false,
        },
        {
          id: 'emp_2',
          name: 'Sarah Johnson',
          email: 'sarah.johnson@company.com',
          position: 'UI/UX Designer',
          department: 'Design',
          avatar: undefined,
          status: 'ACTIVE',
          isAssigned: false,
        },
        {
          id: 'emp_3',
          name: 'Mike Davis',
          email: 'mike.davis@company.com',
          position: 'Backend Developer',
          department: 'Engineering',
          avatar: undefined,
          status: 'ACTIVE',
          isAssigned: false,
        },
        {
          id: 'emp_4',
          name: 'Lisa Brown',
          email: 'lisa.brown@company.com',
          position: 'Frontend Developer',
          department: 'Engineering',
          avatar: undefined,
          status: 'ACTIVE',
          isAssigned: false,
        },
        {
          id: 'emp_5',
          name: 'Tom Wilson',
          email: 'tom.wilson@company.com',
          position: 'Product Manager',
          department: 'Product',
          avatar: undefined,
          status: 'ACTIVE',
          isAssigned: false,
        },
        {
          id: 'emp_6',
          name: 'Emily Chen',
          email: 'emily.chen@company.com',
          position: 'QA Engineer',
          department: 'Quality Assurance',
          avatar: undefined,
          status: 'ACTIVE',
          isAssigned: false,
        },
        {
          id: 'emp_7',
          name: 'David Park',
          email: 'david.park@company.com',
          position: 'DevOps Engineer',
          department: 'Engineering',
          avatar: undefined,
          status: 'ACTIVE',
          isAssigned: false,
        },
        {
          id: 'emp_8',
          name: 'Anna Martinez',
          email: 'anna.martinez@company.com',
          position: 'Data Analyst',
          department: 'Analytics',
          avatar: undefined,
          status: 'ACTIVE',
          isAssigned: false,
        },
      ];
      resolve(employees);
    }, 500);
  });
}

/**
 * Add a team member to a project
 */
export async function addTeamMemberMutation(
  _data: AddTeamMemberRequest
): Promise<AddTeamMemberResponse> {
  // TODO: Replace with actual API call
  // Example:
  // const response = await fetch(`/api/projects/${_data.projectId}/members`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ employeeId: _data.employeeId, role: _data.role }),
  // });
  // return response.json();
  
  return new Promise((resolve) => {
    setTimeout(() => {
      const response: AddTeamMemberResponse = {
        success: true,
        memberId: `member_${Date.now()}`,
        message: 'Team member added successfully',
      };
      resolve(response);
    }, 1000);
  });
}
