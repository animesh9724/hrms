"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navConfig } from "@/constants/navConfig";
import type { NavItem } from "@/types/navigation";
import type { UserRole } from "@/types/roles";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ChevronDown, Menu, X, Bell, Search, User } from "lucide-react";

interface NavbarProps {
  role: UserRole;
}

export default function Navbar({ role }: NavbarProps) {
  const pathname = usePathname();
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const items = (navConfig[role] || []) as NavItem[];

  const hasSubMenu = (item: NavItem) => item.subMenu && item.subMenu.length > 0;

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 backdrop-blur-lg bg-opacity-95 dark:bg-opacity-95 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side: Logo and Mobile menu button */}
          <div className="flex items-center">
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 ml-2 lg:ml-0">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-700 rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-sm">HR</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
                  HRMS
                </span>
                <span className="text-xs text-primary-600 dark:text-primary-400 font-medium -mt-1">
                  Portal
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
            <ul className="flex space-x-1">
              {items.map((item) => {
                const isExactMatch =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                const isActive =
                  isExactMatch ||
                  (hasSubMenu(item) &&
                    item
                      .subMenu!.map((subItem) => subItem.href)
                      .some(
                        (href) =>
                          pathname === href || pathname.startsWith(`${href}/`)
                      ));

                return (
                  <li
                    key={item.name}
                    className="relative group"
                    onMouseEnter={() => setActiveSubMenu(item.name)}
                    onMouseLeave={() => setActiveSubMenu(null)}
                  >
                    <div className="flex flex-col items-center">
                      <Link
                        href={item.href}
                        className={`flex items-center space-x-1 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg ${
                          isActive
                            ? "text-primary-700 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 shadow-sm"
                            : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800"
                        }`}
                      >
                        <span>{item.name}</span>
                        {hasSubMenu(item) && (
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${
                              activeSubMenu === item.name ? "rotate-180" : ""
                            }`}
                          />
                        )}
                      </Link>

                      {/* Sub-menu dropdown */}
                      {hasSubMenu(item) && (
                        <div
                          className={`absolute top-full left-0 mt-1 min-w-56 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 transition-all duration-200 z-50 ${
                            activeSubMenu === item.name
                              ? "opacity-100 visible translate-y-0"
                              : "opacity-0 invisible -translate-y-2"
                          }`}
                        >
                          <div className="py-2">
                            {item.subMenu!.map((subItem) => {
                              const isSubActive = pathname === subItem.href;
                              return (
                                <Link
                                  key={subItem.name}
                                  href={subItem.href}
                                  className={`flex items-center space-x-3 px-4 py-3 text-sm transition-colors ${
                                    isSubActive
                                      ? "text-primary-700 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 font-medium"
                                      : "text-gray-700 dark:text-gray-300 hover:text-primary-700 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                                  }`}
                                >
                                  <span>{subItem.name}</span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right side: Actions and Profile */}
          <div className="flex items-center space-x-3">
            {/* Search */}
            <button className="hidden sm:flex items-center justify-center w-10 h-10 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <Search size={18} />
            </button>

            {/* Notifications */}
            <button className="relative flex items-center justify-center w-10 h-10 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
            </button>

            {/* Theme Toggle */}
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>

            {/* Profile dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-3 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <div className="flex flex-col items-end">
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    John Doe
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                    {role.replace(/([A-Z])/g, " $1").trim()}
                  </span>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center shadow-sm">
                  <User size={18} className="text-white" />
                </div>
                <ChevronDown
                  size={16}
                  className="text-gray-500 dark:text-gray-400"
                />
              </button>

              {/* Profile dropdown menu */}
              <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="p-2">
                  <div className="px-3 py-2 border-b border-gray-200 dark:border-gray-700">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      John Doe
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      john.doe@company.com
                    </p>
                  </div>
                  <div className="py-1">
                    <Link
                      href="/profile"
                      className="flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-primary-700 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition-colors"
                    >
                      <User size={16} />
                      <span>Profile Settings</span>
                    </Link>
                    <button className="flex items-center space-x-3 w-full px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-primary-700 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition-colors">
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden transition-all duration-200 overflow-hidden ${
            mobileMenuOpen ? "max-h-96 opacity-100 py-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4 pb-2">
            <ul className="space-y-1">
              {items.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`flex items-center space-x-3 px-4 py-3 text-base font-medium rounded-lg transition-colors ${
                        isActive
                          ? "text-primary-700 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20"
                          : "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span>{item.name}</span>
                    </Link>

                    {/* Mobile sub-menu */}
                    {hasSubMenu(item) && (
                      <div className="ml-8 mt-1 space-y-1">
                        {item.subMenu!.map((subItem) => {
                          const isSubActive = pathname === subItem.href;
                          return (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              className={`flex items-center space-x-3 px-4 py-2 text-sm rounded-lg transition-colors ${
                                isSubActive
                                  ? "text-primary-700 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20"
                                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800"
                              }`}
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              <span>{subItem.name}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </li>
                );
              })}

              {/* Mobile theme toggle */}
              <li className="px-4 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Theme
                  </span>
                  <ThemeToggle />
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
