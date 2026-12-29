import Link from "next/link";
import { PortalShell } from "@/components/PortalShell";
import {
  ActivityIcon,
  AlertTriangleIcon,
  BookIcon,
  CheckSquareIcon,
  ClockIcon,
  GraduationCapIcon,
  UsersIcon,
} from "@/components/Icons";
import {
  DEPARTMENT_ATTENDANCE,
  PLATFORM_ACTIVITIES,
  PLATFORM_ALERTS,
} from "@/data/mockData";

export default function AdminDashboardPage() {
  return (
    <PortalShell role="admin">
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle">
            Real-time analytics and overview of the BuildIT platform
          </p>
        </div>
        <div className="page-actions">
          <Link className="btn btn-outline" href="/admin/course-registration">
            Register Course
          </Link>
          <Link className="btn btn-primary" href="/admin/attendance">
            View Attendance
          </Link>
        </div>
      </div>

      {/* 2x2 Signature BuildIT Tinted KPI Cards */}
      <section className="stats-grid">
        <div className="stat-card kpi-blue">
          <div className="stat-info">
            <span className="stat-label">Users</span>
            <span className="stat-value">7361</span>
          </div>
          <div className="stat-icon">
            <UsersIcon size={20} />
          </div>
        </div>

        <div className="stat-card kpi-purple">
          <div className="stat-info">
            <span className="stat-label">Registered Courses</span>
            <span className="stat-value">148</span>
          </div>
          <div className="stat-icon">
            <GraduationCapIcon size={20} />
          </div>
        </div>

        <div className="stat-card kpi-green">
          <div className="stat-info">
            <span className="stat-label">Groups</span>
            <span className="stat-value">205</span>
          </div>
          <div className="stat-icon">
            <UsersIcon size={20} />
          </div>
        </div>

        <div className="stat-card kpi-rose">
          <div className="stat-info">
            <span className="stat-label">Course Mappings</span>
            <span className="stat-value">95</span>
          </div>
          <div className="stat-icon">
            <BookIcon size={20} />
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* Telemetry Section */}
      <section style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="section-header">
          <div className="section-title-row">
            <h2 className="section-title">Attendance &amp; Visit Analytics</h2>
            <span className="telemetry-pill">Live Telemetry</span>
          </div>
          <p className="section-subtitle">
            Real-time insights on daily attendance submissions, active groups, and portal activity
          </p>
        </div>

        <div className="stats-grid four">
          <div className="stat-card stacked">
            <div className="stat-top">
              <span className="stat-label">Sessions Today</span>
              <span className="stat-icon sm blue">
                <ActivityIcon size={15} />
              </span>
            </div>
            <div className="stat-value sm">559</div>
            <div className="stat-foot">
              <span className="trend-up">↗ +32%</span>
              <span>vs. yesterday (424)</span>
            </div>
          </div>

          <div className="stat-card stacked">
            <div className="stat-top">
              <span className="stat-label">Avg Attendance</span>
              <span className="stat-icon sm green">
                <CheckSquareIcon size={15} />
              </span>
            </div>
            <div className="stat-value sm">86.4%</div>
            <div className="stat-foot">
              <span className="trend-up">↗ +1.8%</span>
              <span>above 75% threshold</span>
            </div>
          </div>

          <div className="stat-card stacked">
            <div className="stat-top">
              <span className="stat-label">Pending Marks</span>
              <span className="stat-icon sm purple">
                <ClockIcon size={15} />
              </span>
            </div>
            <div className="stat-value sm">7</div>
            <div className="stat-foot">
              <span>Across 4 departments today</span>
            </div>
          </div>

          <div className="stat-card stacked">
            <div className="stat-top">
              <span className="stat-label">Low Attendance (&lt;75%)</span>
              <span className="stat-icon sm rose">
                <AlertTriangleIcon size={15} />
              </span>
            </div>
            <div className="stat-value sm">142</div>
            <div className="stat-foot">
              <span className="trend-down">Action needed</span>
              <span>for Sem V</span>
            </div>
          </div>
        </div>
      </section>

      {/* Department Attendance + Alerts */}
      <section className="grid-asym">
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Department-wise Attendance</h3>
              <p className="card-desc">Cumulative percentage for AY 2025-26 · Semester II</p>
            </div>
            <span className="badge badge-info">Target: 75%</span>
          </div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {DEPARTMENT_ATTENDANCE.map((dept) => (
              <div className="progress-row" key={dept.code}>
                <div className="progress-meta">
                  <span>
                    <strong>{dept.code}</strong> · {dept.name}
                  </span>
                  <span className="mono">{dept.percentage.toFixed(1)}%</span>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill${dept.barVariant === "primary" ? "" : ` ${dept.barVariant}`}`}
                    style={{ width: `${dept.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Today&apos;s Alerts</h3>
              <p className="card-desc">Sessions and thresholds requiring review</p>
            </div>
            <span className="badge badge-warning">3 Open</span>
          </div>
          <div className="card-body">
            <div className="alert-list">
              {PLATFORM_ALERTS.map((alert) => (
                <div className="alert-item" key={alert.title}>
                  <div className="cell-stack">
                    <strong>{alert.title}</strong>
                    <span className="cell-sub">{alert.subtitle}</span>
                  </div>
                  <span className={`badge badge-${alert.badgeVariant}`}>{alert.badgeText}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Activity Table */}
      <section className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Recent Platform Activity</h3>
            <p className="card-desc">
              Latest updates across courses, mappings, users, groups, and attendance
            </p>
          </div>
          <Link className="btn btn-outline btn-sm" href="/admin/attendance">
            View All Logs
          </Link>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Module</th>
                <th>Activity</th>
                <th>Course / Group</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {PLATFORM_ACTIVITIES.map((item) => (
                <tr key={`${item.time}-${item.module}`}>
                  <td className="mono">{item.time}</td>
                  <td>
                    <span className={`badge badge-${item.moduleVariant}`}>{item.module}</span>
                  </td>
                  <td>{item.activity}</td>
                  <td>
                    {item.courseCode ? (
                      <>
                        <span className="code-pill">{item.courseCode}</span> · {item.courseOrGroup}
                      </>
                    ) : (
                      item.courseOrGroup
                    )}
                  </td>
                  <td>
                    <span className={`badge badge-${item.statusVariant}`}>{item.status}</span>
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
