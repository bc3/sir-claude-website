// Visit and CTA-click measurement, plus the copy button on install commands.
//
// - Every element with data-cta="name" sends a `cta_click` event to the
//   Google Tag Manager dataLayer that the site already loads.
// - GoatCounter (no cookies, no personal data) is loaded as soon as
//   GOATCOUNTER is set to the count URL of the site's GoatCounter account,
//   e.g. 'https://sirclaude.goatcounter.com/count'. It then counts page
//   visits, and CTA clicks as events named "cta-<name>".
(function () {
  var GOATCOUNTER = '';

  if (GOATCOUNTER) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', GOATCOUNTER);
    document.head.appendChild(s);
  }

  function track(name) {
    var page = location.pathname;
    (window.dataLayer = window.dataLayer || []).push({ event: 'cta_click', cta: name, page: page });
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: 'cta-' + name, title: name + ' on ' + page, event: true });
    }
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-cta]');
    if (el) track(el.getAttribute('data-cta'));
  });

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () {
        var label = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = label; }, 1500);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
    });
  });
})();
