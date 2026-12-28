// Main address: https://yanweisun.com. Visitors who open yanwei-sun.github.io are moved there.
// If their network blocks the .com address, they stay on github.io and see the same site.
(function () {
  if (location.hostname !== 'yanwei-sun.github.io') return;
  var main = 'https://yanweisun.com', stop = new AbortController();
  setTimeout(function () { stop.abort(); }, 2500);
  fetch(main + '/ok.txt', { cache: 'no-store', signal: stop.signal })
    .then(function (r) { return r.ok ? r.text() : ''; })
    .then(function (t) {
      if (t.trim() === 'ok') location.replace(main + location.pathname + location.search + location.hash);
    })
    .catch(function () {});
})();
