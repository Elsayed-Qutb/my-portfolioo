// ================= DYNAMIC YEAR =================
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// ================= SMOOTH SCROLL (فقط index.html) =================
if (location.pathname.endsWith("index.html") || location.pathname === "/") {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return; // لو العنصر مش موجود، تجاهله
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    });
  });
}

// ================= MOBILE NAV TOGGLE =================
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", !isOpen);
    navLinks.classList.toggle("open");
  });
}

// Back Button
const backBtn = document.getElementById("back-btn");
if (backBtn) {
  backBtn.addEventListener("click", () => {
    if (document.referrer && document.referrer !== "") {
      history.back();
    } else {
      window.location.href = "./index.html";
    }
  });
}

// Modal Functions
function openModal(img) {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modal-img");
  const caption = document.getElementById("caption");

  modal.style.display = "block";
  modalImg.src = img.src;
  caption.innerHTML = img.alt;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}
