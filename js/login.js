document.addEventListener("DOMContentLoaded", function () {
  let loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault(); // Stop native submission

      // Fetch values and format the email
      let email = document
        .getElementById("loginEmail")
        .value.trim()
        .toLowerCase();
      let password = document.getElementById("loginPassword").value.trim();

      if (email === "" || password === "") {
        alert("Please enter both email and password.");
        return;
      }

      // STRICT ADMIN CHECK (Requires both correct Email AND Password)
      if (email === "admin@eventsphere.com" && password === "Admin@123") {
        localStorage.setItem("role", "admin"); // Stamp browser as Admin
        alert("Admin Login Successful! Redirecting to Dashboard...");
        window.location.href = "admin-dashboard.html"; // Send to admin panel
      }
      // Incorrect Admin Password check
      else if (email === "admin@eventsphere.com" && password !== "Admin@123") {
        alert("Incorrect Admin Password. Please try again.");
        return;
      }
      // REGULAR ATTENDEE LOGIN LOGIC
      else {
        localStorage.setItem("role", "user"); // Stamp browser as Regular User
        alert("Login Successful! Welcome to EventSphere.");
        window.location.href = "index.html"; // Send to home page
      }
    });
  }
});
