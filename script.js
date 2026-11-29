// Dark mode toggle (remembers your choice)
const toggle = document.getElementById("theme-toggle");

function setTheme(dark) {
    document.body.classList.toggle("dark", dark);
    toggle.textContent = dark ? "☀️" : "🌙";
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}

if (saved === "dark" || (saved === null && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    setTheme(true);
}

toggle.addEventListener("click", () => {
    setTheme(!document.body.classList.contains("dark"));
});

// Contact form
const form = document.querySelector("form");
const message = document.getElementById("form-message");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = form.querySelector('input[name="name"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    const text = form.querySelector("textarea").value.trim();

    if (name === "" || email === "" || text === "") {
        message.textContent = "Please fill in all fields.";
        message.style.color = "red";
        return;
    }

    try {
        const response = await fetch("https://formspree.io/f/xrppljpv", {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" }
        });

        if (response.ok) {
            message.textContent = "Thanks, " + name + "! Your message was sent.";
            message.style.color = "green";
            form.reset();
        } else {
            message.textContent = "Something went wrong. Please try again.";
            message.style.color = "red";
        }
    } catch (error) {
        message.textContent = "Network error. Please try again.";
        message.style.color = "red";
    }
});
// Fade in sections on scroll
const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

revealItems.forEach((item) => observer.observe(item));
// Typing effect
const roles = ["Web Developer", "Frontend Learner", "Problem Solver"];
const typed = document.getElementById("typed");
let roleIndex = 0, charIndex = 0, deleting = false;

function type() {
    const word = roles[roleIndex];
    typed.textContent = word.substring(0, charIndex);

    if (!deleting && charIndex < word.length) {
        charIndex++;
        setTimeout(type, 100);
    } else if (!deleting) {
        deleting = true;
        setTimeout(type, 1500);
    } else if (charIndex > 0) {
        charIndex--;
        setTimeout(type, 50);
    } else {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, 300);
    }
}
type();

// Progress bar, back-to-top, active nav link
const progress = document.getElementById("progress");
const topBtn = document.getElementById("top-btn");
const pageSections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (scrollTop / height) * 100 + "%";

    topBtn.classList.toggle("show", scrollTop > 400);

    let current = "";
    pageSections.forEach((section) => {
        if (scrollTop >= section.offsetTop - 120) {
            current = section.id;
        }
    });
    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
});

topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
// Loading screen
window.addEventListener("load", () => {
    document.getElementById("loader").classList.add("hide");
});

// Animated counters
const counters = document.querySelectorAll(".counter");
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = +el.dataset.target;
        const step = Math.max(1, Math.ceil(target / 40));
        let count = 0;
        const timer = setInterval(() => {
            count += step;
            if (count >= target) {
                count = target;
                clearInterval(timer);
            }
            el.textContent = count;
        }, 40);
        counterObserver.unobserve(el);
    });
}, { threshold: 0.6 });
counters.forEach((c) => counterObserver.observe(c));

// Project filters
const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;
        cards.forEach((card) => {
            const show = filter === "all" || card.dataset.category === filter;
            card.style.display = show ? "" : "none";
        });
    });
});

// Mobile menu
const menuBtn = document.getElementById("menu-btn");
const navList = document.querySelector("nav ul");

menuBtn.addEventListener("click", () => navList.classList.toggle("open"));
navList.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navList.classList.remove("open"));
});

// Cursor glow
const glow = document.getElementById("cursor-glow");
document.addEventListener("mousemove", (e) => {
    glow.style.opacity = 1;
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

// 3D tilt on project cards (desktop only)
if (window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".project-card").forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateX = ((y - rect.height / 2) / rect.height) * -12;
            const rotateY = ((x - rect.width / 2) / rect.width) * 12;

            card.style.transition = "transform 0.1s";
            card.style.transform =
                `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transition = "all 0.5s ease";
            card.style.transform = "";
        });
    });
}
// Copy email
const copyBtn = document.getElementById("copy-email");
const toast = document.getElementById("toast");

copyBtn.addEventListener("click", async () => {
    const email = document.getElementById("email-text").textContent;
    try {
        await navigator.clipboard.writeText(email);
        toast.textContent = "Email copied!";
    } catch (error) {
        toast.textContent = "Couldn't copy. Please copy it manually.";
    }
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
});
// Touch bubbles (phones)
function makeBubble(x, y, big) {
    const bubble = document.createElement("span");
    bubble.className = "touch-bubble";

    const size = big ? 40 + Math.random() * 30 : 12 + Math.random() * 14;
    bubble.style.width = size + "px";
    bubble.style.height = size + "px";
    bubble.style.left = x + "px";
    bubble.style.top = y + "px";
    bubble.style.setProperty("--drift", (Math.random() * 40 - 20) + "px");

    document.body.appendChild(bubble);
    bubble.addEventListener("animationend", () => bubble.remove());
    setTimeout(() => bubble.remove(), 1500);
}

// Tap: one big bubble and a few small ones
document.addEventListener("touchstart", (e) => {
    const touch = e.touches[0];
    makeBubble(touch.clientX, touch.clientY, true);

    for (let i = 0; i < 3; i++) {
        makeBubble(
            touch.clientX + (Math.random() * 40 - 20),
            touch.clientY + (Math.random() * 40 - 20),
            false
        );
    }
}, { passive: true });

// Drag: a light bubble trail
let lastBubble = 0;
document.addEventListener("touchmove", (e) => {
    const now = Date.now();
    if (now - lastBubble < 80) return;
    lastBubble = now;

    const touch = e.touches[0];
    makeBubble(touch.clientX, touch.clientY, false);
}, { passive: true });