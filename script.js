document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent form submission
  let isValid = true;

  // Clear previous errors
  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  document.getElementById("successMessage").textContent = "";

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Name validation
  if (name === "") {
    setError("name", "Name is required");
    isValid = false;
  }

  // Email validation (regex)
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (email === "") {
    setError("email", "Email is required");
    isValid = false;
  } else if (!emailPattern.test(email)) {
    setError("email", "Invalid email format");
    isValid = false;
  }

  // Message validation
  if (message === "") {
    setError("message", "Message cannot be empty");
    isValid = false;
  }

  // Show success message
  if (isValid) {
    document.getElementById("successMessage").textContent = "Form submitted successfully!";
    document.getElementById("contactForm").reset();
  }
});

function setError(id, message) {
  document.getElementById(id).nextElementSibling.textContent = message;
}