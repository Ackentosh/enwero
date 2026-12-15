/* Drie pijlers: er staat er steeds een open; de bijbehorende ringen groeien erbij.
   Zonder JavaScript staan alle drie de teksten open en zijn alle ringen zichtbaar. */
(function () {
  var knoppen = document.querySelectorAll('[data-pijler]');
  var groepen = document.querySelectorAll('svg[data-groep]');
  if (!knoppen.length) return;
  function zet(open) {
    knoppen.forEach(function (k) {
      var n = +k.getAttribute('data-pijler'), aan = n === open;
      k.setAttribute('aria-expanded', aan ? 'true' : 'false');
      var lijf = document.getElementById(k.getAttribute('aria-controls'));
      if (lijf) lijf.hidden = !aan;
    });
    groepen.forEach(function (g) {
      var n = +g.getAttribute('data-groep'), toon = n <= open, was = !g.hasAttribute('hidden');
      if (toon) g.removeAttribute('hidden'); else g.setAttribute('hidden', '');
      if (toon && !was) { g.classList.remove('ev-groei'); void g.getBoundingClientRect(); g.classList.add('ev-groei'); }
    });
  }
  var nu = 1;
  knoppen.forEach(function (k) {
    k.addEventListener('click', function () { var n = +k.getAttribute('data-pijler'); nu = nu === n ? 0 : n; zet(nu); });
  });
  zet(nu);
})();
