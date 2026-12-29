"use client";

import { useMemo, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { STUDENT_ATTENDANCE_HISTORY } from "@/data/mockData";

export default function StudentAttendancePage() {
  const [courseFilter, setCourseFilter] = useState("All Courses");
  const [monthFilter, setMonthFilter] = useState("December 2026");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const filteredHistory = useMemo(() => {
    const courseCode = courseFilter.split(" — ")[0];
    return STUDENT_ATTENDANCE_HISTORY.filter((row) => {
      const matchesCourse =
        courseFilter === "All Courses" || row.courseCode === courseCode;
      const matchesMonth = row.month === monthFilter;
      const matchesStatus =
        statusFilter === "All Status" || row.status === statusFilter;
      return matchesCourse && matchesMonth && matchesStatus;
    });
  }, [courseFilter, monthFilter, statusFilter]);

  return (
    <PortalShell role="student" breadcrumbCurrent="Attendance">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Attendance</h1>
          <p className="page-subtitle">
            Course-wise summary and session-by-session attendance history · Semester V
          </p>
        </div>
        <div className="page-actions">
          <span className="telemetry-pill">Safe Buffer: 4 Classes Above 75%</span>
        </div>
      </div>

      <section className="stats-grid four">
        <div className="stat-card kpi-green">
          <div className="stat-info">
            <span className="stat-label">Overall %</span>
            <span className="stat-value sm">88.5%</span>
          </div>
        </div>
        <div className="stat-card kpi-blue">
          <div className="stat-info">
            <span className="stat-label">Present</span>
            <span className="stat-value sm">193</span>
          </div>
        </div>
        <div className="stat-card kpi-rose">
          <div className="stat-info">
            <span className="stat-label">Absent</span>
            <span className="stat-value sm">21</span>
          </div>
        </div>
        <div className="stat-card kpi-purple">
          <div className="stat-info">
            <span className="stat-label">On Duty</span>
            <span className="stat-value sm">4</span>
          </div>
        </div>
      </section>

      {/* Detailed History Table */}
      <section className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Attendance History</h3>
            <p className="card-desc">Recent recorded periods across all registered courses</p>
          </div>
          <div className="filter-bar">
            <select
              className="select"
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
            >
              <option>All Courses</option>
              <option>ACSD08 — DAA</option>
              <option>ACSD09 — Operating Systems</option>
              <option>ACSD10 — Computer Networks</option>
              <option>ACSD11 — Software Engineering</option>
              <option>ACSD14 — BuildIT Algorithms Lab</option>
              <option>AECD19 — Embedded Systems</option>
            </select>
            <select
              className="select"
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
            >
              <option>December 2026</option>
              <option>November 2026</option>
              <option>October 2026</option>
            </select>
            <select
              className="select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option>All Status</option>
              <option>Present</option>
              <option>Absent</option>
              <option>On Duty</option>
            </select>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Period</th>
                <th>Course</th>
                <th>Faculty</th>
                <th>Topic Covered</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredHistory.length > 0 ? (
                filteredHistory.map((row) => {
                  const statusBadge =
                    row.status === "Present"
                      ? "badge-success"
                      : row.status === "Absent"
                      ? "badge-danger"
                      : "badge-info";
                  return (
                    <tr key={`${row.date}-${row.period}-${row.courseCode}`}>
                      <td className="mono">{row.date}</td>
                      <td>{row.period}</td>
                      <td>
                        <span className="code-pill">{row.courseCode}</span> {row.courseShort}
                      </td>
                      <td>{row.faculty}</td>
                      <td>{row.topic}</td>
                      <td>
                        <span className={`badge ${statusBadge}`}>{row.status}</span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="cell-sub" style={{ textAlign: "center", padding: 24 }}>
                    No attendance records match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </PortalShell>
  );
}
