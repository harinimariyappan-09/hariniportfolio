// ===============================
// CUSTOM CURSOR
// ===============================

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});

// ===============================
// TYPING ANIMATION
// ===============================

const typingText = "Aspiring Data Analyst | Web Developer";

let index = 0;

function typeWriter() {

    const typingElement = document.getElementById("typing");

    if (index < typingText.length) {

        typingElement.innerHTML += typingText.charAt(index);

        index++;

        setTimeout(typeWriter, 80);

    }

}

window.onload = typeWriter;

// ===============================
// CERTIFICATE VIEWER
// ===============================

function showCertificate(imagePath) {

    const image = document.getElementById("certificateImage");

    image.style.opacity = "0";

    setTimeout(() => {

        image.src = imagePath;

        image.style.opacity = "1";

    }, 300);

}

// ===============================
// ACTIVE NAVIGATION
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements = document.querySelectorAll(
    ".glass-card, .skill-card, .project-card, .contact-card"
);

function reveal() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            element.classList.add("show");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

// ===============================
// HERO BUTTON EFFECT
// ===============================

const button = document.querySelector(".btn");

if (button) {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "scale(1.1)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "scale(1)";

    });

}

// ===============================
// FLOATING PARTICLES EFFECT
// ===============================

const particles = document.getElementById("particles");

for (let i = 0; i < 40; i++) {

    const particle = document.createElement("span");

    particle.style.left = Math.random() * 100 + "%";

    particle.style.top = Math.random() * 100 + "%";

    particle.style.animationDelay = Math.random() * 10 + "s";

    particles.appendChild(particle);

}

// ===============================
// CERTIFICATE IMAGE LOAD CHECK
// ===============================

const certificateImage = document.getElementById("certificateImage");

if (certificateImage) {

    certificateImage.onerror = function () {

        alert(
            "Certificate image not found. Check image name and path inside the images folder."
        );

    };

}