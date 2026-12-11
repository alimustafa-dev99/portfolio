
 // Show the current year in the footer.
const currentYear = document.getElementById("current-year");
currentYear.textContent = new Date().getFullYear();

// Check the contact form in the browser.
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        formFeedback.textContent = "Please complete all fields.";
        return;
    }

    formFeedback.textContent =
        "Thanks, "  + ". The form passed the front-end check, but no message was sent. Please use the email link below to contact me.";

    contactForm.reset();
});
