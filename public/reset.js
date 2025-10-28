const newPass = document.getElementById('newPassword');
const confirmPass = document.getElementById('confirmPassword');
const strengthText = document.getElementById('strengthText');
const matchText = document.getElementById('matchText');
const changeBtn = document.getElementById('changeBtn');
const loader = document.querySelector('.loader');
const btnText = document.querySelector('.btn-text');
const toggleNew = document.getElementById('toggleNewPass');
const toggleConfirm = document.getElementById('toggleConfirmPass');

// Password visibility toggle
toggleNew.addEventListener('click', () => {
  const type = newPass.getAttribute('type') === 'password' ? 'text' : 'password';
  newPass.setAttribute('type', type);
  toggleNew.classList.toggle('fa-eye-slash');
});

toggleConfirm.addEventListener('click', () => {
  const type = confirmPass.getAttribute('type') === 'password' ? 'text' : 'password';
  confirmPass.setAttribute('type', type);
  toggleConfirm.classList.toggle('fa-eye-slash');
});

// Password strength checker
newPass.addEventListener('input', () => {
  const value = newPass.value;
  let strength = 0;

  if (value.length >= 8) strength++;
  if (/[A-Z]/.test(value)) strength++;
  if (/[a-z]/.test(value)) strength++;
  if (/[0-9]/.test(value)) strength++;
  if (/[^A-Za-z0-9]/.test(value)) strength++;

  if (strength <= 2) {
    strengthText.textContent = "Weak password";
    strengthText.className = "weak";
  } else if (strength === 3 || strength === 4) {
    strengthText.textContent = "Medium password";
    strengthText.className = "medium";
  } else {
    strengthText.textContent = "Strong password";
    strengthText.className = "strong";
  }
});

// Confirm password match check
confirmPass.addEventListener('input', () => {
  if (confirmPass.value !== newPass.value) {
    matchText.textContent = "Passwords do not match";
  } else {
    matchText.textContent = "";
  }
});

// Button with loading animation
changeBtn.addEventListener('click', () => {
  if (newPass.value === "" || confirmPass.value === "") {
    alert("Please fill all fields.");
    return;
  }

  const valid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(newPass.value);
  if (!valid) {
    alert("Password must meet the required constraints.");
    return;
  }

  if (newPass.value !== confirmPass.value) {
    alert("Passwords do not match.");
    return;
  }

  btnText.style.display = "none";
  loader.style.display = "block";

  setTimeout(() => {
    loader.style.display = "none";
    btnText.style.display = "block";
    alert("Password changed successfully!");
    newPass.value = "";
    confirmPass.value = "";
    strengthText.textContent = "";
  }, 2000);
});
