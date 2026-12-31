/* Danit, who talks with the visitor: when she may stand on this page, and when she has to be gone.
 *
 * NEW FILE, 2026-12-31. Only the doorkeeper: it asks for her script and makes room for her. Everything else of hers comes from her
 * own folder on this site, https://shir-openu.github.io/real-time-conversational-realistic-avatar/ (privacy.html there says what is kept).
 *
 * WHERE   in the upper right corner of a window that is at least 1200 pixels wide
 * NEVER   while the tour runs (tour.js), which shows her in the same corner
 *
 * Until the visitor presses her button there is only a small picture. No microphone, nothing of her voice.
 */
(function () {
  'use strict';

  var FROM = 'https://shir-openu.github.io/real-time-conversational-realistic-avatar/danit_here_v001.js';
  var WIDE_ENOUGH = 1200;
  var asked = null, wanted = false;

  function bring(address) {
    return new Promise(function (done, failed) {
      var script = document.createElement('script');
      script.src = address;
      script.onload = done;
      script.onerror = failed;
      document.head.appendChild(script);
    });
  }

  /** What the page says about itself: the names of the cards and one line for each, as they are written here. */
  function context() {
    var cards = {};
    document.querySelectorAll('.project-card[data-danit]').forEach(function (e) {
      cards[e.dataset.danit] = e.querySelector('.card-title').textContent.trim() + ': ' + e.querySelector('.card-desc').textContent.trim();
    });
    return { cards: cards };
  }

  /** Her script says how it is with her: 'picture', 'stands' or 'gone'. */
  function heard(state) {
    document.body.classList.toggle('danit-here', wanted && state === 'picture');
    document.body.classList.toggle('danit-stands', wanted && state === 'stands');
  }

  function look() {
    var may = window.innerWidth >= WIDE_ENOUGH && !document.body.classList.contains('intro-on');
    if (may === wanted) return;
    wanted = may;
    if (may) {
      asked = asked || bring(FROM);
      asked.then(function () {
        if (wanted) return window.Danit.load({ side: 'right', edge: 'top', zIndex: 2600, onState: heard, context: context });
      }).catch(function () { heard('gone'); });              // without her the page is as ever
    } else {
      heard('gone');
      if (window.Danit) window.Danit.remove();
      if (document.activeElement && document.activeElement.tagName === 'IFRAME') document.activeElement.blur();
    }
  }

  window.addEventListener('load', function () {
    var soon = function () {                                 // the tour begins 700 ms after the page is there and seen: she does not come for one moment before it
      setTimeout(function () { look(); new MutationObserver(look).observe(document.body, { attributes: true, attributeFilter: ['class'] }); }, 900);
    };
    if (document.hidden) document.addEventListener('visibilitychange', soon, { once: true }); else soon();
  });
})();
