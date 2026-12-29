import { PortalShell } from "@/components/PortalShell";
import {
  CheckSquareIcon,
  DashboardIcon,
  GroupsIcon,
  StudentIcon,
} from "@/components/Icons";
import { STUDENT_GROUPS } from "@/data/mockData";

export default function GroupsPage() {
  return (
    <PortalShell role="admin" breadcrumbCurrent="Groups">
      <div className="page-header">
        <div>
          <h1 className="page-title">Groups</h1>
          <p className="page-subtitle">
            Organize sections, lab batches, and class mentors for course mapping and attendance
          </p>
        </div>
        <div className="page-actions">
          <button className="btn btn-outline" type="button">
            Manage Batches
          </button>
          <button className="btn btn-primary" type="button">
            + Create Group
          </button>
        </div>
      </div>

      <section className="stats-grid four">
        <div className="stat-card kpi-green">
          <div className="stat-info">
            <span className="stat-label">Total Groups</span>
            <span className="stat-value sm">205</span>
          </div>
          <div className="stat-icon">
            <GroupsIcon size={18} />
          </div>
        </div>
        <div className="stat-card kpi-blue">
          <div className="stat-info">
            <span className="stat-label">Avg Group Size</span>
            <span className="stat-value sm">58</span>
          </div>
          <div className="stat-icon">
            <StudentIcon size={18} />
          </div>
        </div>
        <div className="stat-card kpi-purple">
          <div className="stat-info">
            <span className="stat-label">Lab Sub-batches</span>
            <span className="stat-value sm">68</span>
          </div>
          <div className="stat-icon">
            <DashboardIcon size={18} />
          </div>
        </div>
        <div className="stat-card kpi-rose">
          <div className="stat-info">
            <span className="stat-label">Unassigned Students</span>
            <span className="stat-value sm">0</span>
          </div>
          <div className="stat-icon">
            <CheckSquareIcon size={18} />
          </div>
        </div>
      </section>

      {/* Group Cards Grid */}
      <section className="grid-3">
        {STUDENT_GROUPS.map((group) => {
          const badgeClass =
            group.status === "Active"
              ? "badge-success"
              : group.status === "Review"
              ? "badge-warning"
              : "badge-danger";
          const fillClass =
            group.avgAttendance >= 89
              ? "progress-fill green"
              : group.avgAttendance >= 80
              ? "progress-fill"
              : group.avgAttendance >= 74
              ? "progress-fill amber"
              : "progress-fill rose";

          return (
            <div className="group-card" key={group.name}>
              <div className="group-card-head">
                <div>
                  <h3 className="card-title">{group.name}</h3>
                  <p className="card-desc">Mentor: {group.mentor}</p>
                </div>
                <span className={`badge ${badgeClass}`}>{group.status}</span>
              </div>
              <div className="group-meta-grid">
                <div className="group-meta-item">
                  <span>Students</span>
                  <strong>
                    {group.enrolled} / {group.capacity}
                  </strong>
                </div>
                <div className="group-meta-item">
                  <span>Courses</span>
                  <strong>{group.coursesMapped} Mapped</strong>
                </div>
                <div className="group-meta-item">
                  <span>Avg Attendance</span>
                  <strong>{group.avgAttendance.toFixed(1)}%</strong>
                </div>
                <div className="group-meta-item">
                  <span>Lab Batches</span>
                  <strong>{group.labBatches}</strong>
                </div>
              </div>
              <div className="progress-track">
                <div className={fillClass} style={{ width: `${group.avgAttendance}%` }} />
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-outline btn-sm" type="button" style={{ flex: 1 }}>
                  View Members
                </button>
                <button className="btn btn-soft btn-sm" type="button">
                  Edit
                </button>
              </div>
            </div>
          );
        })}
      </section>
    </PortalShell>
  );
}
