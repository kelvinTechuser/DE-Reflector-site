(function () {
  var filters = document.getElementById('lbFilters');
  var items = document.querySelectorAll('.lb-item');
  if (filters) {
    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-cat]');
      if (!btn) return;
      var cat = btn.getAttribute('data-cat');
      filters.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === btn); });
      items.forEach(function (it) {
        it.hidden = !(cat === 'all' || it.getAttribute('data-cat') === cat);
      });
    });
  }
  var view = document.getElementById('lbView');
  var big = document.getElementById('lbImg');
  var close = document.getElementById('lbClose');
  if (!view || !big) return;
  items.forEach(function (it) {
    it.addEventListener('click', function (e) {
      if (e.target.closest('.lb-add')) return;
      big.src = it.querySelector('img').getAttribute('src');
      view.hidden = false;
      close.focus();
    });
  });
  function hide() { view.hidden = true; big.removeAttribute('src'); }
  close.addEventListener('click', hide);
  view.addEventListener('click', function (e) { if (e.target === view) hide(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !view.hidden) hide(); });
})();