document.getElementById("resetForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const emailInput = document.getElementById("email");
  const message = document.getElementById("message");
  const submitButton = e.target.querySelector("button[type='submit']");
  const email = emailInput.value.trim();

  message.textContent = "";

  //  loader button
  submitButton.disabled = true;
  submitButton.innerHTML = '<div class="spinner"></div> Sending...';
  
  // the database which contains the email of the users
  const usersDB = ["baffourawuaht@gmail.com", "tedoxaj540@erynka.com", "alex@example.com"];

  if (usersDB.includes(email)) {
    try {
      const response = await fetch("http://localhost:4000/send-confirmation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });

      const result = await response.json();
      if (result.success) {
        message.style.color = "#1f3e93";
        message.textContent = "Confirmation email sent to your Gmail account.";
      } else {
        message.style.color = "red";
        message.textContent = "Error sending email. Try again.";
      }
    } catch (err) {
      message.style.color = "red";
      message.textContent = "Server error. Please try later.";
    }
  } else {
    message.style.color = "red";
    message.textContent = "Email not found in our database.";
  }

 // Restoring the buttton after 2 seconds
  setTimeout(() => {
    submitButton.disabled = false;
    submitButton.innerHTML = "Reset Password";
  }, 2000);

  //shake animation
  emailInput.classList.add("shake");
  setTimeout(() => emailInput.classList.remove("shake"), 500);
});

//document.querySelectorAll(".toggle-password").forEach(icon => {
 // icon.addEventListener("click", () => {
 //   const targetId = icon.getAttribute("data-target");
  //  const input = document.getElementById(targetId);

   // if (input.type === "password") {
   //   input.type = "text";
   //   icon.textContent = "🙈"; 
  //  } else {
   //   input.type = "password";
   //   icon.textContent = "👁️"; 
   // }
//  });
//});

