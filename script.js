
const languageBtn = document.getElementById("languageBtn");

let currentLanguage = "en";

languageBtn.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "ht" : "en";

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-en][data-ht]").forEach((element) => {
    element.textContent = element.dataset[currentLanguage];
  });

  languageBtn.textContent =
    currentLanguage === "en" ? "Kreyòl" : "English";
});
