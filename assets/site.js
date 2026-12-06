// Track share clicks in GA4
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('.sh');
  if (a && typeof gtag === 'function') gtag('event', 'share', { method: a.getAttribute('data-method'), content_type: 'page', item_id: location.pathname });
});

// Animate bar charts when they scroll into view
(function () {
  var charts = document.querySelectorAll('.chart');
  if (!charts.length) return;
  if (!('IntersectionObserver' in window)) {
    charts.forEach(function (c) { c.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.3 });
  charts.forEach(function (c) { io.observe(c); });
})();

(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.item'));
  if (!items.length) return;

  // Open the question named in the URL hash (e.g. coming back from a detail page)
  function openHash() {
    var id = location.hash.slice(1);
    var el = id && document.getElementById(id);
    if (el && el.tagName === 'DETAILS') { el.open = true; el.scrollIntoView({ block: 'center' }); }
  }
  openHash();
  window.addEventListener('hashchange', openHash);

  var btn = document.getElementById('toggle');
  btn.addEventListener('click', function () {
    var anyClosed = items.some(function (d) { return !d.open && !d.hidden; });
    items.forEach(function (d) { if (!d.hidden) d.open = anyClosed; });
    btn.textContent = anyClosed ? 'Collapse all' : 'Expand all';
  });

  var input = document.getElementById('filter');
  var none = document.getElementById('none');
  input.addEventListener('input', function () {
    var term = input.value.trim().toLowerCase();
    var shown = 0;
    items.forEach(function (d) {
      var match = !term || d.textContent.toLowerCase().indexOf(term) !== -1;
      d.hidden = !match;
      if (match) shown++;
    });
    document.querySelectorAll('.group').forEach(function (g) {
      g.hidden = !g.querySelector('.item:not([hidden])');
    });
    none.hidden = shown !== 0;
  });
})();
