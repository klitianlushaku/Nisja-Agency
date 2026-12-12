let current = 0;

const slides = document.querySelectorAll(".slide");
const dots   = document.querySelectorAll(".dot");

function showSlide(n) {
  slides[current].classList.remove("active");
  dots[current].classList.remove("active");

  current = (n + slides.length) % slides.length;

  slides[current].classList.add("active");
  dots[current].classList.add("active");

  document.getElementById("progressFill").style.width = ((current + 1) / slides.length * 100) + "%";
  document.getElementById("counterCurrent").textContent = current + 1;
}

document.getElementById("btnPrev").onclick = function () { showSlide(current - 1); };
document.getElementById("btnNext").onclick = function () { showSlide(current + 1); };

dots.forEach(function (dot) {
  dot.onclick = function () {
    showSlide(parseInt(dot.getAttribute("data-index")));
  };
});

setInterval(function () { showSlide(current + 1); }, 4000);
