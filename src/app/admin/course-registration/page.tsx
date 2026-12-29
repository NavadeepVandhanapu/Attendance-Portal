"use client";

import { useMemo, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import {
  BookIcon,
  CheckSquareIcon,
  ClockIcon,
  LayersIcon,
} from "@/components/Icons";
import { INITIAL_COURSES } from "@/data/mockData";
import type { Course } from "@/types/portal";

const SEM_SHORT: Record<string, string> = {
  "Semester V": "Sem V",
  "Semester IV": "Sem IV",
  "Semester VI": "Sem VI",
  "Semester III": "Sem III",
};

const TYPE_MAP: Record<string, Course["type"]> = {
  "Theory + Practice": "Core",
  "Core Theory": "Core",
  "BuildIT Lab": "Lab",
  "Open Elective": "Elective",
};

export default function CourseRegistrationPage() {
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All Departments");
  const [semFilter, setSemFilter] = useState("All Semesters");

  const [code, setCode] = useState("ACSD16");
  const [title, setTitle] = useState("");
  const [dept, setDept] = useState("CSE");
  const [sem, setSem] = useState("Semester V");
  const [credits, setCredits] = useState("4 Credits");
  const [courseType, setCourseType] = useState("Theory + Practice");
  const [capacity, setCapacity] = useState("180");
  const [feedback, setFeedback] = useState<string | null>(null);

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesSearch =
        !query ||
        course.code.toLowerCase().includes(query) ||
        course.title.toLowerCase().includes(query);
      const matchesDept =
        deptFilter === "All Departments" || course.dept === deptFilter;
      const matchesSem =
        semFilter === "All Semesters" || course.sem === semFilter;
      return matchesSearch && matchesDept && matchesSem;
    });
  }, [courses, search, deptFilter, semFilter]);

  const handleSave = () => {
    const trimmedCode = code.trim().toUpperCase();
    const trimmedTitle = title.trim() || "Cloud Computing & DevOps";
    if (!trimmedCode) return;

    const newCourse: Course = {
      code: trimmedCode,
      title: trimmedTitle,
      regulation: "Regulation BT23",
      dept,
      sem: SEM_SHORT[sem] || "Sem V",
      credits: credits.split(" ")[0] === "1.5" ? "1.5" : `${credits.split(" ")[0]}.0`,
      type: TYPE_MAP[courseType] || "Core",
      enrolled: 0,
      capacity: Math.max(1, Number(capacity) || 180),
      status: courseType === "Open Elective" ? "Open" : "Active",
    };

    setCourses((prev) => [newCourse, ...prev]);
    setTitle("");
    setFeedback(`Registered ${newCourse.code} — ${newCourse.title}`);
  };

  return (
    <PortalShell role="admin" breadcrumbCurrent="Course registration">
      <div className="page-header">
        <div>
          <h1 className="page-title">Course registration</h1>
          <p className="page-subtitle">
            Create, publish, and manage academic course registrations for the current semester
          </p>
        </div>
        <div className="page-actions">
          <button
            className="btn btn-outline"
            type="button"
            onClick={() => setFeedback("Exported course catalog snapshot.")}
          >
            Export Catalog
          </button>
          <button className="btn btn-primary" type="button" onClick={handleSave}>
            + Register Course
          </button>
        </div>
      </div>

      {feedback && (
        <div className="toast-banner">
          <span>{feedback}</span>
          <button
            className="btn btn-outline btn-sm"
            type="button"
            onClick={() => setFeedback(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Summary KPI Strip */}
      <section className="stats-grid four">
        <div className="stat-card kpi-blue">
          <div className="stat-info">
            <span className="stat-label">Total Courses</span>
            <span className="stat-value sm">{143 + courses.length}</span>
          </div>
          <div className="stat-icon">
            <BookIcon size={18} />
          </div>
        </div>
        <div className="stat-card kpi-purple">
          <div className="stat-info">
            <span className="stat-label">Core Subjects</span>
            <span className="stat-value sm">96</span>
          </div>
          <div className="stat-icon">
            <LayersIcon size={18} />
          </div>
        </div>
        <div className="stat-card kpi-green">
          <div className="stat-info">
            <span className="stat-label">Open Electives</span>
            <span className="stat-value sm">52</span>
          </div>
          <div className="stat-icon">
            <CheckSquareIcon size={18} />
          </div>
        </div>
        <div className="stat-card kpi-rose">
          <div className="stat-info">
            <span className="stat-label">Open Windows</span>
            <span className="stat-value sm">2</span>
          </div>
          <div className="stat-icon">
            <ClockIcon size={18} />
          </div>
        </div>
      </section>

      {/* Quick Course Registration Form */}
      <section className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Quick Course Registration</h3>
            <p className="card-desc">Add a new course offering to Regulation BT23 / UG20</p>
          </div>
          <span className="telemetry-pill">AY 2025-26 · Sem II</span>
        </div>
        <div className="card-body">
          <div className="form-grid">
            <div className="form-group">
              <label>Course Code</label>
              <input
                className="input mono"
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Course Title</label>
              <input
                className="input"
                type="text"
                placeholder="e.g. Cloud Computing & DevOps"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Department</label>
              <select
                className="select"
                value={dept}
                onChange={(e) => setDept(e.target.value)}
              >
                <option>CSE</option>
                <option>IT</option>
                <option>CSM</option>
                <option>CSD</option>
                <option>ECE</option>
                <option>MECH</option>
              </select>
            </div>
            <div className="form-group">
              <label>Semester</label>
              <select
                className="select"
                value={sem}
                onChange={(e) => setSem(e.target.value)}
              >
                <option>Semester V</option>
                <option>Semester IV</option>
                <option>Semester VI</option>
                <option>Semester III</option>
              </select>
            </div>
            <div className="form-group">
              <label>Credits</label>
              <select
                className="select"
                value={credits}
                onChange={(e) => setCredits(e.target.value)}
              >
                <option>4 Credits</option>
                <option>3 Credits</option>
                <option>2 Credits</option>
                <option>1.5 Credits (Lab)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Course Type</label>
              <select
                className="select"
                value={courseType}
                onChange={(e) => setCourseType(e.target.value)}
              >
                <option>Theory + Practice</option>
                <option>Core Theory</option>
                <option>BuildIT Lab</option>
                <option>Open Elective</option>
              </select>
            </div>
            <div className="form-group">
              <label>Max Seat Capacity</label>
              <input
                className="input mono"
                type="number"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
              />
            </div>
            <div className="form-group" style={{ justifyContent: "flex-end" }}>
              <button className="btn btn-primary" type="button" onClick={handleSave}>
                Save Registration
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Registered Courses Table */}
      <section className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Registered Courses</h3>
            <p className="card-desc">All active and upcoming course registrations</p>
          </div>
          <div className="filter-bar">
            <input
              className="input search-input"
              type="text"
              placeholder="Search course code or title..."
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
              value={semFilter}
              onChange={(e) => setSemFilter(e.target.value)}
            >
              <option>All Semesters</option>
              <option>Sem III</option>
              <option>Sem IV</option>
              <option>Sem V</option>
              <option>Sem VI</option>
            </select>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Course Code</th>
                <th>Course Title</th>
                <th>Dept</th>
                <th>Sem</th>
                <th>Credits</th>
                <th>Type</th>
                <th>Enrollment</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCourses.map((course) => {
                const pct = Math.round((course.enrolled / course.capacity) * 100);
                const typeBadge =
                  course.type === "Lab"
                    ? "badge-info"
                    : course.type === "Elective"
                    ? "badge-warning"
                    : "badge-primary";
                const statusBadge =
                  course.status === "Active"
                    ? "badge-success"
                    : course.status === "Open"
                    ? "badge-warning"
                    : "badge-neutral";
                const fillClass =
                  course.status === "Closed"
                    ? "progress-fill"
                    : pct < 75
                    ? "progress-fill amber"
                    : "progress-fill green";

                return (
                  <tr key={`${course.code}-${course.sem}`}>
                    <td>
                      <span className="code-pill">{course.code}</span>
                    </td>
                    <td>
                      <div className="cell-stack">
                        <strong>{course.title}</strong>
                        <span className="cell-sub">{course.regulation}</span>
                      </div>
                    </td>
                    <td>{course.dept}</td>
                    <td>{course.sem}</td>
                    <td className="mono">{course.credits}</td>
                    <td>
                      <span className={`badge ${typeBadge}`}>{course.type}</span>
                    </td>
                    <td style={{ minWidth: 140 }}>
                      <div className="progress-row">
                        <div className="progress-meta">
                          <span className="mono">
                            {course.enrolled}/{course.capacity}
                          </span>
                          <span className="cell-sub">{pct}%</span>
                        </div>
                        <div className="progress-track">
                          <div className={fillClass} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${statusBadge}`}>{course.status}</span>
                    </td>
                    <td>
                      <button
                        className="btn btn-outline btn-sm"
                        type="button"
                        onClick={() =>
                          setFeedback(`Opened ${course.code} (${course.title}) details.`)
                        }
                      >
                        {course.status === "Closed" ? "View" : "Edit"}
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
