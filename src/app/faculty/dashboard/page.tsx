import Link from "next/link";
import { PortalShell } from "@/components/PortalShell";
import {
  BookIcon,
  CalendarIcon,
  ClockIcon,
  UsersIcon,
} from "@/components/Icons";
import {
  FACULTY_FLAGGED_STUDENTS,
  FACULTY_SCHEDULE,
  FACULTY_SECTIONS,
} from "@/data/mockData";

export default function FacultyDashboardPage() {
  return (
    <PortalShell role="faculty">
      <div className="page-header">
        <div>
          <h1 className="page-title">Faculty Dashboard</h1>
          <p className="page-subtitle">
            Prof. K. Srinivas Rao · Department of Computer Science &amp; Engineering
          </p>
        </div>
        <div className="page-actions">
          <Link className="btn btn-primary" href="/faculty/attendance">
            Mark Attendance
          </Link>
        </div>
      </div>

      <section className="stats-grid">
        <div className="stat-card kpi-blue">
          <div className="stat-info">
            <span className="stat-label">Assigned Courses</span>
            <span className="stat-value">4</span>
          </div>
          <div className="stat-icon">
            <BookIcon size={20} />
          </div>
        </div>
        <div className="stat-card kpi-green">
          <div className="stat-info">
            <span className="stat-label">Mapped Groups</span>
            <span className="stat-value">5</span>
          </div>
          <div className="stat-icon">
            <UsersIcon size={20} />
          </div>
        </div>
        <div className="stat-card kpi-purple">
          <div className="stat-info">
            <span className="stat-label">Classes This Week</span>
            <span className="stat-value">16</span>
          </div>
          <div className="stat-icon">
            <CalendarIcon size={20} />
          </div>
        </div>
        <div className="stat-card kpi-rose">
          <div className="stat-info">
            <span className="stat-label">Pending Attendance</span>
            <span className="stat-value">1</span>
          </div>
          <div className="stat-icon">
            <ClockIcon size={20} />
          </div>
        </div>
      </section>

      <section className="grid-asym">
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Today&apos;s Teaching Schedule</h3>
              <p className="card-desc">Tuesday · December 29, 2026</p>
            </div>
            <span className="telemetry-pill">4 Sessions</span>
          </div>
          <div className="card-body">
            <div className="schedule-list">
              {FACULTY_SCHEDULE.map((item) => (
                <div className="schedule-item" key={`${item.time}-${item.title}`}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span className="schedule-time mono">{item.time}</span>
                    <div className="cell-stack">
                      <strong>{item.title}</strong>
                      <span className="cell-sub">{item.location}</span>
                    </div>
                  </div>
                  {item.status === "Mark Now" ? (
                    <Link className="btn btn-primary btn-sm" href="/faculty/attendance">
                      Mark Now
                    </Link>
                  ) : (
                    <span
                      className={`badge ${
                        item.status === "Completed" ? "badge-success" : "badge-neutral"
                      }`}
                    >
                      {item.status}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">My Mapped Sections</h3>
              <p className="card-desc">Average attendance across assigned groups</p>
            </div>
          </div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {FACULTY_SECTIONS.map((sec) => (
              <div className="progress-row" key={`${sec.section}-${sec.courseCode}`}>
                <div className="progress-meta">
                  <span>
                    <strong>{sec.section}</strong> · {sec.courseCode}
                  </span>
                  <span className="mono">{sec.percentage.toFixed(1)}%</span>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill${
                      sec.barVariant === "primary" ? "" : ` ${sec.barVariant}`
                    }`}
                    style={{ width: `${sec.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Students Below 75% Threshold</h3>
            <p className="card-desc">Flagged in your assigned courses for follow-up</p>
          </div>
          <span className="badge badge-danger">4 Flagged</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Student Name</th>
                <th>Group</th>
                <th>Course</th>
                <th>Attendance</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {FACULTY_FLAGGED_STUDENTS.map((student) => (
                <tr key={student.rollNo}>
                  <td>
                    <span className="code-pill">{student.rollNo}</span>
                  </td>
                  <td>{student.name}</td>
                  <td>{student.group}</td>
                  <td>{student.course}</td>
                  <td className="mono">{student.attendancePct.toFixed(1)}%</td>
                  <td>
                    <span
                      className={`badge ${
                        student.status === "Shortage" ? "badge-danger" : "badge-warning"
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PortalShell>
  );
}
