/**
 * Feature: Assign Participant - Types
 */

export interface EmployeeListItem {
  id: string;
  name: string;
  email: string;
  position: string;
  department: string;
  isAssigned?: boolean;
}
