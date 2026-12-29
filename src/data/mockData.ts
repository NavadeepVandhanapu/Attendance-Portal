import type {
  AttendanceLog,
  AttendanceSheetSummary,
  Course,
  CourseMapping,
  DepartmentAttendance,
  FacultyScheduleItem,
  FacultySectionProgress,
  FlaggedStudent,
  PlatformActivity,
  PlatformAlert,
  PortalUser,
  SheetStudent,
  StudentGroup,
  StudentHistoryItem,
  StudentSubjectAttendance,
  StudentTimetableItem,
} from "@/types/portal";

export const DEPARTMENT_ATTENDANCE: DepartmentAttendance[] = [
  { code: "CSE", name: "Computer Science", percentage: 89.2, barVariant: "green" },
  { code: "IT", name: "Information Technology", percentage: 91.0, barVariant: "green" },
  { code: "CSM", name: "CSE (AI & ML)", percentage: 84.6, barVariant: "primary" },
  { code: "CSD", name: "CSE (Data Science)", percentage: 82.3, barVariant: "primary" },
  { code: "ECE", name: "Electronics & Comm.", percentage: 78.9, barVariant: "amber" },
  { code: "MECH", name: "Mechanical Engg.", percentage: 73.4, barVariant: "rose" },
];

export const PLATFORM_ALERTS: PlatformAlert[] = [
  {
    title: "MECH - A · Attendance Pending",
    subtitle: "AMED12 · Period 3 (11:15 AM)",
    badgeText: "Pending",
    badgeVariant: "warning",
  },
  {
    title: "12 Students Below 65%",
    subtitle: "III ECE - B · Condonation List",
    badgeText: "Shortage",
    badgeVariant: "danger",
  },
  {
    title: "Unmapped Lab Slot",
    subtitle: "ACSD14 · Lab-402 (Friday P5–P6)",
    badgeText: "Mapping",
    badgeVariant: "info",
  },
  {
    title: "Course Registration Active",
    subtitle: "Sem IV & VI · Closes Jan 10, 2027",
    badgeText: "Active",
    badgeVariant: "success",
  },
];

export const PLATFORM_ACTIVITIES: PlatformActivity[] = [
  {
    time: "10:42 AM",
    module: "Attendance",
    moduleVariant: "primary",
    activity: "Period 2 attendance submitted by Prof. K. Srinivas Rao",
    courseCode: "ACSD08",
    courseOrGroup: "III CSE - A",
    status: "Submitted",
    statusVariant: "success",
  },
  {
    time: "10:15 AM",
    module: "Course Mapping",
    moduleVariant: "info",
    activity: "Mapped Dr. R. Kavitha to Lab Batch B2",
    courseCode: "AITD04",
    courseOrGroup: "II IT - B",
    status: "Mapped",
    statusVariant: "success",
  },
  {
    time: "09:48 AM",
    module: "Groups",
    moduleVariant: "neutral",
    activity: "Updated roster strength for Sem V section",
    courseOrGroup: "III CSM - A (60 Students)",
    status: "Updated",
    statusVariant: "success",
  },
  {
    time: "09:20 AM",
    module: "Course Reg",
    moduleVariant: "warning",
    activity: "New open elective slot opened for enrollment",
    courseCode: "AECD19",
    courseOrGroup: "Embedded Systems",
    status: "Open",
    statusVariant: "warning",
  },
  {
    time: "08:55 AM",
    module: "Users",
    moduleVariant: "primary",
    activity: "Bulk imported 120 first-year student accounts",
    courseOrGroup: "B.Tech I Year · 2026 Batch",
    status: "Completed",
    statusVariant: "success",
  },
];

