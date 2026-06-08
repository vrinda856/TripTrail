// Packing suggestions data
const packingData = {
    tropical: [
        "Lightweight clothing",
        "Sunscreen",
        "Swimwear",
        "Sunglasses",
        "Insect repellent",
        "Flip-flops or sandals"
    ],
    arid: [
        "Loose-fitting long-sleeved clothing",
        "Wide-brimmed hat",
        "Sunscreen (SPF 50+)",
        "Light jacket for evenings",
        "Reusable water bottle",
        "Comfortable walking shoes"
    ],
    temperate: [
        "Layered clothing",
        "Waterproof jacket",
        "Comfortable walking shoes",
        "Warm clothing for evenings",
        "Umbrella",
        "Sunscreen (for sunny days)"
    ]
};

// Function to display packing suggestions based on destination type
function showPackingSuggestions(climateType) {
    const suggestionsBox = document.getElementById("suggestions");
    suggestionsBox.style.display = "block";  // Show suggestions box

    let suggestions = `<h3>Packing Suggestions for ${capitalize(climateType)} Climate:</h3><ul>`;
    packingData[climateType].forEach(item => {
        suggestions += `<li>${item}</li>`;
    });
    suggestions += "</ul>";

    suggestionsBox.innerHTML = suggestions;
}

// Capitalize first letter of climate type for better display
function capitalize(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}
