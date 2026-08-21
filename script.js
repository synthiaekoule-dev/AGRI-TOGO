

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


const liensMenu = document.querySelectorAll(".nav-links a");

liensMenu.forEach(function (lien) {
    lien.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const nom = document.getElementById("nom").value.trim();
        const email = document.getElementById("email").value.trim();
        const sujet = document.getElementById("sujet").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("form-message");

        
        if (nom === "" || email === "" || sujet === "" || message === "") {

            formMessage.textContent =
                "Veuillez remplir tous les champs.";

            formMessage.className = "error";

            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.textContent =
                "Veuillez entrer une adresse email valide.";

            formMessage.className = "error";

            return;
        }

        formMessage.textContent =
            "Votre message a été envoyé avec succès !";

        formMessage.className = "success";

        // Vider le formulaire
        contactForm.reset();

    });

}
});