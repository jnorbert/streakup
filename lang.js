// Shows the Polish or English section. Defaults to the browser language; ?lang=pl|en overrides.
(function () {
  document.documentElement.classList.add("js");
  var param = new URLSearchParams(location.search).get("lang");
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = param || saved || ((navigator.language || "en").toLowerCase().indexOf("pl") === 0 ? "pl" : "en");
  function apply(l) {
    document.documentElement.lang = l;
    document.querySelectorAll("[lang-section]").forEach(function (el) {
      el.classList.toggle("active", el.getAttribute("lang-section") === l);
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === l ? "true" : "false");
    });
    document.querySelectorAll("[data-title-" + l + "]").forEach(function (el) {
      document.title = el.getAttribute("data-title-" + l);
    });
  }
  document.addEventListener("DOMContentLoaded", function () {
    apply(lang);
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () {
        try { localStorage.setItem("lang", b.dataset.lang); } catch (e) {}
        apply(b.dataset.lang);
      });
    });
  });
})();