export const INITIAL_COURSES: Course[] = [
  {
    code: "ACSD08",
    title: "Design & Analysis of Algorithms",
    regulation: "Regulation BT23",
    dept: "CSE",
    sem: "Sem V",
    credits: "4.0",
    type: "Core",
    enrolled: 176,
    capacity: 180,
    status: "Active",
  },
  {
    code: "AITD04",
    title: "Operating Systems",
    regulation: "Regulation BT23",
    dept: "IT",
    sem: "Sem IV",
    credits: "3.0",
    type: "Core",
    enrolled: 118,
    capacity: 120,
    status: "Active",
  },
  {
    code: "ACSD14",
    title: "Database Management Systems Lab",
    regulation: "BuildIT Practical",
    dept: "CSE",
    sem: "Sem IV",
    credits: "1.5",
    type: "Lab",
    enrolled: 120,
    capacity: 120,
    status: "Closed",
  },
  {
    code: "ACMD07",
    title: "Machine Learning Foundations",
    regulation: "Regulation BT23",
    dept: "CSM",
    sem: "Sem V",
    credits: "4.0",
    type: "Core",
    enrolled: 108,
    capacity: 120,
    status: "Active",
  },
  {
    code: "AECD19",
    title: "Embedded Systems & IoT",
    regulation: "Open Elective II",
    dept: "ECE",
    sem: "Sem VI",
    credits: "3.0",
    type: "Elective",
    enrolled: 42,
    capacity: 60,
    status: "Open",
  },
];

export const INITIAL_MAPPINGS: CourseMapping[] = [
  {
    id: "MAP-401",
    courseCode: "ACSD08",
    courseTitle: "Design & Analysis of Algorithms",
    facultyName: "Prof. K. Srinivas Rao",
    facultyInitials: "KR",
    facultyDept: "CSE Department",
    group: "III CSE - A",
    weeklyHours: "4 hrs",
    room: "Room 3204",
    status: "Mapped",
  },
  {
    id: "MAP-402",
    courseCode: "AITD04",
    courseTitle: "Operating Systems",
    facultyName: "Dr. R. Kavitha",
    facultyInitials: "RK",
    facultyDept: "IT Department",
    avatarColor: "#7c3aed",
    group: "II IT - B",
    weeklyHours: "3 hrs",
    room: "Room 2108",
    status: "Mapped",
  },
  {
    id: "MAP-403",
    courseCode: "ACSD14",
    courseTitle: "DBMS Lab (Batch B2)",
    facultyName: "Prof. P. Sunitha",
    facultyInitials: "PS",
    facultyDept: "CSE Department",
    avatarColor: "#059669",
    group: "II CSE - B",
    weeklyHours: "3 hrs",
    room: "BuildIT Lab-402",
    status: "Slot Review",
  },
  {
    id: "MAP-404",
    courseCode: "ACMD07",
    courseTitle: "Machine Learning Foundations",
    facultyName: "Dr. M. Vikram Reddy",
    facultyInitials: "VR",
    facultyDept: "CSM Department",
    avatarColor: "#e11d48",
    group: "III CSM - A",
    weeklyHours: "4 hrs",
    room: "Room 4301",
    status: "Mapped",
  },
];

export const PORTAL_USERS: PortalUser[] = [
  {
    id: "ADM-001",
    name: "Dev",
    email: "dev@iare.ac.in",
    initials: "D",
    role: "Admin",
    department: "Platform Ops",
    group: "—",
    status: "Active",
  },
  {
    id: "FAC-1042",
    name: "Prof. K. Srinivas Rao",
    email: "k.srinivas@iare.ac.in",
    initials: "KR",
    avatarColor: "#7c3aed",
    role: "Faculty",
    department: "CSE",
    group: "III CSE - A, B",
    status: "Active",
  },
  {
    id: "FAC-1089",
    name: "Dr. R. Kavitha",
    email: "r.kavitha@iare.ac.in",
    initials: "RK",
    avatarColor: "#059669",
    role: "Faculty",
    department: "IT",
    group: "II IT - A, B",
    status: "Active",
  },
  {
    id: "23951A0512",
    name: "Aarav Kulkarni",
    email: "23951a0512@iare.ac.in",
    initials: "AK",
    avatarColor: "#2563eb",
    role: "Student",
    department: "CSE",
    group: "III CSE - A",
    status: "Active",
  },
  {
    id: "23951A0548",
    name: "Sneha Nair",
    email: "23951a0548@iare.ac.in",
    initials: "SN",
    avatarColor: "#e11d48",
    role: "Student",
    department: "CSE",
    group: "III CSE - A",
    status: "Inactive",
  },
];

