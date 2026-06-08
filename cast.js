// Function to show forecast data (hourly, daily, or weekly)
function showForecast(type) {
    const forecastData = document.getElementById('forecast-data');
    let data = '';

    if (type === 'hourly') {
        data = '<p>Hourly Forecast: 28°C, 29°C, 30°C, 32°C...</p>';
    } else if (type === 'daily') {
        data = '<p>Daily Forecast: Mon 28°C, Tue 29°C, Wed 30°C...</p>';
    } else if (type === 'weekly') {
        data = '<p>Weekly Forecast: Week 1 - 28°C, Week 2 - 30°C...</p>';
    }

    forecastData.innerHTML = data;
}

// Function for activity-based forecast
function activityForecast(activity) {
    const activityForecastData = document.getElementById('activity-forecast-data');
    const photoGallery = document.getElementById('photo-gallery');
    let data = '';
    let photos = '';

    if (activity === 'beach') {
        data = '<p>Perfect beach weather! Sunny, 28°C, light winds.</p>';
        // Add beach photos
        photos = `
            <img src="images/b1.jpeg" alt="Beach 1" style="width:200px; height:auto;">
            <img src="images/b2.jpeg" alt="Beach 2" style="width:200px; height:auto;">
            <img src="images/b3.jpeg" alt="Beach 3" style="width:200px; height:130px;">
        `;
    } else if (activity === 'hiking') {
        data = '<p>Great day for hiking! Cloudy, 24°C, low chance of rain.</p>';
        // Add hiking photos
        photos = `
            <img src="images/h1.webp" alt="Hiking 1">
            <img src="images/h2.jpg" alt="Hiking 2">
            <img src="images/h3.avif" alt="Hiking 3">
        `;
    } else if (activity === 'skiing') {
        data = '<p>Ski conditions are optimal! Snowfall, -5°C.</p>';
        // Add skiing photos
        photos = `
            <img src="images/s1.jpg" alt="Skiing 1">
            <img src="images/s2.jpg" alt="Skiing 2">
            <img src="images/s3.jpeg" alt="Skiing 3">
        `;
    }

    activityForecastData.innerHTML = data;
    photoGallery.innerHTML = photos;
}

// Function to create interactive graphs for temperature and rain
function createGraphs() {
    const tempCtx = document.getElementById('tempChart').getContext('2d');
    const rainCtx = document.getElementById('rainChart').getContext('2d');

    const tempChart = new Chart(tempCtx, {
        type: 'line',
        data: {
            labels: ['12 PM', '1 PM', '2 PM', '3 PM', '4 PM'],
            datasets: [{
                label: 'Temperature (°C)',
                data: [28, 29, 30, 32, 31],
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 2,
                fill: false
            }]
        }
    });

    const rainChart = new Chart(rainCtx, {
        type: 'bar',
        data: {
            labels: ['12 PM', '1 PM', '2 PM', '3 PM', '4 PM'],
            datasets: [{
                label: 'Chance of Rain (%)',
                data: [10, 20, 15, 5, 0],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 2
            }]
        }
    });

activityForecastData.innerHTML = data;
    photoGallery.innerHTML = photos;
}
// Call the function to create graphs on page load
window.onload = function() {
    createGraphs();
};

function showForecast(type) {
    const forecastData = document.getElementById('forecast-data');
    
    if (type === 'hourly') {
        forecastData.innerHTML = `
            <h3>Hourly Forecast</h3>
            <p>10 AM: 25°C, Sunny</p>
            <p>11 AM: 26°C, Sunny</p>
            <p>12 PM: 27°C, Partly Cloudy</p>
            <p>1 PM: 28°C, Sunny</p>`;
    } else if (type === 'daily') {
        forecastData.innerHTML = `
            <h3>Daily Forecast</h3>
            <p>Monday: 28°C, Sunny</p>
            <p>Tuesday: 29°C, Cloudy</p>
            <p>Wednesday: 27°C, Rainy</p>
            <p>Thursday: 26°C, Sunny</p>`;
    } else if (type === 'weekly') {
        forecastData.innerHTML = `
            <h3>Weekly Forecast</h3>
            <p>Week 1: High of 30°C, Low of 18°C</p>
            <p>Week 2: High of 29°C, Low of 17°C</p>
            <p>Week 3: High of 28°C, Low of 16°C</p>
            <p>Week 4: High of 27°C, Low of 15°C</p>`;
    }
}

