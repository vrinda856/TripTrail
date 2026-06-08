// JavaScript to add dynamic behavior or interactivity (optional)
document.addEventListener('DOMContentLoaded', function() {
    console.log("Travel Blog page loaded");

    // Example: Smooth Scroll for 'Read More' Links
    document.querySelectorAll('.read-more').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Reading more about this article is coming soon!');
        });
    });
});
