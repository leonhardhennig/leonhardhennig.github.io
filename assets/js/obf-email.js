// Reassembles e-mail links rendered by layouts/partials/obf-email.html.
(function () {
  const rev = (s) => s.split("").reverse().join("");
  document.querySelectorAll("a.obf-email").forEach((a) => {
    const addr = rev(a.dataset.u) + "@" + rev(a.dataset.d);
    a.href = "mailto:" + addr;
    if (!a.hasAttribute("data-keep-text") && !a.querySelector("svg")) a.textContent = addr;
  });
})();
