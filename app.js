(function () {
  var btn = document.querySelector('[data-menu-toggle]');
  var menu = document.querySelector('[data-menu]');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      menu.classList.toggle('open');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') menu.classList.remove('open');
    });
  }

  // Live download counter straight from GitHub's release data.
  var el = document.querySelector('[data-downloads]');
  if (!el) return;
  var pill = el.closest('.dl-count');
  var api = 'https://api.github.com/repos/aurenox-global/focuskey/releases/tags/v1.3.1-pred';
  var shown = false;
  function render(n) {
    el.textContent = n;
    if (pill) pill.hidden = false;
    shown = true;
  }
  try {
    var cached = JSON.parse(localStorage.getItem('fk-dl') || 'null');
    if (cached && Date.now() - cached.t < 600000) render(cached.n);
  } catch (e) {}
  fetch(api).then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
    if (!data || !data.assets) return;
    var n = data.assets.reduce(function (a, b) { return a + (b.download_count || 0); }, 0);
    render(n);
    try { localStorage.setItem('fk-dl', JSON.stringify({ n: n, t: Date.now() })); } catch (e) {}
  }).catch(function () { if (!shown && pill) pill.hidden = true; });
})();
