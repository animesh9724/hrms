"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function DashboardRootPage() {
  const router = useRouter();

  useEffect(() => {
    // TODO: Get user role from session/auth
    const userRole = "employee"; // Placeholder
    
    // Redirect based on role
    const roleRoutes = {
      employee: "/dashboard/employee",
      supervisor: "/dashboard/supervisor",
      admin: "/dashboard/admin",
      hr: "/dashboard/hr",
    };

    router.push(roleRoutes[userRole as keyof typeof roleRoutes] || "/dashboard/employee");
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p>Redirecting to your dashboard...</p>
    </div>
  );
}
