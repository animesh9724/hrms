import { ReactNode } from "react";
import Navbar from "@/components/shared/Navbar";
import type { PortalRole } from "@/types/roles";

const roleBackground: Record<PortalRole, string> = {
  employee: "bg-dark-50 dark:bg-dark-900",
  supervisor: "bg-dark-50 dark:bg-dark-900",
  admin: "bg-dark-50 dark:bg-dark-900",
  superAdmin: "bg-dark-50 dark:bg-dark-900",
};

interface PortalLayoutProps {
  role: PortalRole;
  children: ReactNode;
}

export default function PortalLayout({ role, children }: PortalLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-dark-900 transition-colors duration-200">
      <Navbar role={role} />
      <main
        className={`flex-1 px-6 py-8 transition-colors duration-200 ${roleBackground[role]}`}
      >
        <div className="mx-auto w-full max-w-7xl space-y-6">{children}</div>
      </main>
    </div>
  );
}

