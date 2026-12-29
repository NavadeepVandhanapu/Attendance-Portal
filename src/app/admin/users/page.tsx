"use client";

import { useMemo, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import {
  GraduationCapIcon,
  ShieldIcon,
  StudentIcon,
  UsersIcon,
} from "@/components/Icons";
import { PORTAL_USERS } from "@/data/mockData";
import type { PortalUser } from "@/types/portal";

type UserTab = "All" | PortalUser["role"];

const TABS: { key: UserTab; label: string }[] = [
  { key: "All", label: "All Users (7361)" },
  { key: "Admin", label: "Admins (15)" },
  { key: "Faculty", label: "Faculty (248)" },
  { key: "Student", label: "Students (7098)" },
];

export default function UsersPage() {
  const [activeTab, setActiveTab] = useState<UserTab>("All");
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return PORTAL_USERS.filter((user) => {
      const matchesTab = activeTab === "All" || user.role === activeTab;
      const matchesSearch =
        !query ||
        user.name.toLowerCase().includes(query) ||
        user.id.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query);
      const matchesDept =
        deptFilter === "All Departments" || user.department === deptFilter;
      const matchesStatus =
        statusFilter === "All Status" || user.status === statusFilter;
      return matchesTab && matchesSearch && matchesDept && matchesStatus;
    });
  }, [activeTab, search, deptFilter, statusFilter]);

  return (
    <PortalShell role="admin" breadcrumbCurrent="Users">
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">
            Manage administrators, faculty members, and student accounts across BuildIT
          </p>
        </div>
        <div className="page-actions">
          <button className="btn btn-outline" type="button">
            Import CSV
          </button>
          <button className="btn btn-primary" type="button">
            + Add User
          </button>
        </div>
      </div>

      <section className="stats-grid four">
        <div className="stat-card kpi-blue">
          <div className="stat-info">
            <span className="stat-label">Total Users</span>
            <span className="stat-value sm">7361</span>
          </div>
          <div className="stat-icon">
            <UsersIcon size={18} />
          </div>
        </div>
        <div className="stat-card kpi-purple">
          <div className="stat-info">
            <span className="stat-label">Faculty</span>
            <span className="stat-value sm">248</span>
          </div>
          <div className="stat-icon">
            <GraduationCapIcon size={18} />
          </div>
        </div>
        <div className="stat-card kpi-green">
          <div className="stat-info">
            <span className="stat-label">Students</span>
            <span className="stat-value sm">7098</span>
          </div>
          <div className="stat-icon">
            <StudentIcon size={18} />
          </div>
        </div>
        <div className="stat-card kpi-rose">
          <div className="stat-info">
            <span className="stat-label">Admins</span>
            <span className="stat-value sm">15</span>
          </div>
          <div className="stat-icon">
            <ShieldIcon size={18} />
          </div>
        </div>
      </section>

      <section className="card">
        <div className="card-header" style={{ paddingBottom: 0, borderBottom: "none" }}>
          <div className="tabs">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`tab-item${activeTab === tab.key ? " active" : ""}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="card-header">
          <div className="filter-bar" style={{ width: "100%" }}>
            <input
              className="input search-input"
              type="text"
              placeholder="Search name, roll no, or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="select"
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
            >
              <option>All Departments</option>
              <option>CSE</option>
              <option>IT</option>
              <option>CSM</option>
              <option>ECE</option>
            </select>
            <select
              className="select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option>All Status</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Roll No / Emp ID</th>
                <th>Role</th>
                <th>Department</th>
                <th>Group</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => {
                const roleBadge =
                  user.role === "Admin"
                    ? "badge-danger"
                    : user.role === "Faculty"
                    ? "badge-primary"
                    : "badge-info";
                return (
                  <tr key={user.id}>
                    <td>
                      <div className="user-cell">
                        <span
                          className="avatar sm"
                          style={
                            user.avatarColor ? { background: user.avatarColor } : undefined
                          }
                        >
                          {user.initials}
                        </span>
                        <div className="cell-stack">
                          <strong>{user.name}</strong>
                          <span className="cell-sub">{user.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="code-pill">{user.id}</span>
                    </td>
                    <td>
                      <span className={`badge ${roleBadge}`}>{user.role}</span>
                    </td>
                    <td>{user.department}</td>
                    <td>{user.group}</td>
                    <td>
                      <span
                        className={`badge ${
                          user.status === "Active" ? "badge-success" : "badge-warning"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-outline btn-sm" type="button">
                        {user.role === "Student" ? "View" : "Edit"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </PortalShell>
  );
}
