document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("response").textContent =
    "Thank you for contacting SHIFA MEDICATE! We'll get back to you soon.";
});
