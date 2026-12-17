/**
 * Widget: Dashboard Layout
 * 
 * Main dashboard layout with header and sidebar.
 */

"use client";

import { Header } from "@/widgets/header";
import { Sidebar } from "@/widgets/sidebar";
import { getSidebarNavigationByRole } from "@/features/navigation";
import type { User } from "@/shared/lib/auth/types";

interface DashboardLayoutProps {
  user: User;
  children: React.ReactNode;
  onLogout?: () => void;
  onRoleChange?: (newRole: string) => void;
}

export function DashboardLayout({ user, children, onLogout, onRoleChange }: DashboardLayoutProps) {
  const sidebarNavigation = getSidebarNavigationByRole(user.role);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header user={user} onLogout={onLogout} onRoleChange={onRoleChange} />

      <div className="flex">
        {/* Left Sidebar Menu */}
        <Sidebar
          navigation={sidebarNavigation}
          userRole={user.role}
          className="sticky top-16 h-[calc(100vh-4rem)] shrink-0"
        />

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-3 py-4 sm:px-4 lg:px-6">
          <div className="w-full max-w-[1600px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
