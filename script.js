// Toggle nav menu on mobile
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("show");
    navToggle.setAttribute("aria-expanded", open);
  });
}

// Show feedback in a form's message element
function setFeedback(el, text, ok) {
  el.textContent = text;
  el.classList.toggle("ok", ok);
  el.classList.toggle("error", !ok);
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Enquiry form
const enquiryForm = document.getElementById("enquiry-form");
if (enquiryForm) {
  enquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const feedback = document.getElementById("form-feedback");
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !service || !message) {
      setFeedback(feedback, "All fields are required.", false);
      return;
    }
    if (!emailPattern.test(email)) {
      setFeedback(feedback, "Enter a valid email address.", false);
      return;
    }
    setFeedback(feedback, "Thank you! Your enquiry has been submitted.", true);
    enquiryForm.reset();
  });
}

// Contact form
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const feedback = document.getElementById("contact-feedback");
    const name = document.getElementById("cname").value.trim();
    const email = document.getElementById("cemail").value.trim();
    const message = document.getElementById("cmessage").value.trim();

    if (!name || !email || !message) {
      setFeedback(feedback, "Please fill in all fields.", false);
      return;
    }
    if (!emailPattern.test(email)) {
      setFeedback(feedback, "Enter a valid email address.", false);
      return;
    }
    setFeedback(feedback, "Message sent successfully.", true);
    contactForm.reset();
  });
}