export const STUDENT_GROUPS: StudentGroup[] = [
  {
    name: "III CSE - A",
    mentor: "Prof. K. Srinivas Rao",
    status: "Active",
    enrolled: 60,
    capacity: 60,
    coursesMapped: 6,
    avgAttendance: 89.2,
    labBatches: "B1 · B2",
  },
  {
    name: "III CSE - B",
    mentor: "Prof. P. Sunitha",
    status: "Active",
    enrolled: 59,
    capacity: 60,
    coursesMapped: 6,
    avgAttendance: 84.5,
    labBatches: "B1 · B2",
  },
  {
    name: "II IT - A",
    mentor: "Dr. R. Kavitha",
    status: "Active",
    enrolled: 58,
    capacity: 60,
    coursesMapped: 5,
    avgAttendance: 91.0,
    labBatches: "B1 · B2",
  },
  {
    name: "III CSM - A",
    mentor: "Dr. M. Vikram Reddy",
    status: "Active",
    enrolled: 60,
    capacity: 60,
    coursesMapped: 6,
    avgAttendance: 84.6,
    labBatches: "B1 · B2",
  },
  {
    name: "III ECE - B",
    mentor: "Prof. S. Anitha",
    status: "Review",
    enrolled: 56,
    capacity: 60,
    coursesMapped: 6,
    avgAttendance: 74.2,
    labBatches: "B1 · B2",
  },
  {
    name: "II MECH - A",
    mentor: "Prof. V. Rajesh",
    status: "Shortage",
    enrolled: 54,
    capacity: 60,
    coursesMapped: 5,
    avgAttendance: 71.8,
    labBatches: "B1 · B2",
  },
];

export const ADMIN_ATTENDANCE_LOGS: AttendanceLog[] = [
  {
    id: "LOG-1",
    date: "Dec 29, 2026",
    isoDate: "2026-12-29",
    period: "Period 2 · 10:15 AM",
    courseCode: "ACSD08",
    courseShort: "DAA",
    dept: "CSE",
    group: "III CSE - A",
    faculty: "Prof. K. Srinivas Rao",
    presentCount: 54,
    totalCount: 60,
    percentage: 90.0,
    status: "Submitted",
  },
  {
    id: "LOG-2",
    date: "Dec 29, 2026",
    isoDate: "2026-12-29",
    period: "Period 2 · 10:15 AM",
    courseCode: "AITD04",
    courseShort: "OS",
    dept: "IT",
    group: "II IT - B",
    faculty: "Dr. R. Kavitha",
    presentCount: 52,
    totalCount: 58,
    percentage: 89.6,
    status: "Submitted",
  },
  {
    id: "LOG-3",
    date: "Dec 29, 2026",
    isoDate: "2026-12-29",
    period: "Period 3 · 11:15 AM",
    courseCode: "AMED12",
    courseShort: "Thermo",
    dept: "MECH",
    group: "II MECH - A",
    faculty: "Prof. V. Rajesh",
    presentCount: null,
    totalCount: 54,
    percentage: null,
    status: "Pending",
  },
  {
    id: "LOG-4",
    date: "Dec 29, 2026",
    isoDate: "2026-12-29",
    period: "Period 1 · 09:20 AM",
    courseCode: "AECD19",
    courseShort: "IoT",
    dept: "ECE",
    group: "III ECE - B",
    faculty: "Prof. S. Anitha",
    presentCount: 41,
    totalCount: 56,
    percentage: 73.2,
    status: "Submitted",
  },
  {
    id: "LOG-5",
    date: "Dec 28, 2026",
    isoDate: "2026-12-28",
    period: "Period 4 · 12:10 PM",
    courseCode: "ACSD11",
    courseShort: "SE",
    dept: "CSE",
    group: "III CSE - A",
    faculty: "Prof. M. Lakshmi",
    presentCount: 55,
    totalCount: 60,
    percentage: 91.7,
    status: "Submitted",
  },
  {
    id: "LOG-6",
    date: "Dec 28, 2026",
    isoDate: "2026-12-28",
    period: "Period 2 · 10:15 AM",
    courseCode: "ACMD07",
    courseShort: "ML",
    dept: "CSM",
    group: "III CSM - A",
    faculty: "Dr. M. Vikram Reddy",
    presentCount: 51,
    totalCount: 60,
    percentage: 85.0,
    status: "Submitted",
  },
];

