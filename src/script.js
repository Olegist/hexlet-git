// Простой интерактив: счётчик кликов по кнопке CTA
(function () {
  const btn = document.getElementById("cta-btn");
  const aboutText = document.getElementById("about-text");
  let clicks = 0;

  btn.addEventListener("click", function () {
    clicks += 1;
    aboutText.textContent =
      clicks === 1
        ? "Вы нажали кнопку 1 раз. Спасибо! Это пример работы JavaScript на странице."
        : "Вы нажали кнопку " + clicks + " раз(а). JavaScript работает!";
    document.getElementById("about").scrollIntoView({ behavior: "smooth" });
  });
})();
