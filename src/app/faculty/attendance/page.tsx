"use client";

import { useMemo, useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { FACULTY_MARKING_STUDENTS } from "@/data/mockData";
import type { MarkStatus, SheetStudent } from "@/types/portal";

export default function FacultyAttendancePage() {
  const [course, setCourse] = useState("ACSD08 — Design & Analysis of Algorithms");
  const [group, setGroup] = useState("III CSE - A (60 Students)");
  const [date, setDate] = useState("2026-12-29");
  const [period, setPeriod] = useState("Period 2 (10:15 – 11:05 AM)");
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState<SheetStudent[]>(FACULTY_MARKING_STUDENTS);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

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
    // Keep base section scale reflected alongside live sample toggles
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
    setSavedMessage(null);
  };

  const markAllPresent = () => {
    setStudents((prev) =>
      prev.map((student) => ({ ...student, status: "present" }))
    );
    setSavedMessage(null);
  };

  const handleSave = () => {
    const sectionShort = group.replace(/\s+\(.*\)$/, "");
    const courseShort = course.split(" — ")[0];
    setSavedMessage(
      `Saved attendance for ${courseShort} · ${sectionShort} on ${date} (${counts.present} Present, ${counts.absent} Absent, ${counts.od} OD).`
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
                onChange={(e) => setCourse(e.target.value)}
              >
                <option>ACSD08 — Design &amp; Analysis of Algorithms</option>
                <option>ACSD14 — BuildIT Algorithms Lab</option>
                <option>ACMD07 — Machine Learning Foundations</option>
              </select>
            </div>
            <div className="form-group">
              <label>Group / Section</label>
              <select
                className="select"
                value={group}
                onChange={(e) => setGroup(e.target.value)}
              >
                <option>III CSE - A (60 Students)</option>
                <option>III CSE - B (59 Students)</option>
                <option>III CSM - A (60 Students)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Date</label>
              <input
                className="input"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Period / Slot</label>
              <select
                className="select"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
              >
                <option>Period 2 (10:15 – 11:05 AM)</option>
                <option>Period 1 (09:20 – 10:10 AM)</option>
                <option>Period 3 (11:15 – 12:05 PM)</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Counts Strip */}
      <section className="stats-grid four">
        <div className="stat-card kpi-blue">
          <div className="stat-info">
            <span className="stat-label">Loaded Students</span>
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
            <h3 className="card-title">
              {group.replace(/\s+\(.*\)$/, "")} · Attendance Sheet
            </h3>
            <p className="card-desc">
              Topic Covered: Dynamic Programming — 0/1 Knapsack Problem
            </p>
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