export const ADMIN_SHEETS_BY_LOG_ID: Record<string, AttendanceSheetSummary> = {
  "LOG-1": {
    topic: "Dynamic Programming — Knapsack",
    present: 54,
    absent: 5,
    od: 1,
    students: [
      { index: "01", rollNo: "23951A0501", name: "Aditi Deshmukh", cumulativePct: 94.2, status: "present", remarks: "—" },
      { index: "02", rollNo: "23951A0512", name: "Aarav Kulkarni", cumulativePct: 88.5, status: "present", remarks: "—" },
      { index: "03", rollNo: "23951A0524", name: "Rohan Varma", cumulativePct: 71.4, status: "absent", remarks: "Uninformed" },
      { index: "04", rollNo: "23951A0539", name: "Meghana Reddy", cumulativePct: 86.0, status: "od", remarks: "Hackathon Duty" },
    ],
  },
  "LOG-2": {
    topic: "Process Scheduling — Round Robin",
    present: 52,
    absent: 4,
    od: 2,
    students: [
      { index: "01", rollNo: "24951A1204", name: "Divya Sharma", cumulativePct: 92.6, status: "present", remarks: "—" },
      { index: "02", rollNo: "24951A1215", name: "Siddharth Menon", cumulativePct: 87.3, status: "present", remarks: "—" },
      { index: "03", rollNo: "24951A1228", name: "Keerthi Reddy", cumulativePct: 81.0, status: "od", remarks: "NCC Camp" },
      { index: "04", rollNo: "24951A1241", name: "Pranav Joshi", cumulativePct: 74.1, status: "absent", remarks: "Leave applied" },
    ],
  },
  "LOG-4": {
    topic: "MQTT Broker & Sensor Telemetry",
    present: 41,
    absent: 13,
    od: 2,
    students: [
      { index: "01", rollNo: "23951A0408", name: "Harsha Vardhan", cumulativePct: 78.9, status: "present", remarks: "—" },
      { index: "02", rollNo: "23951A0419", name: "Niharika Rao", cumulativePct: 64.5, status: "absent", remarks: "Shortage alert" },
      { index: "03", rollNo: "23951A0433", name: "Sai Kiran", cumulativePct: 69.2, status: "absent", remarks: "Uninformed" },
      { index: "04", rollNo: "23951A0446", name: "Ananya Verma", cumulativePct: 85.4, status: "od", remarks: "IEEE Workshop" },
    ],
  },
  "LOG-5": {
    topic: "Agile Sprint Planning & Estimation",
    present: 55,
    absent: 4,
    od: 1,
    students: [
      { index: "01", rollNo: "23951A0501", name: "Aditi Deshmukh", cumulativePct: 94.2, status: "present", remarks: "—" },
      { index: "02", rollNo: "23951A0512", name: "Aarav Kulkarni", cumulativePct: 88.5, status: "absent", remarks: "Personal leave" },
      { index: "03", rollNo: "23951A0539", name: "Meghana Reddy", cumulativePct: 86.0, status: "present", remarks: "—" },
      { index: "04", rollNo: "23951A0556", name: "Vikram Teja", cumulativePct: 91.7, status: "od", remarks: "Placement Cell" },
    ],
  },
  "LOG-6": {
    topic: "Regularization & Bias-Variance Tradeoff",
    present: 51,
    absent: 8,
    od: 1,
    students: [
      { index: "01", rollNo: "23951A6603", name: "Ishaan Verma", cumulativePct: 89.0, status: "present", remarks: "—" },
      { index: "02", rollNo: "23951A6617", name: "Nikhil Goud", cumulativePct: 62.5, status: "absent", remarks: "Shortage alert" },
      { index: "03", rollNo: "23951A6629", name: "Pooja Krishnan", cumulativePct: 90.4, status: "present", remarks: "—" },
      { index: "04", rollNo: "23951A6642", name: "Tarun Nayak", cumulativePct: 84.2, status: "od", remarks: "AI Symposium" },
    ],
  },
};

