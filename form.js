const form = document.getElementById("contactForm");
const messageDiv = document.getElementById("formMessage");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    messageDiv.textContent = "All fields are required.";
    messageDiv.style.color = "red";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    messageDiv.textContent = "Please enter a valid email.";
    messageDiv.style.color = "red";
    return;
  }

  messageDiv.textContent = "Message sent successfully!";
  messageDiv.style.color = "green";
  form.reset();
});
