export type PortalRole = "admin" | "faculty" | "student";

export type ThemeMode = "dark" | "light";

export type BadgeVariant =
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "primary"
  | "neutral";

export interface Course {
  code: string;
  title: string;
  regulation: string;
  dept: string;
  sem: string;
  credits: string;
  type: "Core" | "Lab" | "Elective";
  enrolled: number;
  capacity: number;
  status: "Active" | "Closed" | "Open";
}

export interface CourseMapping {
  id: string;
  courseCode: string;
  courseTitle: string;
  facultyName: string;
  facultyInitials: string;
  facultyDept: string;
  avatarColor?: string;
  group: string;
  weeklyHours: string;
  room: string;
  status: "Mapped" | "Slot Review";
}

export interface PortalUser {
  id: string;
  name: string;
  email: string;
  initials: string;
  avatarColor?: string;
  role: "Admin" | "Faculty" | "Student";
  department: string;
  group: string;
  status: "Active" | "Inactive";
}

export interface StudentGroup {
  name: string;
  mentor: string;
  status: "Active" | "Review" | "Shortage";
  enrolled: number;
  capacity: number;
  coursesMapped: number;
  avgAttendance: number;
  labBatches: string;
}

export interface AttendanceLog {
  id: string;
  date: string;
  isoDate: string;
  period: string;
  courseCode: string;
  courseShort: string;
  dept: string;
  group: string;
  faculty: string;
  presentCount: number | null;
  totalCount: number;
  percentage: number | null;
  status: "Submitted" | "Pending";
}

export type MarkStatus = "present" | "absent" | "od";

export interface SheetStudent {
  index: string;
  rollNo: string;
  name: string;
  cumulativePct: number;
  status: MarkStatus;
  remarks: string;
}

export interface AttendanceSheetSummary {
  topic: string;
  present: number;
  absent: number;
  od: number;
  students: SheetStudent[];
}

export interface SavedFacultyAttendanceSession {
  sessionKey: string;
  courseCode: string;
  courseLabel: string;
  dept: string;
  group: string;
  date: string;
  period: string;
  topic: string;
  students: SheetStudent[];
  savedAt: string;
}

export interface DepartmentAttendance {
  code: string;
  name: string;
  percentage: number;
  barVariant: "green" | "primary" | "amber" | "rose";
}

export interface PlatformAlert {
  title: string;
  subtitle: string;
  badgeText: string;
  badgeVariant: BadgeVariant;
}

export interface PlatformActivity {
  time: string;
  module: string;
  moduleVariant: BadgeVariant;
  activity: string;
  courseCode?: string;
  courseOrGroup: string;
  status: string;
  statusVariant: BadgeVariant;
}

export interface FacultyScheduleItem {
  time: string;
  title: string;
  location: string;
  status: "Completed" | "Mark Now" | "Upcoming";
}

export interface FacultySectionProgress {
  section: string;
  courseCode: string;
  percentage: number;
  barVariant: "green" | "primary" | "amber";
}

export interface FlaggedStudent {
  rollNo: string;
  name: string;
  group: string;
  course: string;
  attendancePct: number;
  status: "Warning" | "Shortage";
}

export interface StudentSubjectAttendance {
  code: string;
  name: string;
  attended: number;
  total: number;
  percentage: number;
  barVariant: "green" | "primary" | "amber";
}

export interface StudentTimetableItem {
  time: string;
  course: string;
  meta: string;
  status: "Present" | "Upcoming";
}

export interface StudentHistoryItem {
  date: string;
  month: string;
  period: string;
  courseCode: string;
  courseShort: string;
  faculty: string;
  topic: string;
  status: "Present" | "Absent" | "On Duty";
}