export const FACULTY_SCHEDULE: FacultyScheduleItem[] = [
  {
    time: "09:20–10:10",
    title: "ACSD08 · Design & Analysis of Algorithms",
    location: "III CSE - B · Room 3206",
    status: "Completed",
  },
  {
    time: "10:15–11:05",
    title: "ACSD08 · Design & Analysis of Algorithms",
    location: "III CSE - A · Room 3204",
    status: "Mark Now",
  },
  {
    time: "01:30–03:10",
    title: "ACSD14 · BuildIT Algorithms Lab (B1)",
    location: "III CSE - A · Lab-402",
    status: "Upcoming",
  },
  {
    time: "03:15–04:05",
    title: "ACMD07 · Machine Learning Foundations",
    location: "III CSM - A · Room 4301",
    status: "Upcoming",
  },
];

export const FACULTY_SECTIONS: FacultySectionProgress[] = [
  { section: "III CSE - A", courseCode: "ACSD08", percentage: 89.2, barVariant: "green" },
  { section: "III CSE - B", courseCode: "ACSD08", percentage: 84.5, barVariant: "primary" },
  { section: "II IT - A", courseCode: "AITD04", percentage: 91.0, barVariant: "green" },
  { section: "III CSM - A", courseCode: "ACMD07", percentage: 78.4, barVariant: "amber" },
];

export const FACULTY_FLAGGED_STUDENTS: FlaggedStudent[] = [
  { rollNo: "23951A0524", name: "Rohan Varma", group: "III CSE - A", course: "ACSD08", attendancePct: 71.4, status: "Warning" },
  { rollNo: "23951A0548", name: "Sneha Nair", group: "III CSE - A", course: "ACSD08", attendancePct: 64.2, status: "Shortage" },
  { rollNo: "23951A0591", name: "Karthikeya Rao", group: "III CSE - B", course: "ACSD08", attendancePct: 68.9, status: "Warning" },
  { rollNo: "23951A6617", name: "Nikhil Goud", group: "III CSM - A", course: "ACMD07", attendancePct: 62.5, status: "Shortage" },
];

const FIRST_NAMES = [
  "Aarav", "Aditi", "Akshay", "Ananya", "Anirudh", "Bhavana", "Chaitanya", "Deepika",
  "Devika", "Divya", "Gautam", "Harika", "Harsha", "Ishaan", "Kavya", "Keerthi",
  "Lakshmi", "Manish", "Meghana", "Niharika", "Nikhil", "Pooja", "Pranav", "Priya",
  "Rahul", "Rhea", "Rohan", "Sahithi", "Sai", "Sanjana", "Siddharth", "Sneha",
  "Sravani", "Surya", "Tanvi", "Tarun", "Tejas", "Vaishnavi", "Varun", "Vikram",
];

const LAST_NAMES = [
  "Reddy", "Rao", "Sharma", "Kulkarni", "Varma", "Nair", "Goud", "Menon",
  "Joshi", "Verma", "Krishnan", "Deshmukh", "Patel", "Iyer", "Choudhary", "Naidu",
];

function buildRoster(
  count: number,
  rollFormatter: (num: number) => string,
  overrides: Record<number, Partial<SheetStudent>>,
  absentIndices: Set<number>,
  odIndices: Set<number>
): SheetStudent[] {
  return Array.from({ length: count }, (_, idx) => {
    const num = idx + 1;
    const basePct = Number((76 + ((num * 7) % 21) + ((num * 3) % 10) / 10).toFixed(1));
    const defaultStatus = odIndices.has(num)
      ? "od"
      : absentIndices.has(num)
      ? "absent"
      : "present";
    const override = overrides[num] || {};
    const status = override.status ?? defaultStatus;
    const remarks =
      override.remarks ??
      (status === "absent" ? "Uninformed" : status === "od" ? "Academic Duty" : "—");

    return {
      index: String(num).padStart(2, "0"),
      rollNo: override.rollNo ?? rollFormatter(num),
      name:
        override.name ??
        `${FIRST_NAMES[(num * 3 + idx) % FIRST_NAMES.length]} ${
          LAST_NAMES[(num * 5 + idx) % LAST_NAMES.length]
        }`,
      cumulativePct: override.cumulativePct ?? Math.min(98.5, basePct),
      status,
      remarks,
    };
  });
}

