"use client";

import { useState, useEffect } from "react";
import { DashboardLayout as Layout } from "@/widgets/layout";
import { ReactQueryProvider } from "@/shared/providers/ReactQueryProvider";
import { getPreferredRole, getHighestRole } from "@/features/role-switcher";
import type { User } from "@/shared/lib/auth/types";

// Mock user data with multiple roles - In production, fetch from session/auth context
const initialUser: User = {
  id: "1",
  email: "admin@hrms.com",
  name: "John Admin",
  role: "Admin", // Current active role
  roles: ["Admin", "HR", "Supervisor", "Employee"], // All roles user has
  avatar: "/avatars/admin.jpg",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User>(initialUser);

  // On mount, check for preferred role
  useEffect(() => {
    if (user.roles && user.roles.length > 1) {
      const preferredRole = getPreferredRole(user.id);
      
      if (preferredRole && user.roles.includes(preferredRole)) {
        // User has a saved preference
        setUser((prev) => ({ ...prev, role: preferredRole }));
      } else {
        // No preference, use highest role
        const highestRole = getHighestRole(user.roles);
        setUser((prev) => ({ ...prev, role: highestRole }));
      }
    }
  }, [user.id, user.roles]);

  const handleLogout = async () => {
    // Implement logout logic
    console.log("Logging out...");
  };

  const handleRoleChange = (newRole: string) => {
    // Update user's current role
    setUser((prev) => ({ ...prev, role: newRole }));
    console.log("Role changed to:", newRole);
  };

  return (
    <ReactQueryProvider>
      <Layout user={user} onLogout={handleLogout} onRoleChange={handleRoleChange}>
        {children}
      </Layout>
    </ReactQueryProvider>
  );
}
