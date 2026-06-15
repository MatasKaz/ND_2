// Kontaktų formos validacija ir pranešimas
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();

        if (name.length < 3) {
            alert("Prašome įvesti pilną vardą ir pavardę.");
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            alert("Prašome įvesti teisingą el. pašto adresą.");
            return;
        }

        alert("Jūsų žinutė sėkmingai išsiųsta!");
        contactForm.reset();
    });
}

// Mygtukai su įvykiais
const actionButtons = document.querySelectorAll(".action-btn");

actionButtons.forEach(function(button){
    button.addEventListener("click", function(){
        const message = button.getAttribute("data-message");
        if (message) {
            alert(message);
        }
    });
});

// Elementų pasirodymo animacija slenkant
const revealElements = document.querySelectorAll(".reveal");

function showOnScroll() {
    revealElements.forEach(function(element){
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 80) {
            element.classList.add("show");
        }
    });
}

window.addEventListener("scroll", showOnScroll);
window.addEventListener("load", showOnScroll);