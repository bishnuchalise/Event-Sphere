document.addEventListener("DOMContentLoaded", function () {
  // 1. Grab Tab and Form Elements
  let tabAttendee = document.getElementById("tab-attendee");
  let tabOrganizer = document.getElementById("tab-organizer");
  let attendeeForm = document.getElementById("attendeeForm");
  let organizerForm = document.getElementById("organizerForm");

  // 2. Tab Switching Logic
  if (tabAttendee && tabOrganizer) {
    // When Attendee Tab is clicked
    tabAttendee.addEventListener("click", function () {
      tabAttendee.classList.add("active");
      tabOrganizer.classList.remove("active");

      attendeeForm.style.display = "block";
      organizerForm.style.display = "none";
    });

    // When Organizer Tab is clicked
    tabOrganizer.addEventListener("click", function () {
      tabOrganizer.classList.add("active");
      tabAttendee.classList.remove("active");

      organizerForm.style.display = "block";
      attendeeForm.style.display = "none";
    });
  }

  // 3. Reusable Validation Logic for Assignment 1 Requirements
  function validateRegistration(e, nameId, emailId, passId, confId, userType) {
    e.preventDefault(); // Stop native submission

    let name = document.getElementById(nameId).value.trim();
    let email = document.getElementById(emailId).value.trim();
    let pass = document.getElementById(passId).value;
    let conf = document.getElementById(confId).value;

    // Empty check
    if (name === "" || email === "" || pass === "" || conf === "") {
      alert("Please fill out all required fields.");
      return;
    }

    // Assignment 1 Password Policy Check
    let passRe = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{6,}$/;
    if (!passRe.test(pass)) {
      alert(
        "Password must be 6+ chars, with 1 uppercase, 1 lowercase, and 1 special character.",
      );
      return;
    }

    // Match Check
    if (pass !== conf) {
      alert("Passwords do not match. Please try again.");
      return;
    }

    // Success Alert & Redirect
    alert(userType + " Registration Successful! Please login.");
    window.location.href = "login.html"; // Send them to login after registering
  }

  // 4. Attach Validation to Both Forms
  if (attendeeForm) {
    attendeeForm.addEventListener("submit", function (e) {
      validateRegistration(
        e,
        "attName",
        "attEmail",
        "attPass",
        "attConf",
        "Attendee",
      );
    });
  }

  if (organizerForm) {
    organizerForm.addEventListener("submit", function (e) {
      validateRegistration(
        e,
        "orgName",
        "orgEmail",
        "orgPass",
        "orgConf",
        "Organizer",
      );
    });
  }
});
