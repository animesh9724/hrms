import { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  meta?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export default function PageHeader({
  title,
  subtitle,
  meta,
  actions,
  className = "",
}: PageHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between ${className}`}
    >
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>

      {(meta || actions) && (
        <div className="flex flex-col gap-4 lg:items-end lg:text-right">
          {meta}
          {actions}
        </div>
      )}
    </div>
  );
}


