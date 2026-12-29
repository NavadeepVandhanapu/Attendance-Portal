import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BuildIT — Attendance & Course Portal",
  description: "Academic, course registration, mapping, and attendance portal built with Next.js and TypeScript",
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem("buildit_portal_theme") || "dark";
    document.documentElement.setAttribute("data-theme", saved === "light" ? "light" : "dark");
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
