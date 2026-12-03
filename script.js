(function () {
  var go = document.getElementById('go');
  var start = document.getElementById('start');
  var scare = document.getElementById('scare');
  var img = document.getElementById('scareImg');
  var snd = document.getElementById('snd');
  var fired = false;

  // Preload image + sound (no playback, no permissions needed)
  var pre = new Image();
  pre.src = img.getAttribute('src');
  if (pre.decode) { pre.decode().catch(function () {}); }
  snd.load();

  function fire(e) {
    if (fired) return;
    fired = true;
    if (e && e.preventDefault) e.preventDefault();
    // Sound must start inside the user's click for iOS/Android
    try {
      snd.currentTime = 0;
      snd.volume = 1;
      var p = snd.play();
      if (p && p.catch) p.catch(function () {});
    } catch (err) {}
    start.style.display = 'none';
    scare.classList.add('on');
    scare.setAttribute('aria-hidden', 'false');
    if (navigator.vibrate) { try { navigator.vibrate([200, 60, 200, 60, 400]); } catch (err) {} }
  }

  go.addEventListener('click', fire);
})();
