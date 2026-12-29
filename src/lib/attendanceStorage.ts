import type { SavedFacultyAttendanceSession } from "@/types/portal";

const STORAGE_KEY = "buildit_faculty_attendance_sessions_v1";

export function buildSessionKey(
  courseCode: string,
  groupName: string,
  date: string,
  period: string
): string {
  return `${courseCode}::${groupName}::${date}::${period}`;
}

export function loadSavedSessionsMap(): Record<string, SavedFacultyAttendanceSession> {
  if (typeof window === "undefined") {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as Record<string, SavedFacultyAttendanceSession>;
  } catch {
    return {};
  }
}

export function getSavedFacultySession(
  sessionKey: string
): SavedFacultyAttendanceSession | null {
  const map = loadSavedSessionsMap();
  return map[sessionKey] || null;
}

export function saveFacultySession(session: SavedFacultyAttendanceSession): void {
  if (typeof window === "undefined") return;
  const map = loadSavedSessionsMap();
  map[session.sessionKey] = session;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}
