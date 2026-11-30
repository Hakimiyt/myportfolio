/* ===== Setting ===== */
// Tukar kepada nombor WhatsApp awak: kod negara + nombor, tanpa "+", tanpa jarak/sengkang.
// Contoh: 60123456789  (Malaysia: 60 + nombor tanpa 0 di depan)
const WHATSAPP_NUMBER = "60123456789";

/* ===== Muat header & footer yang dikongsi ===== */
async function loadPart(id, file) {
    const el = document.getElementById(id);
    if (!el) return false;
    try {
        const res = await fetch(file);
        if (!res.ok) throw new Error(res.status + " " + res.statusText);
        el.innerHTML = await res.text();
        return true;
    } catch (err) {
        console.error("Gagal muat " + file + ":", err);
        el.innerHTML =
            '<p class="load-error">Could not load ' + file +
            '. Run the site with a local server (e.g. VS Code Live Server) or deploy it.</p>';
        return false;
    }
}

// "/about.html", "/about" dan "about.html" dianggap sama (Netlify guna pretty URLs)
const pageName = (path) => {
    const last = path.split("/").pop().replace(/\.html$/, "");
    return last === "" ? "index" : last;
};

/* ===== Menu hamburger + tanda halaman semasa ===== */
function initNav() {
    const toggle = document.querySelector(".menu-toggle");
    const links = document.querySelector(".nav-links");
    if (!toggle || !links) return;

    toggle.addEventListener("click", () => {
        const isOpen = links.classList.toggle("active");
        toggle.setAttribute("aria-expanded", String(isOpen));
    });

    const current = pageName(location.pathname);
    links.querySelectorAll("a").forEach((a) => {
        if (pageName(new URL(a.getAttribute("href"), location.href).pathname) === current) {
            a.setAttribute("aria-current", "page");
        }
    });
}

/* ===== Tahun di footer ===== */
function initFooter() {
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
}

/* ===== Borang contact -> WhatsApp (contact.html sahaja) ===== */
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
        if (WHATSAPP_NUMBER === "60123456789") {
            showStatus("WhatsApp number is not set yet. Edit WHATSAPP_NUMBER in script.js.", "error");
            return;
        }

        const lines = ["Hello Amirul,", "", "Name: " + name, "Email: " + email];
        if (subject) lines.push("Subject: " + subject);
        lines.push("", "Project details:", details);

        const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));

        window.open(url, "_blank", "noopener,noreferrer");

        // Pautan sandaran jika pop-up disekat oleh browser
        status.className = "form-status ok";
        status.textContent = "Opening WhatsApp... If nothing happens, ";
        const fallback = document.createElement("a");
        fallback.href = url;
        fallback.target = "_blank";
        fallback.rel = "noopener noreferrer";
        fallback.textContent = "click here";
        status.appendChild(fallback);
        status.appendChild(document.createTextNode("."));
    });
}

/* ===== Mula ===== */
(async () => {
    initContactForm(); // borang sudah ada dalam halaman, tak perlu tunggu fetch

    await Promise.all([
        loadPart("site-header", "header.html"),
        loadPart("site-footer", "footer.html"),
    ]);

    initNav();    // mesti selepas header dimuat
    initFooter(); // mesti selepas footer dimuat
})();
