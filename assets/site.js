// CTA-click measurement, plus the copy button on install commands.
//
// Analytics run through one path only: Google Tag Manager (GTM-NPSSCPXG),
// which loads GA4 (G-V15WDH52MZ). Every element with data-cta="name" pushes
// a `cta_click` event to the GTM dataLayer with:
//   cta  - the data-cta name, e.g. "x-top", "instagram-head", "install-top"
//   page - location.pathname of the page the click happened on
// GTM forwards it to GA4 once a `cta_click` trigger and GA4 event tag exist.
(function () {
  function track(name) {
    (window.dataLayer = window.dataLayer || []).push({ event: 'cta_click', cta: name, page: location.pathname });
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
