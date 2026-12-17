"use client";

import { useTheme } from "@/hooks/useTheme";
import { Moon, Sun, Monitor } from "lucide-react";

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  const themes = [
    { value: "light" as const, icon: Sun, label: "Light" },
    { value: "dark" as const, icon: Moon, label: "Dark" },
    { value: "system" as const, icon: Monitor, label: "System" },
  ];

  return (
    <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
      {themes.map(({ value, icon: Icon, label }) => (
        <button
          key={value}
          onClick={() => setTheme(value)}
          className={`
            px-2 py-1 rounded-md transition-all duration-200 
            focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 
            dark:focus:ring-offset-gray-900
            ${
              theme === value
                ? "bg-white dark:bg-gray-700 shadow-sm"
                : "hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-400"
            }
          `}
          aria-label={`Switch to ${label} theme`}
        >
          <Icon
            size={16}
            className={
              theme === value
                ? "text-primary-600 dark:text-primary-400"
                : "text-gray-600 dark:text-gray-400"
            }
          />
        </button>
      ))}
    </div>
  );
};
