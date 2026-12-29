# BuildIT Attendance Portal (Static UI)

Static HTML, CSS, and Vanilla JS frontend modeled after the BuildIT portal theme (Dark & Light mode) with no login required.

## Portals & Pages

### Admin (`/admin`)
- `Dashboard`
- `Course registration`
- `Course Mapping`
- `Users`
- `Groups`
- `Attendance`

### Faculty (`/faculty`)
- `Dashboard`
- `Attendance`

### Student (`/student`)
- `Dashboard`
- `Attendance`

## Features
- BuildIT-themed **Dark Mode** (default) and **Light Mode** toggle persisted in `localStorage`
- Top **Admin | Faculty | Student** route switcher
- Responsive sidebar drawer for smaller screens
- Zero build setup required

## How to Open
1. Open `index.html` directly in your browser, **or**
2. Run a local server from the project folder:
   ```powershell
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000/admin`, `http://localhost:8000/faculty`, or `http://localhost:8000/student`.
