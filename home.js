// Function to handle destination search
function searchDestination() {
    const destination = document.getElementById('destination').value;
    if (destination) {
        alert(`Searching for weather in ${destination}...`);
    } else {
        alert('Please enter a destination.');
    }
}

// Function to navigate back
function goBack() {
    window.history.back();
}

// Function to navigate to next page
function goNext() {
    window.location.href = 'forecast.html'; // Link to the next page
}
