// 1. Navigation Logic
function navigateTo(section) {
    console.log("Navigating to: " + section);
    
    // Visual feedback
    if(section === 'sandart') {
        alert("Welcome to the Sand Art Gallery! (Link to page coming next)");
        // window.location.href = 'sandart.html'; // Uncomment later
    } else if (section === 'events') {
        alert("Welcome to Event Planning! (Link to page coming next)");
        // window.location.href = 'events.html'; // Uncomment later
    }
}

// 2. Mobile Menu Toggle
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li');

burger.addEventListener('click', () => {
    // Toggle Nav
    if (navLinks.style.display === "flex") {
        navLinks.style.display = "none";
    } else {
        navLinks.style.display = "flex";
        navLinks.style.flexDirection = "column";
        navLinks.style.position = "absolute";
        navLinks.style.right = "0px";
        navLinks.style.top = "70px"; // Height of navbar
        navLinks.style.backgroundColor = "white";
        navLinks.style.width = "100%";
        navLinks.style.textAlign = "center";
        navLinks.style.padding = "20px 0";
    }
    
    // Burger Animation
    burger.classList.toggle('toggle');
});

/* --- Lightbox Logic --- */

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("img01");
const captionText = document.getElementById("modal-caption");

function openModal(element) {
    modal.style.display = "block";
    modalImg.src = element.src; // Uses the clicked image source
    // Optional: Set caption based on alt text or sibling element
    captionText.innerHTML = element.alt; 
}

function closeModal() {
    modal.style.display = "none";
}

// Close modal if user clicks outside the image
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

/* --- Contact Form Logic --- */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Stop the form from actually submitting/refreshing
        
        // Here you would usually send data to a server
        // For now, we just show a success message
        
        const name = document.getElementById('name').value;
        alert(`Thank you, ${name}! We have received your message and will contact you shortly at Seabreeze Decors.`);
        
        contactForm.reset(); // Clear the form
    });
}