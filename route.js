let map, directionsService, directionsRenderer;

function initMap() {
    directionsService = new google.maps.DirectionsService();
    directionsRenderer = new google.maps.DirectionsRenderer();

    map = new google.maps.Map(document.getElementById('map'), {
        center: { lat: 37.7749, lng: -122.4194 }, // Default location (San Francisco)
        zoom: 6,
    });

    directionsRenderer.setMap(map);
}

document.getElementById('planRoute').addEventListener('click', function () {
    const start = document.getElementById('start').value;
    const end = document.getElementById('end').value;

    if (start && end) {
        planRoute(start, end);
    } else {
        alert('Please enter both a starting point and a destination.');
    }
});

function planRoute(start, end) {
    const request = {
        origin: start,
        destination: end,
        travelMode: 'DRIVING',
    };

    directionsService.route(request, function (result, status) {
        if (status == 'OK') {
            directionsRenderer.setDirections(result);
            showRouteDetails(result.routes[0].legs[0]);
        } else {
            alert('Could not calculate route. Please try again.');
        }
    });
}

function showRouteDetails(route) {
    const routeDetails = document.getElementById('route-details');
    routeDetails.innerHTML = `
        <p><strong>From:</strong> ${route.start_address}</p>
        <p><strong>To:</strong> ${route.end_address}</p>
        <p><strong>Distance:</strong> ${route.distance.text}</p>
        <p><strong>Duration:</strong> ${route.duration.text}</p>
    `;
}

function loadGoogleMapsScript() {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&callback=initMap`;
    script.defer = true;
    document.head.appendChild(script);
}

window.onload = loadGoogleMapsScript;
