/* =========================================
   DARK MODE TOGGLE
========================================= */
const modeToggle = document.getElementById("modeToggle");

// Apply saved theme on page load
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

if (modeToggle) {
    modeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        // Save theme to localStorage
        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    });
}

/* =========================================
   HAMBURGER MENU
========================================= */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('#nav-links a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('show'));
    });
}

/* =========================================
   SMOOTH SCROLL
========================================= */
function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}

/* =========================================
   ABOUT SECTION - READ MORE
========================================= */
const moreText = document.getElementById("moreText");
function toggleMore() {
    if (moreText) {
        moreText.style.display = moreText.style.display === "none" ? "block" : "none";
    }
}

/* =========================================
   CONTACT FORM
========================================= */
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("formMessage");

        if (name && email && message) {
            formMessage.style.color = "green";
            formMessage.textContent = `Thank you, ${name}! Your message has been sent.`;
            contactForm.reset();
        } else {
            formMessage.style.color = "red";
            formMessage.textContent = "Please fill in all fields.";
        }
    });
}

/* =========================================
   SECTION ANIMATION ON SCROLL
========================================= */
const sections = document.querySelectorAll("section");

if (sections.length > 0) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.2 });

    sections.forEach(section => sectionObserver.observe(section));
}

/* =========================================
   SKILL BAR ANIMATION
========================================= */
const skillSection = document.querySelector("#skills");

if (skillSection) {
    const skillObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const htmlLevel = document.querySelector(".html-level");
                const cssLevel = document.querySelector(".css-level");
                const jsLevel = document.querySelector(".js-level");

                if (htmlLevel) htmlLevel.style.width = "90%";
                if (cssLevel) cssLevel.style.width = "85%";
                if (jsLevel) jsLevel.style.width = "75%";

                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillObserver.observe(skillSection);
}
