import Link from "next/link";
import { PortalShell } from "@/components/PortalShell";
import {
  BookIcon,
  CalendarIcon,
  CheckSquareIcon,
  ShieldIcon,
} from "@/components/Icons";
import { STUDENT_SUBJECTS, STUDENT_TIMETABLE } from "@/data/mockData";

export default function StudentDashboardPage() {
  return (
    <PortalShell role="student">
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Dashboard</h1>
          <p className="page-subtitle">
            Aarav Kulkarni · <span className="mono">23951A0512</span> · B.Tech III Year CSE - A · Semester V
          </p>
        </div>
        <div className="page-actions">
          <Link className="btn btn-primary" href="/student/attendance">
            View Attendance Details
          </Link>
        </div>
      </div>

      <section className="stats-grid">
        <div className="stat-card kpi-green">
          <div className="stat-info">
            <span className="stat-label">Overall Attendance</span>
            <span className="stat-value">88.5%</span>
          </div>
          <div className="stat-icon">
            <CheckSquareIcon size={20} />
          </div>
        </div>
        <div className="stat-card kpi-blue">
          <div className="stat-info">
            <span className="stat-label">Classes Attended</span>
            <span className="stat-value">193 / 218</span>
          </div>
          <div className="stat-icon">
            <CalendarIcon size={20} />
          </div>
        </div>
        <div className="stat-card kpi-purple">
          <div className="stat-info">
            <span className="stat-label">Enrolled Courses</span>
            <span className="stat-value">6</span>
          </div>
          <div className="stat-icon">
            <BookIcon size={20} />
          </div>
        </div>
        <div className="stat-card kpi-rose">
          <div className="stat-info">
            <span className="stat-label">Shortage Subjects</span>
            <span className="stat-value">0</span>
          </div>
          <div className="stat-icon">
            <ShieldIcon size={20} />
          </div>
        </div>
      </section>

      <section className="grid-asym">
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Subject-wise Attendance</h3>
              <p className="card-desc">Minimum 75% required per subject</p>
            </div>
            <span className="badge badge-success">Good Standing</span>
          </div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {STUDENT_SUBJECTS.map((sub) => (
              <div className="progress-row" key={sub.code}>
                <div className="progress-meta">
                  <span>
                    <strong>{sub.code}</strong> · {sub.name}
                  </span>
                  <span className="mono">
                    {sub.percentage.toFixed(1)}% ({sub.attended}/{sub.total})
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill${
                      sub.barVariant === "primary" ? "" : ` ${sub.barVariant}`
                    }`}
                    style={{ width: `${sub.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Today&apos;s Timetable</h3>
              <p className="card-desc">Tuesday · December 29, 2026</p>
            </div>
          </div>
          <div className="card-body">
            <div className="schedule-list">
              {STUDENT_TIMETABLE.map((item) => (
                <div className="schedule-item" key={`${item.time}-${item.course}`}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span className="schedule-time mono">{item.time}</span>
                    <div className="cell-stack">
                      <strong>{item.course}</strong>
                      <span className="cell-sub">{item.meta}</span>
                    </div>
                  </div>
                  <span
                    className={`badge ${
                      item.status === "Present" ? "badge-success" : "badge-neutral"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PortalShell>
  );
}
