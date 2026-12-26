// Mode clair / mode sombre.
// Par défaut, le site suit le réglage de l'appareil ; un clic sur le bouton
// change de mode, et le choix est retenu d'une page et d'une visite à l'autre.
(function () {
  var racine = document.documentElement;
  var textes = racine.lang === "en"
    ? { clair: "Light mode", sombre: "Dark mode" }
    : { clair: "Mode clair", sombre: "Mode sombre" };

  var theme = null;
  try { theme = localStorage.getItem("theme"); } catch (e) {}
  if (theme !== "clair" && theme !== "sombre") {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "sombre" : "clair";
  }
  racine.setAttribute("data-theme", theme);

  document.addEventListener("DOMContentLoaded", function () {
    var bouton = document.getElementById("theme");
    function autre() { return theme === "sombre" ? "clair" : "sombre"; }
    function afficher() { bouton.textContent = textes[autre()]; }
    bouton.hidden = false;
    afficher();
    bouton.addEventListener("click", function () {
      theme = autre();
      racine.setAttribute("data-theme", theme);
      try { localStorage.setItem("theme", theme); } catch (e) {}
      afficher();
    });
  });
})();
