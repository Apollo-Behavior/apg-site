// APG demo site: framework rail tabs + updates filter. No dependencies.
(function () {
  var rail = document.querySelector('.apg-fw__rail');
  if (rail) {
    var tabs = Array.prototype.slice.call(rail.querySelectorAll('[role="tab"]'));
    var panel = document.getElementById('fw-panel');
    var icons = panel.querySelectorAll('[data-step-icon]');
    var texts = panel.querySelectorAll('[data-step-text]');
    function select(i, focus) {
      tabs.forEach(function (t, j) {
        t.setAttribute('aria-selected', j === i ? 'true' : 'false');
        t.tabIndex = j === i ? 0 : -1;
      });
      icons.forEach(function (ic) { ic.hidden = ic.getAttribute('data-step-icon') !== String(i); });
      texts.forEach(function (tx) { tx.hidden = tx.getAttribute('data-step-text') !== String(i); });
      panel.setAttribute('aria-labelledby', tabs[i].id);
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i); });
      t.addEventListener('keydown', function (e) {
        var n = tabs.length, k = e.key;
        if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); select((i + 1) % n, true); }
        else if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); select((i - 1 + n) % n, true); }
        else if (k === 'Home') { e.preventDefault(); select(0, true); }
        else if (k === 'End') { e.preventDefault(); select(n - 1, true); }
      });
    });
  }
  // Meta may load a header without posts. Keep both profile links outside the frame.
  document.querySelectorAll('.apg-fbfeed details').forEach(function (preview) {
    var page = preview.parentElement.querySelector('a[href^="https://www.facebook.com/"]');
    if (!page) return;
    preview.hidden = false;
    preview.addEventListener('toggle', function () {
      var frame = preview.querySelector('iframe');
      if (!preview.open) {
        if (frame) frame.remove();
        return;
      }
      if (frame) return;
      var width = Math.min(500, preview.clientWidth);
      var params = new URLSearchParams({
        href: page.href, tabs: 'timeline', width: width, height: 400,
        small_header: 'false', adapt_container_width: 'true',
        hide_cover: 'true', show_facepile: 'false'
      });
      frame = document.createElement('iframe');
      frame.title = 'Autism Providers of Georgia on Facebook';
      frame.width = width;
      frame.height = 400;
      frame.src = 'https://www.facebook.com/plugins/page.php?' + params;
      preview.appendChild(frame);
    });
  });

  var filters = document.querySelectorAll('[data-filter]');
  if (filters.length) {
    var posts = document.querySelectorAll('[data-kind]');
    var empty = document.querySelector('[data-empty]');
    filters.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter'), shown = 0;
        filters.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        posts.forEach(function (p) {
          var on = f === 'all' || p.getAttribute('data-kind') === f;
          p.hidden = !on; if (on) shown++;
        });
        if (empty) empty.hidden = shown > 0;
      });
    });
  }
})();
