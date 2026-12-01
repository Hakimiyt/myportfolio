/* ===== Setting ===== */
const CONTACT_EMAIL = "xhakimiytz@gmail.com";

/* ===== Menu hamburger ===== */
function initMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const links = document.querySelector(".nav-links");
    if (!toggle || !links) return;

    const setOpen = (open) => {
        links.classList.toggle("active", open);
        toggle.setAttribute("aria-expanded", String(open));
    };

    toggle.addEventListener("click", () => setOpen(!links.classList.contains("active")));

    // Tutup menu bila pilih satu bahagian (telefon)
    links.addEventListener("click", (e) => {
        if (e.target.closest("a")) setOpen(false);
    });
}

/* ===== Tandakan bahagian yang sedang dilihat dalam menu ===== */
function initActiveSection() {
    const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    const sections = navLinks
        .map((a) => document.querySelector(a.getAttribute("href")))
        .filter(Boolean);
    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const setActive = (id) => {
        navLinks.forEach((a) => {
            const isActive = a.getAttribute("href") === "#" + id;
            a.classList.toggle("active", isActive);
            if (isActive) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
        });
    };

    // Bahagian yang melintasi garisan tengah skrin dianggap aktif
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActive(entry.target.id);
            });
        },
        { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
}

/* ===== Tahun di footer ===== */
function initYear() {
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
}

/* ===== Animated hero role ===== */
function initRoleAnimation() {
    const role = document.getElementById("animated-role");
    if (!role || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const roles = [
        "Web Developer",
        "Mobile App Developer",
        "UI/UX Designer",
        "PHP Backend Developer",
        "React Native Developer"
    ];
    let roleIndex = 0;
    let characterIndex = roles[roleIndex].length;
    let deleting = true;

    const typeNextCharacter = () => {
        const currentRole = roles[roleIndex];
        characterIndex += deleting ? -1 : 1;
        role.textContent = currentRole.slice(0, characterIndex);

        let delay = deleting ? 45 : 75;
        if (characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 250;
        } else if (characterIndex === currentRole.length) {
            deleting = true;
            delay = 1500;
        }

        window.setTimeout(typeNextCharacter, delay);
    };

    window.setTimeout(typeNextCharacter, 1500);
}

/* ===== Portfolio category filters ===== */
function initPortfolioFilters() {
    const filterGroup = document.querySelector(".portfolio-filters");
    const projects = [...document.querySelectorAll(".project[data-categories]")];
    const status = document.getElementById("portfolio-status");
    if (!filterGroup || projects.length === 0 || !status) return;

    const filters = [...filterGroup.querySelectorAll("[data-filter]")];
    filterGroup.addEventListener("click", (event) => {
        const selectedFilter = event.target.closest("[data-filter]");
        if (!selectedFilter) return;

        const category = selectedFilter.dataset.filter;
        filters.forEach((filter) => {
            const isActive = filter === selectedFilter;
            filter.classList.toggle("is-active", isActive);
            filter.setAttribute("aria-pressed", String(isActive));
        });

        let visibleCount = 0;
        projects.forEach((project) => {
            const categories = project.dataset.categories.split(/\s+/);
            const isVisible = category === "all" || categories.includes(category);
            project.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });

        const categoryName = selectedFilter.textContent.trim();
        status.textContent = category === "all"
            ? `Showing all ${visibleCount} projects.`
            : `Showing ${visibleCount} projects in the ${categoryName} category.`;
    });
}

/* ===== Borang contact -> Email ===== */
function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const status = document.getElementById("form-status");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const showStatus = (message, type) => {
        status.textContent = message;
        status.className = "form-status " + type;
    };

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const data = new FormData(form);
        const name = (data.get("name") || "").trim();
        const email = (data.get("email") || "").trim();
        const subject = (data.get("subject") || "").trim();
        const details = (data.get("details") || "").trim();

        if (name.length < 2) {
            showStatus("Please enter your name.", "error");
            form.elements["name"].focus();
            return;
        }
        if (!emailPattern.test(email)) {
            showStatus("Please enter a valid email address.", "error");
            form.elements["email"].focus();
            return;
        }
        if (details.length < 10) {
            showStatus("Please describe your project (at least 10 characters).", "error");
            form.elements["details"].focus();
            return;
        }
        const lines = ["Hello Sortyxz Amirul,", "", "Name: " + name, "Email: " + email];
        if (subject) lines.push("Subject: " + subject);
        lines.push("", "Project details:", details);

        const mailSubject = subject || "Portfolio Project Enquiry";
        const mailUrl = "mailto:" + CONTACT_EMAIL
            + "?subject=" + encodeURIComponent(mailSubject)
            + "&body=" + encodeURIComponent(lines.join("\n"));

        window.location.href = mailUrl;
        showStatus("Opening your email app...", "ok");
    });
}

/* ===== Mula ===== */
initMenu();
initActiveSection();
initYear();
initRoleAnimation();
initPortfolioFilters();
initContactForm();