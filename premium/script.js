// Premium interactivity

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form handling with file upload
document.querySelector('#contact form').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    // Simulate sending (in real app, send to server)
    alert('Form submitted with attachment! (Demo - no actual sending)');
});

// Newsletter signup
document.querySelector('#newsletter form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Subscribed to newsletter! (Demo)');
});

// Video portfolio handling
document.querySelectorAll('video').forEach(video => {
    video.addEventListener('loadeddata', () => {
        // Video loaded
    });
});
