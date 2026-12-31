/* The enquiry form validates locally, then prepares the message in WhatsApp. */
(function () {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const status = document.getElementById("formStatus");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const subject = String(data.get("subject") || "General enquiry").trim();
    const message = String(data.get("message") || "").trim();
    const text = `Hello BasketBloom!\n\nMy name is ${name}.\nMy contact number is ${phone}.\nEnquiry: ${subject}\n\n${message}\n\nPlease get back to me. `;

    if (status) status.textContent = "Preparing your WhatsApp enquiry…";
    if (window.BB_UTILS) window.BB_UTILS.openWhatsApp(text);
    if (status) status.textContent = "Your enquiry has been prepared. Complete sending it in WhatsApp if the app opens.";
  });
})();
