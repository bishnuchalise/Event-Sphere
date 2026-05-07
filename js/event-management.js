document.addEventListener("DOMContentLoaded", function () {
  let editButtons = document.querySelectorAll(".edit-btn");

  editButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      alert("Edit mode activated! (Full editing capabilities will be connected to the database in Assignment 2).");
    });
  });

  let deleteButtons = document.querySelectorAll(".delete-btn");

  deleteButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      let confirmDelete = confirm("Are you sure you want to permanently delete this event?");

      if (confirmDelete) {
        alert("Event deleted successfully! (Database removal will be implemented in Assignment 2).");
      }
    });
  });
});