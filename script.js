// IMPORTANT: Replace the two settings below before publishing.
const WHATSAPP_NUMBER = "+919322596749"; // Country code + number, digits only. Example: 919876543210
const ONLINE_PAYMENT_LINK = ""; // Optional: paste your verified UPI/payment link here if you have one.

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
function openWhatsApp(message) {
  if (WHATSAPP_NUMBER.includes("X") || WHATSAPP_NUMBER.length < 10) {
    alert(
      "Please add your WhatsApp number in script.js first. Use country code + number, without + or spaces.",
    );
    return;
  }
  window.open(whatsappUrl(message), "_blank", "noopener");
}

document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    openWhatsApp(
      `Hi LittleCraftland! I'm interested in the ${product}. Please share the price, kit contents, availability and delivery details.`,
    );
  });
});

const mainWhatsApp = document.getElementById("whatsappMain");
const floatingWhatsApp = document.getElementById("whatsappFloat");
[mainWhatsApp, floatingWhatsApp].forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    openWhatsApp(
      "Hi LittleCraftland! I'd like to know more about your DIY plaster painting kits.",
    );
  });
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }),
);

document.querySelectorAll(".filter").forEach((filter) => {
  filter.addEventListener("click", () => {
    document
      .querySelectorAll(".filter")
      .forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    const category = filter.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });
  });
});
document.getElementById("year").textContent = new Date().getFullYear();

// Online payment note:
// This starter site intentionally does not collect card/UPI details.
// For WhatsApp ordering, confirm the order and then send the customer your
// verified UPI QR/payment link manually. Never put bank passwords or OTPs here.
