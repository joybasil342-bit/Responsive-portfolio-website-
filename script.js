let navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        let targetId = link.getAttribute("href");

        let section = document.querySelector(targetId);

        section.scrollIntoView({
            behavior: "smooth"
        });

    });

});



let menuButton = document.getElementById("menu-btn");
let mobileMenu = document.getElementById("mobile-menu");

menuButton.addEventListener("click", function () {

    mobileMenu.classList.toggle("hidden");

});



// Contact Form
let contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    emailjs.sendForm(
        "service_ol137zr",
        "template_0ikthyf",
        this
    )
    .then(function () {

        alert("Message Sent Successfully!");

        contactForm.reset();

    })
    .catch(function (error) {

        alert("Failed to send message!");

        console.log(error);

    });

});