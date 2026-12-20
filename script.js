// ============================
// 1. TYPING ANIMATION
// ============================

const typingElement = document.getElementById("typing");

const roles = [
    "Full Stack Developer",
    "Tech Enthusiast",
    "Creative Learner",
    "Problem Solver"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent =
        currentRole.substring(0, characterIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && characterIndex === currentRole.length) {

        deleting = true;
        speed = 1500;

    } else if (deleting && characterIndex === 0) {

        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


// ============================
// 2. MOBILE NAVIGATION
// ============================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("show");

});

document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

    });

});


// ============================
// 3. SCROLL REVEAL
// ============================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {

    observer.observe(element);

});


// ============================
// 4. CERTIFICATE POPUP
// ============================

const certificateButtons =
    document.querySelectorAll(".view-certificate");

const certificateModal =
    document.getElementById("certificateModal");

const modalImage =
    document.getElementById("modalImage");

const closeModal =
    document.getElementById("closeModal");


certificateButtons.forEach(button => {

    button.addEventListener("click", () => {

        modalImage.src = button.dataset.image;

        certificateModal.style.display = "flex";

    });

});


function hideCertificate() {

    certificateModal.style.display = "none";

    modalImage.src = "";

}


closeModal.addEventListener("click", hideCertificate);


certificateModal.addEventListener("click", event => {

    if (event.target === certificateModal) {

        hideCertificate();

    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        hideCertificate();

    }

});


// ============================
// 5. CURRENT YEAR
// ============================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ============================
// 6. NAVIGATION ACTIVE EFFECT
// ============================

const sections = document.querySelectorAll("main section[id]");

const navLinks = document.querySelectorAll("#navMenu a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.id;

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active-link");

        }

    });

});