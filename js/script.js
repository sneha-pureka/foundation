// Mobile Navbar

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// Volunteer Form

const form = document.getElementById("volunteerForm");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Thank you for volunteering with She Can Foundation!");

    form.reset();

});