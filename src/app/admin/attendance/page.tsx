"use client";

import { useMemo, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import {
  ActivityIcon,
  CalendarIcon,
  CheckSquareIcon,
  ClockIcon,
} from "@/components/Icons";
import { ADMIN_ATTENDANCE_LOGS, ADMIN_SHEETS_BY_LOG_ID } from "@/data/mockData";

export default function AdminAttendancePage() {
  const [selectedDate, setSelectedDate] = useState("2026-12-29");
  const [deptFilter, setDeptFilter] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [selectedLogId, setSelectedLogId] = useState("LOG-1");
  const [locked, setLocked] = useState(false);

  const filteredLogs = useMemo(() => {
    return ADMIN_ATTENDANCE_LOGS.filter((log) => {
      const matchesDate = !selectedDate || log.isoDate === selectedDate;
      const matchesDept =
        deptFilter === "All Departments" || log.dept === deptFilter;
      const matchesStatus =
        statusFilter === "All Status" || log.status === statusFilter;
      return matchesDate && matchesDept && matchesStatus;
    });
  }, [selectedDate, deptFilter, statusFilter]);

  const activeLog = useMemo(() => {
    const selectedVisible = filteredLogs.find(
      (log) => log.id === selectedLogId && log.status === "Submitted"
    );
    if (selectedVisible) return selectedVisible;
    return filteredLogs.find((log) => log.status === "Submitted") || null;
  }, [filteredLogs, selectedLogId]);

  const activeSheet = activeLog ? ADMIN_SHEETS_BY_LOG_ID[activeLog.id] || null : null;

  return (
    <PortalShell role="admin" breadcrumbCurrent="Attendance">
      <div className="page-header">
        <div>
          <h1 className="page-title">Attendance</h1>
          <p className="page-subtitle">
            Monitor institution-wide attendance logs, submissions, and student shortage reports
          </p>
        </div>
        <div className="page-actions">
          <button className="btn btn-outline" type="button">
            Export Report
          </button>
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => setLocked((prev) => !prev)}
          >
            {locked ? "Unlock Today's Log" : "Lock Today's Log"}
          </button>
        </div>
      </div>

      {locked && (
        <div className="toast-banner">
          <span>Attendance log for {selectedDate} has been locked for edits.</span>
          <button
            className="btn btn-outline btn-sm"
            type="button"
            onClick={() => setLocked(false)}
          >
            Undo
          </button>
        </div>
      )}

      <section className="stats-grid four">
        <div className="stat-card kpi-blue">
          <div className="stat-info">
            <span className="stat-label">Classes Today</span>
            <span className="stat-value sm">42</span>
          </div>
          <div className="stat-icon">
            <CalendarIcon size={18} />
          </div>
        </div>
        <div className="stat-card kpi-green">
          <div className="stat-info">
            <span className="stat-label">Submitted</span>
            <span className="stat-value sm">39</span>
          </div>
          <div className="stat-icon">
            <CheckSquareIcon size={18} />
          </div>
        </div>
        <div className="stat-card kpi-purple">
          <div className="stat-info">
            <span className="stat-label">Pending Review</span>
            <span className="stat-value sm">3</span>
          </div>
          <div className="stat-icon">
            <ClockIcon size={18} />
          </div>
        </div>
        <div className="stat-card kpi-rose">
          <div className="stat-info">
            <span className="stat-label">Avg Present Today</span>
            <span className="stat-value sm">87.2%</span>
          </div>
          <div className="stat-icon">
            <ActivityIcon size={18} />
          </div>
        </div>
      </section>

      {/* Filters & Session Logs */}
      <section className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Daily Attendance Log</h3>
            <p className="card-desc">Period-wise marking status across departments</p>
          </div>
          <div className="filter-bar">
            <input
              className="input"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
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
              <option>MECH</option>
            </select>
            <select
              className="select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option>All Status</option>
              <option>Submitted</option>
              <option>Pending</option>
            </select>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date &amp; Period</th>
                <th>Course</th>
                <th>Group</th>
                <th>Faculty</th>
                <th>Present / Total</th>
                <th>Percentage</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => (
                  <tr key={log.id}>
                    <td>
                      <div className="cell-stack">
                        <strong className="mono">{log.date}</strong>
                        <span className="cell-sub">{log.period}</span>
                      </div>
                    </td>
                    <td>
                      <span className="code-pill">{log.courseCode}</span> {log.courseShort}
                    </td>
                    <td>{log.group}</td>
                    <td>{log.faculty}</td>
                    <td className="mono">
                      {log.presentCount !== null ? log.presentCount : "—"} / {log.totalCount}
                    </td>
                    <td>
                      {log.percentage !== null ? (
                        <span
                          className={`badge ${
                            log.percentage >= 75 ? "badge-success" : "badge-danger"
                          }`}
                        >
                          {log.percentage.toFixed(1)}%
                        </span>
                      ) : (
                        <span className="badge badge-neutral">—</span>
                      )}
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          log.status === "Submitted" ? "badge-success" : "badge-warning"
                        }`}
                      >
                        {log.status}
                      </span>
                    </td>
                    <td>
                      {log.status === "Submitted" ? (
                        <button
                          className={`btn btn-sm ${
                            activeLog?.id === log.id ? "btn-primary" : "btn-outline"
                          }`}
                          type="button"
                          onClick={() => setSelectedLogId(log.id)}
                        >
                          {activeLog?.id === log.id ? "Viewing" : "View Sheet"}
                        </button>
                      ) : (
                        <button className="btn btn-soft btn-sm" type="button">
                          Remind
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="cell-sub" style={{ textAlign: "center", padding: 24 }}>
                    No attendance logs found for {selectedDate || "the selected filters"}.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Sheet Preview */}
      <section className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">
              {activeLog
                ? `Sheet Preview — ${activeLog.courseCode} · ${activeLog.group}`
                : "Sheet Preview"}
            </h3>
            <p className="card-desc">
              {activeLog && activeSheet
                ? `${activeLog.date} · ${activeLog.period} · Topic: ${activeSheet.topic}`
                : "Select a submitted session log above to preview student attendance"}
            </p>
          </div>
          {activeSheet && (
            <span className="telemetry-pill">
              {activeSheet.present} Present · {activeSheet.absent} Absent · {activeSheet.od} OD
            </span>
          )}
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Student Name</th>
                <th>Cumulative %</th>
                <th>Session Status</th>
              </tr>
            </thead>
            <tbody>
              {activeSheet ? (
                activeSheet.students.map((student) => (
                  <tr key={student.rollNo}>
                    <td>
                      <span className="code-pill">{student.rollNo}</span>
                    </td>
                    <td>{student.name}</td>
                    <td className="mono">{student.cumulativePct.toFixed(1)}%</td>
                    <td>
                      <span
                        className={`badge ${
                          student.status === "present"
                            ? "badge-success"
                            : student.status === "absent"
                            ? "badge-danger"
                            : "badge-info"
                        }`}
                      >
                        {student.status === "present"
                          ? "Present"
                          : student.status === "absent"
                          ? "Absent"
                          : "On Duty"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="cell-sub" style={{ textAlign: "center", padding: 24 }}>
                    No submitted attendance sheet available for the selected filters.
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
