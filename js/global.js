document.addEventListener("DOMContentLoaded", function () {
  let role = localStorage.getItem("role");

  // Route protection for admin-only pages
  let currentPage = window.location.pathname.split("/").pop();
  let adminOnlyPages = [
    "admin-dashboard.html",
    "create-event.html",
    "event-management.html",
  ];

  if (adminOnlyPages.includes(currentPage) && role !== "admin") {
    alert("Access Denied! You must be an Administrator to view this page.");
    window.location.href = "index.html";
    return;
  }

  // Navigation display logic
  let adminLinks = document.querySelectorAll(".admin-link");
  let navReg = document.getElementById("nav-reg");
  let navLogin = document.getElementById("nav-login");
  let navLogout = document.getElementById("nav-logout");

  if (role === "admin") {
    adminLinks.forEach(function (link) {
      link.style.display = "block";
    });
  }

  if (role === "admin" || role === "user") {
    if (navReg) navReg.style.display = "none";
    if (navLogin) navLogin.style.display = "none";
    if (navLogout) navLogout.style.display = "block";
  }

  // Featured event ticket buttons + carousel Book Tickets button
  let ticketLinks = document.querySelectorAll(".buy-ticket-link, .carousel-book-link");
  ticketLinks.forEach(function (link) {
    if (role === "admin" || role === "user") {
      link.setAttribute("href", "book-ticket.html");
    } else {
      link.setAttribute("href", "register.html");
    }
  });

  // Join EventSphere always goes to registration
  let joinLinks = document.querySelectorAll(".join-link");
  joinLinks.forEach(function (link) {
    link.setAttribute("href", "register.html");
  });

  // Explore Events always goes to events page
  let exploreLinks = document.querySelectorAll(".explore-link");
  exploreLinks.forEach(function (link) {
    link.setAttribute("href", "events.html");
  });

  // Logout logic
  let logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {
      e.preventDefault();
      localStorage.removeItem("role");
      alert("You have been successfully logged out.");
      window.location.href = "index.html";
    });
  }
});