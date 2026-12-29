"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { PortalRole, ThemeMode } from "@/types/portal";
import {
  AttendanceIcon,
  BrandLogo,
  ChevronsUpDownIcon,
  CourseMappingIcon,
  CourseRegIcon,
  DashboardIcon,
  GroupsIcon,
  MoonIcon,
  SidebarToggleIcon,
  SunIcon,
  UsersIcon,
} from "./Icons";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const NAV_BY_ROLE: Record<PortalRole, NavItem[]> = {
  admin: [
    { label: "Dashboard", href: "/admin/dashboard", icon: <DashboardIcon /> },
    { label: "Course registration", href: "/admin/course-registration", icon: <CourseRegIcon /> },
    { label: "Course Mapping", href: "/admin/course-mapping", icon: <CourseMappingIcon /> },
    { label: "Users", href: "/admin/users", icon: <UsersIcon /> },
    { label: "Groups", href: "/admin/groups", icon: <GroupsIcon /> },
    { label: "Attendance", href: "/admin/attendance", icon: <AttendanceIcon /> },
  ],
  faculty: [
    { label: "Dashboard", href: "/faculty/dashboard", icon: <DashboardIcon /> },
    { label: "Attendance", href: "/faculty/attendance", icon: <AttendanceIcon /> },
  ],
  student: [
    { label: "Dashboard", href: "/student/dashboard", icon: <DashboardIcon /> },
    { label: "Attendance", href: "/student/attendance", icon: <AttendanceIcon /> },
  ],
};

const PORTAL_META: Record<
  PortalRole,
  {
    sub: string;
    roleLabel: string;
    homeHref: string;
    userInitial: string;
    userName: string;
    userEmail: string;
  }
> = {
  admin: {
    sub: "Admin Portal",
    roleLabel: "Admin",
    homeHref: "/admin/dashboard",
    userInitial: "D",
    userName: "Dev",
    userEmail: "dev@iare.ac.in",
  },
  faculty: {
    sub: "Faculty Portal",
    roleLabel: "Faculty",
    homeHref: "/faculty/dashboard",
    userInitial: "K",
    userName: "Prof. K. Srinivas",
    userEmail: "k.srinivas@iare.ac.in",
  },
  student: {
    sub: "Student Portal",
    roleLabel: "Student",
    homeHref: "/student/dashboard",
    userInitial: "A",
    userName: "Aarav Kulkarni",
    userEmail: "23951a0512@iare.ac.in",
  },
};

const THEME_STORAGE_KEY = "buildit_portal_theme";

interface PortalShellProps {
  role: PortalRole;
  breadcrumbCurrent?: string;
  children: React.ReactNode;
}

export function PortalShell({ role, breadcrumbCurrent, children }: PortalShellProps) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const meta = PORTAL_META[role];
  const navItems = NAV_BY_ROLE[role];

  useEffect(() => {
    try {
      const saved = (localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null) || "dark";
      const valid: ThemeMode = saved === "light" ? "light" : "dark";
      setTheme(valid);
      document.documentElement.setAttribute("data-theme", valid);
    } catch {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  return (
    <div className={`app-shell${sidebarOpen ? " sidebar-open" : ""}`}>
      <div
        className="sidebar-backdrop"
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside className="sidebar">
        <div className="sidebar-brand">
          <Link href={meta.homeHref} className="brand-lockup">
            <BrandLogo />
            <span className="brand-text">
              <span className="brand-name">BuildIT</span>
              <span className="brand-sub">{meta.sub}</span>
            </span>
          </Link>
        </div>

        <nav className="sidebar-nav" aria-label={`${meta.roleLabel} Navigation`}>
          <div className="nav-section-label">Platform</div>
          <ul className="nav-list">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link className={`nav-link${isActive ? " active" : ""}`} href={item.href}>
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user-card">
            <div className="sidebar-user">
              <div className="avatar">{meta.userInitial}</div>
              <div className="user-meta">
                <div className="user-name">{meta.userName}</div>
                <div className="user-role">{meta.userEmail}</div>
              </div>
            </div>
            <ChevronsUpDownIcon style={{ color: "var(--text-muted)", flexShrink: 0 }} />
          </div>
        </div>
      </aside>

      <div className="main-wrapper">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="sidebar-icon-btn"
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Toggle sidebar"
            >
              <SidebarToggleIcon />
            </button>
            <div className="breadcrumb">
              {breadcrumbCurrent ? (
                <>
                  <span className="muted">{meta.roleLabel}</span>
                  <span className="sep">/</span>
                  <span>{breadcrumbCurrent}</span>
                </>
              ) : (
                <span>{meta.roleLabel}</span>
              )}
            </div>
          </div>

          <div className="topbar-right">
            <nav className="role-switcher" aria-label="Portal Switcher">
              <Link
                className={`role-switch-link${role === "admin" ? " active" : ""}`}
                href="/admin/dashboard"
              >
                Admin
              </Link>
              <Link
                className={`role-switch-link${role === "faculty" ? " active" : ""}`}
                href="/faculty/dashboard"
              >
                Faculty
              </Link>
              <Link
                className={`role-switch-link${role === "student" ? " active" : ""}`}
                href="/student/dashboard"
              >
                Student
              </Link>
            </nav>

            <button className="theme-toggle-btn" type="button" onClick={toggleTheme}>
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
              <span className="theme-label">
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
              </span>
            </button>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
