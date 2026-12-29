"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { FACULTY_GROUP_ROSTERS, TOPIC_BY_COURSE } from "@/data/mockData";
import {
  buildSessionKey,
  getSavedFacultySession,
  saveFacultySession,
} from "@/lib/attendanceStorage";
import type { MarkStatus, SheetStudent } from "@/types/portal";

const COURSE_OPTIONS = [
  "ACSD08 — Design & Analysis of Algorithms",
  "ACSD14 — BuildIT Algorithms Lab",
  "ACMD07 — Machine Learning Foundations",
];

const GROUP_OPTIONS = [
  "III CSE - A (60 Students)",
  "III CSE - B (59 Students)",
  "III CSM - A (60 Students)",
];

const PERIOD_OPTIONS = [
  "Period 2 (10:15 – 11:05 AM)",
  "Period 1 (09:20 – 10:10 AM)",
  "Period 3 (11:15 – 12:05 PM)",
];

function extractGroupName(groupLabel: string): string {
  return groupLabel.replace(/\s+\(.*\)$/, "");
}

function extractCourseCode(courseLabel: string): string {
  return courseLabel.split(" — ")[0];
}

function getDefaultRoster(groupLabel: string): SheetStudent[] {
  const groupName = extractGroupName(groupLabel);
  const roster = FACULTY_GROUP_ROSTERS[groupName] || FACULTY_GROUP_ROSTERS["III CSE - A"];
  return roster.map((student) => ({ ...student }));
}

