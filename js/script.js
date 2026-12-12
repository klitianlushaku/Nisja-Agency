let current = 0;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

if (slides.length > 0) {

  function showSlide(n) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");

    current = (n + slides.length) % slides.length;

    slides[current].classList.add("active");
    dots[current].classList.add("active");

    document.getElementById("progressFill").style.width =
      ((current + 1) / slides.length * 100) + "%";

    document.getElementById("counterCurrent").textContent = current + 1;
  }

  document.getElementById("btnPrev").onclick = function () {
    showSlide(current - 1);
  };

  document.getElementById("btnNext").onclick = function () {
    showSlide(current + 1);
  };

  dots.forEach(function (dot) {
    dot.onclick = function () {
      showSlide(parseInt(dot.getAttribute("data-index")));
    };
  });

  setInterval(function () {
    showSlide(current + 1);
  }, 4000);

}

const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');

if (menuBtn) {
  menuBtn.addEventListener('click', function () {
    menu.classList.toggle('open');
  });
}

const search = document.getElementById('search');

if (search) {
  search.addEventListener('input', function () {
    let found = 0;

    document.querySelectorAll('.flight').forEach(function (flight) {
      const matches = flight.textContent.toLowerCase().includes(search.value.toLowerCase());

      flight.style.display = matches ? 'block' : 'none';

      if (matches) found++;
    });

    document.getElementById('noResults').hidden = found > 0;
  });
}

document.querySelectorAll('.show-password').forEach(function (checkbox) {
  checkbox.addEventListener('change', function () {
    const field = document.getElementById(checkbox.dataset.target);

    field.type = checkbox.checked ? 'text' : 'password';
  });
});

const loginForm = document.getElementById('loginForm');

if (loginForm) {

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const regexFjalekalimi = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

  loginForm.onsubmit = function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const fjalekalimi = document.getElementById("loginPassword").value;

    let valid = true;

    if (!regexEmail.test(email)) {
      document.getElementById("errorLoginEmail").textContent =
        "Formati duhet të jetë: user@domain.com";

      valid = false;
    } else {
      document.getElementById("errorLoginEmail").textContent = "";
    }

    if (!regexFjalekalimi.test(fjalekalimi)) {
      document.getElementById("errorLoginPassword").textContent =
        "Min. 8 karaktere, 1 shkronjë e madhe, 1 numër.";

      valid = false;
    } else {
      document.getElementById("errorLoginPassword").textContent = "";
    }

    if (valid) {
      window.location.href = "fluturimet.html";
    }
  };
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    document.getElementById('contactMessage').textContent =
      'Mesazhi u kontrollua.';
  });
}