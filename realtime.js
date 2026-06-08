document.getElementById('alert-form').addEventListener('submit', function(event) {
    event.preventDefault();

    // Display a confirmation message when the form is submitted
    document.getElementById('confirmation-message').innerText = 'You have successfully subscribed to alerts for your selected destination!';

    // Clear form fields after submission
    document.getElementById('alert-form').reset();
});

// Initialize Leaflet map
var map = L.map('map').setView([20, 0], 2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

