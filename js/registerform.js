const regexEmri = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]{3,}$/;
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const regexFjalekalimi = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

document.getElementById("togglePass").onclick = function () {
  const input = document.getElementById("registerPassword");

  if (input.type === "password") {
    input.type = "text";
  } else {
    input.type = "password";
  }
};

document.getElementById("registerForm").onsubmit = function (e) {
  e.preventDefault();

  const emri = document.getElementById("fullName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const fjalekalimi = document.getElementById("registerPassword").value;
  const terms = document.getElementById("terms").checked;

  let valid = true;

  if (!regexEmri.test(emri)) {
    document.getElementById("errorEmri").textContent =
      "Vetëm shkronja, minimum 3 karaktere.";
    valid = false;
  } else {
    document.getElementById("errorEmri").textContent = "";
  }

  if (!regexEmail.test(email)) {
    document.getElementById("errorEmail").textContent =
      "Shkruani një email të vlefshëm.";
    valid = false;
  } else {
    document.getElementById("errorEmail").textContent = "";
  }

  if (!regexFjalekalimi.test(fjalekalimi)) {
    document.getElementById("errorFjalekalimi").textContent =
      "Minimum 8 karaktere, një shkronjë e madhe dhe një numër.";
    valid = false;
  } else {
    document.getElementById("errorFjalekalimi").textContent = "";
  }

  if (!terms) {
    document.getElementById("errorTerms").textContent =
      "Duhet të pranoni kushtet e përdorimit.";
    valid = false;
  } else {
    document.getElementById("errorTerms").textContent = "";
  }

  if (valid) {
    window.location.href = "fluturimet.html";
  }
};