export const FACULTY_GROUP_ROSTERS: Record<string, SheetStudent[]> = {
  "III CSE - A": buildRoster(
    60,
    (num) => `23951A05${String(num).padStart(2, "0")}`,
    {
      1: { rollNo: "23951A0501", name: "Aditi Deshmukh", cumulativePct: 94.2, status: "present", remarks: "—" },
      12: { rollNo: "23951A0512", name: "Aarav Kulkarni", cumulativePct: 88.5, status: "present", remarks: "—" },
      24: { rollNo: "23951A0524", name: "Rohan Varma", cumulativePct: 71.4, status: "absent", remarks: "Uninformed" },
      39: { rollNo: "23951A0539", name: "Meghana Reddy", cumulativePct: 86.0, status: "od", remarks: "Hackathon Duty" },
      48: { rollNo: "23951A0548", name: "Sneha Nair", cumulativePct: 64.2, status: "absent", remarks: "Medical note" },
      56: { rollNo: "23951A0556", name: "Vikram Teja", cumulativePct: 91.7, status: "present", remarks: "—" },
    },
    new Set([15, 24, 33, 48, 52]),
    new Set([39])
  ),
  "III CSE - B": buildRoster(
    59,
    (num) => {
      const code = 60 + num;
      if (code <= 99) return `23951A05${code}`;
      const letter = code < 110 ? "A" : "B";
      return `23951A05${letter}${code % 10}`;
    },
    {
      31: { rollNo: "23951A0591", name: "Karthikeya Rao", cumulativePct: 68.9, status: "absent", remarks: "Shortage alert" },
    },
    new Set([11, 22, 31, 44, 53]),
    new Set([8, 27])
  ),
  "III CSM - A": buildRoster(
    60,
    (num) => `23951A66${String(num).padStart(2, "0")}`,
    {
      3: { rollNo: "23951A6603", name: "Ishaan Verma", cumulativePct: 89.0, status: "present", remarks: "—" },
      17: { rollNo: "23951A6617", name: "Nikhil Goud", cumulativePct: 62.5, status: "absent", remarks: "Shortage alert" },
      29: { rollNo: "23951A6629", name: "Pooja Krishnan", cumulativePct: 90.4, status: "present", remarks: "—" },
      42: { rollNo: "23951A6642", name: "Tarun Nayak", cumulativePct: 84.2, status: "od", remarks: "AI Symposium" },
    },
    new Set([7, 17, 24, 36, 48, 55, 58, 60]),
    new Set([42])
  ),
};

export const FACULTY_MARKING_STUDENTS: SheetStudent[] =
  FACULTY_GROUP_ROSTERS["III CSE - A"];

export const TOPIC_BY_COURSE: Record<string, string> = {
  ACSD08: "Dynamic Programming — 0/1 Knapsack Problem",
  ACSD14: "Shortest Path Algorithms (Dijkstra & Bellman-Ford)",
  ACMD07: "Regularization & Bias-Variance Tradeoff",
};

export const STUDENT_SUBJECTS: StudentSubjectAttendance[] = [
  { code: "ACSD08", name: "Design & Analysis of Algorithms", attended: 36, total: 40, percentage: 90.0, barVariant: "green" },
  { code: "ACSD09", name: "Operating Systems", attended: 32, total: 36, percentage: 88.9, barVariant: "green" },
  { code: "ACSD10", name: "Computer Networks", attended: 30, total: 35, percentage: 85.7, barVariant: "primary" },
  { code: "ACSD11", name: "Software Engineering", attended: 27, total: 33, percentage: 81.8, barVariant: "amber" },
  { code: "ACSD14", name: "BuildIT Algorithms Lab", attended: 34, total: 36, percentage: 94.4, barVariant: "green" },
  { code: "AECD19", name: "Embedded Systems (OE)", attended: 34, total: 38, percentage: 89.5, barVariant: "green" },
];

export const STUDENT_TIMETABLE: StudentTimetableItem[] = [
  { time: "09:20 AM", course: "Computer Networks", meta: "Room 3204 · Dr. V. Ramesh", status: "Present" },
  { time: "10:15 AM", course: "DAA (ACSD08)", meta: "Room 3204 · Prof. K. Srinivas", status: "Present" },
  { time: "11:15 AM", course: "Operating Systems", meta: "Room 3204 · Dr. R. Kavitha", status: "Upcoming" },
  { time: "01:30 PM", course: "BuildIT Algorithms Lab", meta: "Lab-402 · Batch B1", status: "Upcoming" },
];

