/**
 * Widget: Header Example
 * 
 * Example implementation showing header with different user roles.
 * This is for documentation and testing purposes.
 */

"use client";

import { useState } from "react";
import { Header } from "@/widgets/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import type { User } from "@/shared/lib/auth/types";

const mockUsers: Record<string, User> = {
  admin: {
    id: "1",
    email: "admin@hrms.com",
    name: "John Admin",
    role: "Admin",
    avatar: "/avatars/admin.jpg",
  },
  hr: {
    id: "2",
    email: "hr@hrms.com",
    name: "Sarah HR",
    role: "HR",
    avatar: "/avatars/hr.jpg",
  },
  supervisor: {
    id: "3",
    email: "supervisor@hrms.com",
    name: "Mike Supervisor",
    role: "Supervisor",
    avatar: "/avatars/supervisor.jpg",
  },
  employee: {
    id: "4",
    email: "employee@hrms.com",
    name: "Jane Employee",
    role: "Employee",
    avatar: "/avatars/employee.jpg",
  },
};

export function HeaderExample() {
  const [selectedRole, setSelectedRole] = useState<keyof typeof mockUsers>("admin");

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  const currentUser = mockUsers[selectedRole];

  if (!currentUser) {
    return null;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Header Component Example</CardTitle>
          <CardDescription>
            View the header with different user roles. The navigation menu adapts based on the role.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Select User Role:</label>
            <div className="flex gap-2 flex-wrap">
              {Object.keys(mockUsers).map((role) => (
                <Button
                  key={role}
                  variant={selectedRole === role ? "default" : "outline"}
                  onClick={() => setSelectedRole(role as keyof typeof mockUsers)}
                >
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </Button>
              ))}
            </div>
          </div>

          <div className="border rounded-lg p-4 bg-muted/50">
            <p className="text-sm font-medium mb-2">Current User:</p>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="font-semibold text-primary">
                  {currentUser.name.split(" ").map(n => n[0]).join("")}
                </span>
              </div>
              <div>
                <p className="font-medium">{currentUser.name}</p>
                <p className="text-sm text-muted-foreground">{currentUser.email}</p>
              </div>
              <Badge variant="outline" className="ml-auto">
                {currentUser.role}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Preview */}
      <div className="border rounded-lg overflow-hidden">
        <div className="bg-muted/30 p-2 border-b">
          <p className="text-xs font-medium text-muted-foreground">Header Preview:</p>
        </div>
        <div className="relative">
          <Header user={currentUser} onLogout={handleLogout} />
        </div>
      </div>

      {/* Feature List */}
      <Card>
        <CardHeader>
          <CardTitle>Header Features</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <Badge variant="outline" className="mt-0.5">✓</Badge>
              <span><strong>Role-based Navigation:</strong> Menu items adapt based on user role (Admin, HR, Supervisor, Employee)</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge variant="outline" className="mt-0.5">✓</Badge>
              <span><strong>Mobile Responsive:</strong> Hamburger menu on mobile devices with slide-out drawer</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge variant="outline" className="mt-0.5">✓</Badge>
              <span><strong>Search:</strong> Global search bar (desktop) and toggle search on mobile</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge variant="outline" className="mt-0.5">✓</Badge>
              <span><strong>Notifications:</strong> Real-time notifications with unread count badge</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge variant="outline" className="mt-0.5">✓</Badge>
              <span><strong>Quick Actions:</strong> Context-aware quick action menu for common tasks</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge variant="outline" className="mt-0.5">✓</Badge>
              <span><strong>User Menu:</strong> Profile dropdown with account settings and logout</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge variant="outline" className="mt-0.5">✓</Badge>
              <span><strong>Sticky Header:</strong> Remains visible while scrolling</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge variant="outline" className="mt-0.5">✓</Badge>
              <span><strong>Backdrop Blur:</strong> Modern frosted glass effect</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
