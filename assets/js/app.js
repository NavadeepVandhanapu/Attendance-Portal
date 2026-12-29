(function () {
  var THEME_KEY = "buildit_portal_theme";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var labels = document.querySelectorAll("[data-theme-label]");
    for (var i = 0; i < labels.length; i++) {
      labels[i].textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    }
    var sunIcons = document.querySelectorAll("[data-icon-sun]");
    var moonIcons = document.querySelectorAll("[data-icon-moon]");
    for (var j = 0; j < sunIcons.length; j++) {
      sunIcons[j].style.display = theme === "dark" ? "inline-block" : "none";
    }
    for (var k = 0; k < moonIcons.length; k++) {
      moonIcons[k].style.display = theme === "dark" ? "none" : "inline-block";
    }
  }

  var savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  } catch (e) {
    savedTheme = "dark";
  }
  applyTheme(savedTheme);

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(document.documentElement.getAttribute("data-theme") || "dark");

    var toggleBtn = document.getElementById("themeToggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
        var next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (e) {}
      });
    }

    var menuBtn = document.getElementById("mobileMenuBtn");
    var backdrop = document.getElementById("sidebarBackdrop");
    if (menuBtn) {
      menuBtn.addEventListener("click", function () {
        document.body.classList.toggle("sidebar-open");
      });
    }
    if (backdrop) {
      backdrop.addEventListener("click", function () {
        document.body.classList.remove("sidebar-open");
      });
    }
  });
})();