export const STUDENT_ATTENDANCE_HISTORY: StudentHistoryItem[] = [
  {
    date: "Dec 29, 2026",
    month: "December 2026",
    period: "Period 2 · 10:15 AM",
    courseCode: "ACSD08",
    courseShort: "DAA",
    faculty: "Prof. K. Srinivas Rao",
    topic: "Dynamic Programming — 0/1 Knapsack",
    status: "Present",
  },
  {
    date: "Dec 29, 2026",
    month: "December 2026",
    period: "Period 1 · 09:20 AM",
    courseCode: "ACSD10",
    courseShort: "CN",
    faculty: "Dr. V. Ramesh",
    topic: "TCP Congestion Control",
    status: "Present",
  },
  {
    date: "Dec 28, 2026",
    month: "December 2026",
    period: "Period 4 · 12:10 PM",
    courseCode: "ACSD11",
    courseShort: "SE",
    faculty: "Prof. M. Lakshmi",
    topic: "Agile Sprint Planning",
    status: "Absent",
  },
  {
    date: "Dec 27, 2026",
    month: "December 2026",
    period: "Period 5–6 · Lab",
    courseCode: "ACSD14",
    courseShort: "Lab",
    faculty: "Prof. K. Srinivas Rao",
    topic: "Shortest Path Algorithms (BuildIT)",
    status: "Present",
  },
  {
    date: "Dec 26, 2026",
    month: "December 2026",
    period: "Period 3 · 11:15 AM",
    courseCode: "AECD19",
    courseShort: "IoT",
    faculty: "Prof. S. Anitha",
    topic: "MQTT Protocol Demo",
    status: "On Duty",
  },
  {
    date: "Nov 27, 2026",
    month: "November 2026",
    period: "Period 2 · 10:15 AM",
    courseCode: "ACSD08",
    courseShort: "DAA",
    faculty: "Prof. K. Srinivas Rao",
    topic: "Greedy Algorithms — Huffman Coding",
    status: "Present",
  },
  {
    date: "Nov 24, 2026",
    month: "November 2026",
    period: "Period 3 · 11:15 AM",
    courseCode: "ACSD09",
    courseShort: "OS",
    faculty: "Dr. R. Kavitha",
    topic: "Deadlock Avoidance — Banker's Algorithm",
    status: "Present",
  },
  {
    date: "Nov 19, 2026",
    month: "November 2026",
    period: "Period 1 · 09:20 AM",
    courseCode: "ACSD10",
    courseShort: "CN",
    faculty: "Dr. V. Ramesh",
    topic: "IPv4 Subnetting & CIDR",
    status: "Absent",
  },
  {
    date: "Nov 12, 2026",
    month: "November 2026",
    period: "Period 5–6 · Lab",
    courseCode: "ACSD14",
    courseShort: "Lab",
    faculty: "Prof. K. Srinivas Rao",
    topic: "Minimum Spanning Tree (Kruskal's)",
    status: "Present",
  },
  {
    date: "Oct 29, 2026",
    month: "October 2026",
    period: "Period 4 · 12:10 PM",
    courseCode: "ACSD11",
    courseShort: "SE",
    faculty: "Prof. M. Lakshmi",
    topic: "Use Case & Sequence Diagrams",
    status: "Present",
  },
  {
    date: "Oct 22, 2026",
    month: "October 2026",
    period: "Period 3 · 11:15 AM",
    courseCode: "ACSD09",
    courseShort: "OS",
    faculty: "Dr. R. Kavitha",
    topic: "CPU Scheduling Criteria & FCFS",
    status: "Present",
  },
  {
    date: "Oct 16, 2026",
    month: "October 2026",
    period: "Period 2 · 10:15 AM",
    courseCode: "ACSD08",
    courseShort: "DAA",
    faculty: "Prof. K. Srinivas Rao",
    topic: "Divide & Conquer — Merge Sort",
    status: "On Duty",
  },
  {
    date: "Oct 09, 2026",
    month: "October 2026",
    period: "Period 1 · 09:20 AM",
    courseCode: "AECD19",
    courseShort: "IoT",
    faculty: "Prof. S. Anitha",
    topic: "ESP32 GPIO & PWM Interfacing",
    status: "Absent",
  },
];
