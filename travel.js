// Sample destinations data with images
const destinationsData = {
    January: {
        places: ['Maldives', 'Thailand', 'Australia'],
        images: ['travel/1.jpeg', 'travel/2.webp', 'travel/3.webp'] // Add your image paths
    },
    February: {
        places: ['Hawaii', 'Dubai', 'Mexico'],
        images: ['travel/4.jpg', 'travel/5.webp', 'travel/6.webp']
    },
    March: {
        places: ['Japan', 'Costa Rica', 'Cuba'],
        images: ['travel/7.webp', 'travel/8.jpg', 'travel/9.jpg']
    },
    April: {
        places: ['Paris', 'Spain', 'Italy'],
        images: ['travel/10.jpg', 'travel/11.avif', 'travel/12.webp']
    },
    May: {
        places: ['Greece', 'Portugal', 'South Africa'],
        images: ['travel/13.avif', 'travel/14.webp', 'travel/15.jpg']
    },
    June: {
        places: ['Bali', 'Vietnam', 'Canada'],
        images: ['travel/16.jpg', 'travel/17.jpg', 'travel/18.jpg']
    },
    July: {
        places: ['Italy', 'Greece', 'Thailand'],
        images: ['travel/12.webp', 'travel/13.avif', 'travel/2.webp']
    },
    August: {
        places: ['California', 'Florida', 'Australia'],
        images: ['travel/19.webp', 'travel/20.jpg', 'travel/3.webp']
    },
    September: {
        places: ['Japan', 'Germany', 'Ireland'],
        images: ['travel/7.webp', 'travel/21.webp', 'travel/22.avif']
    },
    October: {
        places: ['New England', 'Canada', 'Portugal'],
        images: ['travel/23.jpg', 'travel/18.jpg', 'travel/14.webp']
    },
    November: {
        places: ['New Zealand', 'Brazil', 'Australia'],
        images: ['travel/24.webp', 'travel/25.avif', 'travel/3.webp']
    },
    December: {
        places: ['Finland', 'Switzerland', 'Austria'],
        images: ['travel/26.webp', 'travel/27.jpg', 'travel/28.webp']
    }
};

// Function to show suggested destinations based on selected month
function showDestinations(month) {
    const destinationList = document.getElementById('destination-list');
    const imageGallery = document.getElementById('image-gallery');
    
    destinationList.innerHTML = ''; // Clear previous suggestions
    imageGallery.innerHTML = ''; // Clear previous images

    const destinations = destinationsData[month].places;
    const images = destinationsData[month].images;

    destinations.forEach((destination, index) => {
        const card = document.createElement('div');
        card.classList.add('destination-card');
        card.innerHTML = `<h3>${destination}</h3><p>Best month: ${month}</p>`;
        card.onclick = function() {
            showImages(images[index]);
        };
        destinationList.appendChild(card);
    });
}

// Function to show images for the selected destination
function showImages(imageSrc) {
    const imageGallery = document.getElementById('image-gallery');
    imageGallery.innerHTML = ''; // Clear previous images

    const imageDiv = document.createElement('div');
    imageDiv.classList.add('destination-image');
    const img = document.createElement('img');
    img.src = imageSrc;
    img.alt = 'Destination Image';
    
    imageDiv.appendChild(img);
    imageGallery.appendChild(imageDiv);
}

// Function to filter destinations based on weather conditions
function filterDestinations(condition) {
    const monthElements = document.querySelectorAll('.month');

    monthElements.forEach(month => {
        if (month.dataset.weather === condition || condition === '') {
            month.style.display = 'block'; // Show month
        } else {
            month.style.display = 'none'; // Hide month
        }
    });
}
