document.addEventListener("DOMContentLoaded", function () {
    let createEventForm = document.getElementById("createEventForm");

   // FORM VALIDATION 
    if (createEventForm) {
        createEventForm.addEventListener("submit", function (e) {
            e.preventDefault();

            let title = document.getElementById("eventTitle").value.trim();
            let description = document.getElementById("description").value.trim();
            let startDate = document.getElementById("startDate").value;
            let endDate = document.getElementById("endDate").value;
            let location = document.getElementById("location").value.trim();
            let capacity = document.getElementById("capacity").value.trim();
            let price = document.getElementById("price").value.trim();
            let status = document.getElementById("status").value;

            // EMPTY FIELD CHECK
            if (
                title === "" ||
                description === "" ||
                startDate === "" ||
                endDate === "" ||
                location === "" ||
                capacity === "" ||
                price === "" ||
                status === ""
            ) {
                alert("All fields must be filled (except image).");
                return; // Stop form submission
            }
            // DATE VALIDATION 
            if (new Date(endDate) < new Date(startDate)) {
                alert("End date must be after start date.");
                return;
            }

            alert("New event has been created");
            window.location.href = "event-management.html";
        });
    }
});