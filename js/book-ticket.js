document.addEventListener("DOMContentLoaded", function () {

    const params = new URLSearchParams(window.location.search);

    const eventName = params.get("event");
    const eventDate = params.get("date");

    let bookingForm = document.getElementById("bookingForm");
    
    // bookingForm
    if (bookingForm) {

        bookingForm.addEventListener("submit", function (e) {

            e.preventDefault();

            let name = document.getElementById("buyerName").value.trim();

            let quantity = document.getElementById("ticketQuantity").value;

            let payment = document.getElementById("paymentMethod").value;

            if (name === "" || payment === "") {

                alert("Please provide your name and payment method");

                return;

            }

            let bookingData = {

                buyerName: name,

                quantity: quantity,

                paymentMethod: payment,

                eventName: eventName,

                eventDate: eventDate,

                bookingReference:
                "EVT-" + Math.floor(10000 + Math.random() * 90000)

            };

            localStorage.setItem(
                "latestBooking",
                JSON.stringify(bookingData)
            );

            window.location.href =
            "booking-confirmation.html";

        });

    }

});