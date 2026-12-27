// =====================================================
// CONTACT CONFIG — RISE AND STAR LEGACY FZ-LLC
// =====================================================
const WHATSAPP_NUMBER = "971525827012"; // No + or spaces
const LANDLINE_NUMBER = "072041461";
const DISPLAY_PHONE = "+971525827012";
const CONTACT_EMAIL = "info@risestarlegacy.com";

const SERVICES = [
  {
    name: "Hair Styling & Treatments",
    category: "hair",
    duration: "45–90 mins",
    image: "Hair_Styling_Treatments.jpg",
    description:
      "Blowdry, waves, straightening, deep conditioning, and salon hair treatments at home.",
  },
  {
    name: "Luxury Manicure & Pedicure",
    category: "nails",
    duration: "60–75 mins",
    image: "Luxury_Manicure_Pedicure.jpg",
    description:
      "Classic, gel, and spa mani-pedi using fully sterilized tools and premium polishes.",
  },
  {
    name: "Facials & Advanced Skincare",
    category: "facial",
    duration: "60 mins",
    image: "Facials_Advanced_Skincare.jpg",
    description:
      "Deep cleansing, hydration, and glow facials tailored to your skin type.",
  },
  {
    name: "Henna & Bridal Makeup",
    category: "bridal",
    duration: "90–180 mins",
    image: "Henna_Bridal_Makeup.jpg",
    description:
      "Elegant bridal, party, and event makeup along with detailed henna artistry.",
  },
  {
    name: "Body Massage & Spa",
    category: "spa",
    duration: "60 mins",
    image: "Body_Massage_Spa.jpg",
    description:
      "Relaxing full-body aromatherapy and stress-relief massage in the comfort of your home.",
  },
  {
    name: "Waxing & Threading",
    category: "spa",
    duration: "30–60 mins",
    image: "Waxing_Threading.jpg",
    description:
      "Gentle full-body waxing, eyebrow shaping, and facial threading by female specialists.",
  },
];

const RAK_AREAS = [
  "Al Hamra Village",
  "Mina Al Arab",
  "Al Marjan Island",
  "Al Dhait",
  "Khuzam",
  "Al Nakheel",
  "Julphar",
  "Dafan Al Khor",
];

let selectedArea = RAK_AREAS[0];

// DOM Elements
const servicesGrid = document.getElementById("servicesGrid");
const filterBar = document.getElementById("filterBar");
const areaPills = document.getElementById("areaPills");
const bookingModal = document.getElementById("bookingModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const bookingForm = document.getElementById("bookingForm");
const serviceSelect = document.getElementById("serviceSelect");
const areaSelect = document.getElementById("areaSelect");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// // Init Footer Metadata
// document.getElementById("year").textContent = new Date().getFullYear();
// document.getElementById("displayPhone").innerHTML =
//   `<a href="tel:${LANDLINE_NUMBER}">Landline: ${LANDLINE_NUMBER}</a> • ` +
//   `<a href="tel:${DISPLAY_PHONE}">Mobile: ${DISPLAY_PHONE}</a> • ` +
//   `<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`;

// Render Services
function renderServices(filter = "all") {
  const filtered =
    filter === "all"
      ? SERVICES
      : SERVICES.filter((item) => item.category === filter);

  servicesGrid.innerHTML = filtered
    .map(
      (s) => `
      <article class="service-card">
        <div class="service-media">
          <img
            src="${s.image}"
            alt="${s.name}"
            loading="lazy"
            decoding="async"
            onerror="this.closest('.service-media').classList.add('is-missing'); this.remove();"
          />
        </div>
        <div class="service-body">
          <div>
            <div class="service-cat">${s.category}</div>
            <h3>${s.name}</h3>
            <p>${s.description}</p>
          </div>
          <div class="service-footer">
            <span class="service-duration">${s.duration}</span>
            <button class="btn btn-gold btn-sm" onclick="openBookingModal('${s.name}')">
              Book Now
            </button>
          </div>
        </div>
      </article>
    `,
    )
    .join("");
}

// Render Area Pills & Select Options
function initAreasAndOptions() {
  areaPills.innerHTML = RAK_AREAS.map(
    (area, idx) => `
      <button type="button" class="area-pill ${idx === 0 ? "selected" : ""}" data-area="${area}">
        ${area}
      </button>
    `,
  ).join("");

  serviceSelect.innerHTML = SERVICES.map(
    (s) => `<option value="${s.name}">${s.name}</option>`,
  ).join("");

  areaSelect.innerHTML = RAK_AREAS.map(
    (area) => `<option value="${area}">${area}</option>`,
  ).join("");

  areaPills.addEventListener("click", (e) => {
    const btn = e.target.closest(".area-pill");
    if (!btn) return;
    selectedArea = btn.dataset.area;
    document
      .querySelectorAll(".area-pill")
      .forEach((el) => el.classList.remove("selected"));
    btn.classList.add("selected");
    areaSelect.value = selectedArea;
  });
}

// Filter Buttons
filterBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document
    .querySelectorAll(".filter-btn")
    .forEach((el) => el.classList.remove("active"));
  btn.classList.add("active");
  renderServices(btn.dataset.filter);
});

// Modal Controls
function openBookingModal(preselectedService = "") {
  if (preselectedService) {
    serviceSelect.value = preselectedService;
  }
  areaSelect.value = selectedArea;
  bookingModal.classList.add("open");
  bookingModal.setAttribute("aria-hidden", "false");
}

function closeBookingModal() {
  bookingModal.classList.remove("open");
  bookingModal.setAttribute("aria-hidden", "true");
}

closeModalBtn.addEventListener("click", closeBookingModal);
bookingModal.addEventListener("click", (e) => {
  if (e.target === bookingModal) closeBookingModal();
});

// WhatsApp Booking Submission
bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const service = serviceSelect.value;
  const area = areaSelect.value;
  const date = document.getElementById("bookingDate").value;
  const time = document.getElementById("bookingTime").value;

  const message =
    `Hi Rise and Star Legacy,\n\n` +
    `I'd like to book a home-service appointment in Ras Al Khaimah:\n` +
    `• Name: ${name}\n` +
    `• Service: ${service}\n` +
    `• Area: ${area}\n` +
    `• Preferred Date: ${date}\n` +
    `• Preferred Time: ${time}\n\n` +
    `Please confirm availability.`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener");
  closeBookingModal();
});

// Mobile Menu Toggle
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Scroll Reveal Animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Initialize
initAreasAndOptions();
renderServices();