export default function FacultyAttendancePage() {
  const [course, setCourse] = useState(COURSE_OPTIONS[0]);
  const [group, setGroup] = useState(GROUP_OPTIONS[0]);
  const [date, setDate] = useState("2026-12-29");
  const [period, setPeriod] = useState(PERIOD_OPTIONS[0]);
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState<SheetStudent[]>(() =>
    getDefaultRoster(GROUP_OPTIONS[0])
  );
  const [topic, setTopic] = useState(
    () => TOPIC_BY_COURSE[extractCourseCode(COURSE_OPTIONS[0])] || "Session Topic"
  );
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const loadSession = useCallback(
    (nextCourse: string, nextGroup: string, nextDate: string, nextPeriod: string) => {
      const courseCode = extractCourseCode(nextCourse);
      const groupName = extractGroupName(nextGroup);
      const sessionKey = buildSessionKey(courseCode, groupName, nextDate, nextPeriod);
      const saved = getSavedFacultySession(sessionKey);

      if (saved) {
        setStudents(saved.students.map((student) => ({ ...student })));
        setTopic(saved.topic);
        setLastSavedAt(saved.savedAt);
      } else {
        setStudents(getDefaultRoster(nextGroup));
        setTopic(TOPIC_BY_COURSE[courseCode] || "Course Session");
        setLastSavedAt(null);
      }
      setHasUnsavedChanges(false);
      setSavedMessage(null);
    },
    []
  );

  useEffect(() => {
    loadSession(COURSE_OPTIONS[0], GROUP_OPTIONS[0], "2026-12-29", PERIOD_OPTIONS[0]);
  }, [loadSession]);

  const handleCourseChange = (nextCourse: string) => {
    setCourse(nextCourse);
    loadSession(nextCourse, group, date, period);
  };

  const handleGroupChange = (nextGroup: string) => {
    setGroup(nextGroup);
    loadSession(course, nextGroup, date, period);
  };

  const handleDateChange = (nextDate: string) => {
    setDate(nextDate);
    loadSession(course, group, nextDate, period);
  };

  const handlePeriodChange = (nextPeriod: string) => {
    setPeriod(nextPeriod);
    loadSession(course, group, date, nextPeriod);
  };

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return students;
    return students.filter(
      (s) =>
        s.rollNo.toLowerCase().includes(query) ||
        s.name.toLowerCase().includes(query)
    );
  }, [students, search]);

  const counts = useMemo(() => {
    const present = students.filter((s) => s.status === "present").length;
    const absent = students.filter((s) => s.status === "absent").length;
    const od = students.filter((s) => s.status === "od").length;
    return { total: students.length, present, absent, od };
  }, [students]);

  const updateStudentStatus = (rollNo: string, status: MarkStatus) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.rollNo === rollNo ? { ...student, status } : student
      )
    );
    setHasUnsavedChanges(true);
    setSavedMessage(null);
  };

  const markAllPresent = () => {
    setStudents((prev) =>
      prev.map((student) => ({ ...student, status: "present" }))
    );
    setHasUnsavedChanges(true);
    setSavedMessage(null);
  };

  const handleSave = () => {
    const groupName = extractGroupName(group);
    const courseCode = extractCourseCode(course);
    const dept = groupName.includes("CSM") ? "CSM" : "CSE";
    const sessionKey = buildSessionKey(courseCode, groupName, date, period);
    const savedAt = new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

    saveFacultySession({
      sessionKey,
      courseCode,
      courseLabel: course,
      dept,
      group: groupName,
      date,
      period,
      topic,
      students: students.map((student) => ({ ...student })),
      savedAt,
    });

    setLastSavedAt(savedAt);
    setHasUnsavedChanges(false);
    setSavedMessage(
      `Saved attendance for ${courseCode} · ${groupName} on ${date} (${counts.present} Present, ${counts.absent} Absent, ${counts.od} OD).`
    );
  };

  return (
    <PortalShell role="faculty" breadcrumbCurrent="Attendance">
      <div className="page-header">
        <div>
          <h1 className="page-title">Mark Attendance</h1>
          <p className="page-subtitle">
            Record period-wise student attendance for your assigned courses and groups
          </p>
        </div>
        <div className="page-actions">
          <button className="btn btn-outline" type="button" onClick={markAllPresent}>
            Mark All Present
          </button>
          <button className="btn btn-primary" type="button" onClick={handleSave}>
            Save Attendance
          </button>
        </div>
      </div>

      {savedMessage && (
        <div className="toast-banner">
          <span>{savedMessage}</span>
          <button
            className="btn btn-outline btn-sm"
            type="button"
            onClick={() => setSavedMessage(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Session Selector */}
      <section className="card">
        <div className="card-body">
          <div className="form-grid">
            <div className="form-group">
              <label>Course</label>
              <select
                className="select"
                value={course}
                onChange={(e) => handleCourseChange(e.target.value)}
              >
                {COURSE_OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Group / Section</label>
              <select
                className="select"
                value={group}
                onChange={(e) => handleGroupChange(e.target.value)}
              >
                {GROUP_OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Date</label>
              <input
                className="input"
                type="date"
                value={date}
                onChange={(e) => handleDateChange(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Period / Slot</label>
              <select
                className="select"
                value={period}
                onChange={(e) => handlePeriodChange(e.target.value)}
              >
                {PERIOD_OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Counts Strip */}
      <section className="stats-grid four">
        <div className="stat-card kpi-blue">
          <div className="stat-info">
            <span className="stat-label">Total Students</span>
            <span className="stat-value sm">{counts.total}</span>
          </div>
        </div>
        <div className="stat-card kpi-green">
          <div className="stat-info">
            <span className="stat-label">Present</span>
            <span className="stat-value sm">{counts.present}</span>
          </div>
        </div>
        <div className="stat-card kpi-rose">
          <div className="stat-info">
            <span className="stat-label">Absent</span>
            <span className="stat-value sm">{counts.absent}</span>
          </div>
        </div>
        <div className="stat-card kpi-purple">
          <div className="stat-info">
            <span className="stat-label">On Duty / Late</span>
            <span className="stat-value sm">{counts.od}</span>
          </div>
        </div>
      </section>

      {/* Marking Sheet */}
      <section className="card">
        <div className="card-header">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <h3 className="card-title">
                {extractGroupName(group)} · Attendance Sheet ({counts.total} Students)
              </h3>
              {hasUnsavedChanges ? (
                <span className="badge badge-warning">Unsaved changes</span>
              ) : lastSavedAt ? (
                <span className="badge badge-success">Saved at {lastSavedAt}</span>
              ) : null}
            </div>
            <p className="card-desc">Topic Covered: {topic}</p>
          </div>
          <input
            className="input search-input"
            type="text"
            placeholder="Filter by roll no or name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Roll No</th>
                <th>Student Name</th>
                <th>Prev %</th>
                <th>Status</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => {
                const pctClass =
                  student.cumulativePct < 65
                    ? "mono trend-down"
                    : student.cumulativePct < 75
                    ? "mono trend-warn"
                    : "mono";

                return (
                  <tr key={student.rollNo}>
                    <td className="mono">{student.index}</td>
                    <td>
                      <span className="code-pill">{student.rollNo}</span>
                    </td>
                    <td>{student.name}</td>
                    <td className={pctClass}>{student.cumulativePct.toFixed(1)}%</td>
                    <td>
                      <div className="status-pills">
                        <button
                          type="button"
                          className={`status-pill present${
                            student.status === "present" ? " active" : ""
                          }`}
                          onClick={() => updateStudentStatus(student.rollNo, "present")}
                        >
                          Present
                        </button>
                        <button
                          type="button"
                          className={`status-pill absent${
                            student.status === "absent" ? " active" : ""
                          }`}
                          onClick={() => updateStudentStatus(student.rollNo, "absent")}
                        >
                          Absent
                        </button>
                        <button
                          type="button"
                          className={`status-pill od${
                            student.status === "od" ? " active" : ""
                          }`}
                          onClick={() => updateStudentStatus(student.rollNo, "od")}
                        >
                          OD
                        </button>
                      </div>
                    </td>
                    <td className="cell-sub">{student.remarks}</td>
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
