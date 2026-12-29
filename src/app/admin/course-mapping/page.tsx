"use client";

import { useMemo, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { INITIAL_MAPPINGS } from "@/data/mockData";
import type { CourseMapping } from "@/types/portal";

export default function CourseMappingPage() {
  const [mappings, setMappings] = useState<CourseMapping[]>(INITIAL_MAPPINGS);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All Departments");

  const [selectedCourse, setSelectedCourse] = useState(
    "ACSD08 — Design & Analysis of Algorithms"
  );
  const [selectedFaculty, setSelectedFaculty] = useState(
    "Prof. K. Srinivas Rao (CSE)"
  );
  const [selectedGroup, setSelectedGroup] = useState("III CSE - A (60 Students)");
  const [room, setRoom] = useState("Room 3204 · BuildIT Lab");
  const [regulation, setRegulation] = useState("BT23");
  const [scheduleSlots, setScheduleSlots] = useState("Mon, Wed, Fri · P2 & P3");
  const [weeklyHours, setWeeklyHours] = useState("4 hrs / week");
  const [feedback, setFeedback] = useState<string | null>(null);

  const filteredMappings = useMemo(() => {
    const query = search.trim().toLowerCase();
    return mappings.filter((m) => {
      const matchesSearch =
        !query ||
        m.courseCode.toLowerCase().includes(query) ||
        m.courseTitle.toLowerCase().includes(query) ||
        m.facultyName.toLowerCase().includes(query) ||
        m.group.toLowerCase().includes(query);
      const matchesDept =
        deptFilter === "All Departments" ||
        m.facultyDept.toLowerCase().includes(deptFilter.toLowerCase());
      return matchesSearch && matchesDept;
    });
  }, [mappings, search, deptFilter]);

  const handleCreateMapping = () => {
    const [courseCode, courseTitle] = selectedCourse.split(" — ");
    const facultyMatch = selectedFaculty.match(/^(.*?)\s+\((.*?)\)$/);
    const facultyName = facultyMatch ? facultyMatch[1] : selectedFaculty;
    const deptCode = facultyMatch ? facultyMatch[2] : "CSE";
    const groupName = selectedGroup.replace(/\s+\(.*\)$/, "");
    const initials = facultyName
      .split(" ")
      .filter((part) => !part.endsWith("."))
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("");

    const newMapping: CourseMapping = {
      id: `MAP-${401 + mappings.length}`,
      courseCode: courseCode.trim(),
      courseTitle: (courseTitle || "Mapped Course").trim(),
      facultyName,
      facultyInitials: initials || "FA",
      facultyDept: `${deptCode} Department`,
      group: groupName,
      weeklyHours: weeklyHours.replace("/ week", "").trim(),
      room: room.split("·")[0].trim(),
      status: "Mapped",
    };

    setMappings((prev) => [newMapping, ...prev]);
    setFeedback(
      `Mapped ${newMapping.courseCode} to ${newMapping.facultyName} (${newMapping.group}) · ${regulation} (${scheduleSlots})`
    );
  };

  return (
    <PortalShell role="admin" breadcrumbCurrent="Course Mapping">
      <div className="page-header">
        <div>
          <h1 className="page-title">Course Mapping</h1>
          <p className="page-subtitle">
            Assign registered courses to faculty members, student groups, and weekly schedule slots
          </p>
        </div>
        <div className="page-actions">
          <button
            className="btn btn-outline"
            type="button"
            onClick={() => setFeedback("Import Mappings dialog ready.")}
          >
            Import Mappings
          </button>
          <button
            className="btn btn-primary"
            type="button"
            onClick={handleCreateMapping}
          >
            + New Mapping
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

      {/* Mapping Builder Card */}
      <section className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Assign Course to Faculty &amp; Group</h3>
            <p className="card-desc">
              Link a course code with an instructor, target section, and room/lab slot
            </p>
          </div>
          <span className="telemetry-pill">{91 + mappings.length} Active Mappings</span>
        </div>
        <div className="card-body">
          <div className="form-grid">
            <div className="form-group">
              <label>Course</label>
              <select
                className="select"
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
              >
                <option>ACSD08 — Design &amp; Analysis of Algorithms</option>
                <option>AITD04 — Operating Systems</option>
                <option>ACSD14 — DBMS Lab</option>
                <option>ACMD07 — Machine Learning Foundations</option>
              </select>
            </div>
            <div className="form-group">
              <label>Faculty Member</label>
              <select
                className="select"
                value={selectedFaculty}
                onChange={(e) => setSelectedFaculty(e.target.value)}
              >
                <option>Prof. K. Srinivas Rao (CSE)</option>
                <option>Dr. R. Kavitha (IT)</option>
                <option>Dr. M. Vikram Reddy (CSM)</option>
                <option>Prof. S. Anitha (ECE)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Target Group / Section</label>
              <select
                className="select"
                value={selectedGroup}
                onChange={(e) => setSelectedGroup(e.target.value)}
              >
                <option>III CSE - A (60 Students)</option>
                <option>III CSE - B (60 Students)</option>
                <option>II IT - A (58 Students)</option>
                <option>III CSM - A (60 Students)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Room / Mode</label>
              <input
                className="input"
                type="text"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Academic Regulation</label>
              <select
                className="select"
                value={regulation}
                onChange={(e) => setRegulation(e.target.value)}
              >
                <option>BT23</option>
                <option>UG20</option>
              </select>
            </div>
            <div className="form-group">
              <label>Schedule Slots</label>
              <input
                className="input"
                type="text"
                value={scheduleSlots}
                onChange={(e) => setScheduleSlots(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Weekly Hours</label>
              <input
                className="input mono"
                type="text"
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(e.target.value)}
              />
            </div>
            <div className="form-group" style={{ justifyContent: "flex-end" }}>
              <button
                className="btn btn-primary"
                type="button"
                onClick={handleCreateMapping}
              >
                Create Mapping
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mapping Table */}
      <section className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Active Course Mappings</h3>
            <p className="card-desc">Current faculty-to-group allocations across departments</p>
          </div>
          <div className="filter-bar">
            <input
              className="input search-input"
              type="text"
              placeholder="Search faculty, course, or group..."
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
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Map ID</th>
                <th>Course</th>
                <th>Assigned Faculty</th>
                <th>Group / Section</th>
                <th>Weekly Hours</th>
                <th>Room / Lab</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredMappings.map((mapping) => (
                <tr key={mapping.id}>
                  <td className="mono">{mapping.id}</td>
                  <td>
                    <div className="cell-stack">
                      <strong>{mapping.courseCode}</strong>
                      <span className="cell-sub">{mapping.courseTitle}</span>
                    </div>
                  </td>
                  <td>
                    <div className="user-cell">
                      <span
                        className="avatar sm"
                        style={
                          mapping.avatarColor
                            ? { background: mapping.avatarColor }
                            : undefined
                        }
                      >
                        {mapping.facultyInitials}
                      </span>
                      <div className="cell-stack">
                        <strong>{mapping.facultyName}</strong>
                        <span className="cell-sub">{mapping.facultyDept}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="code-pill">{mapping.group}</span>
                  </td>
                  <td className="mono">{mapping.weeklyHours}</td>
                  <td>{mapping.room}</td>
                  <td>
                    <span
                      className={`badge ${
                        mapping.status === "Mapped" ? "badge-success" : "badge-warning"
                      }`}
                    >
                      {mapping.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-outline btn-sm"
                      type="button"
                      onClick={() =>
                        setFeedback(`Managing ${mapping.id} (${mapping.courseCode}).`)
                      }
                    >
                      {mapping.status === "Slot Review" ? "Resolve" : "Manage"}
                    </button>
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
