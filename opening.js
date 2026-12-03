/* オープニング動画(最初の1回だけ・スキップ可)。動画が使えない場合は何も出さずトップページを表示します。 */
(function () {
  var KEY = 'longeOpeningSeen';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
  try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}

  var portrait = window.innerHeight > window.innerWidth;
  var src = portrait ? 'opening-sp.mp4' : 'opening-pc.mp4';

  var css = document.createElement('style');
  css.textContent =
    '#opening{position:fixed;inset:0;z-index:2147483000;background:#6cd5e8;opacity:1;transition:opacity .5s ease}' +
    '#opening.out{opacity:0;pointer-events:none}' +
    '#opening video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#6cd5e8}' +
    '#opening button{position:absolute;right:max(16px,env(safe-area-inset-right));bottom:max(20px,env(safe-area-inset-bottom));' +
    'background:rgba(0,0,0,.55);color:#fff;border:1px solid rgba(255,255,255,.7);border-radius:999px;padding:12px 22px;' +
    'font-size:16px;font-weight:700;font-family:inherit;cursor:pointer;min-height:44px}' +
    '#opening button:hover,#opening button:focus-visible{background:rgba(0,0,0,.8);outline:3px solid #fff}' +
    'html.opening-lock,html.opening-lock body{overflow:hidden}';
  document.head.appendChild(css);

  var box = document.createElement('div');
  box.id = 'opening';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'オープニング動画');

  var v = document.createElement('video');
  v.muted = true; v.defaultMuted = true; v.autoplay = true; v.playsInline = true;
  v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'auto';
  v.setAttribute('aria-hidden', 'true');
  v.src = src;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = 'スキップ ▶';
  btn.setAttribute('aria-label', 'オープニング動画をスキップしてトップページを見る');

  box.appendChild(v); box.appendChild(btn);
  document.documentElement.appendChild(box);
  document.documentElement.classList.add('opening-lock');
  try { sessionStorage.setItem(KEY, '1'); } catch (e) {}

  var done = false, timer;
  function close() {
    if (done) return; done = true;
    clearTimeout(timer);
    document.removeEventListener('keydown', onKey);
    box.classList.add('out');
    document.documentElement.classList.remove('opening-lock');
    setTimeout(function () { try { v.pause(); } catch (e) {} if (box.parentNode) box.parentNode.removeChild(box); }, 600);
  }
  function onKey(e) { if (e.key === 'Escape' || e.key === 'Esc') close(); }
  btn.addEventListener('click', close);
  document.addEventListener('keydown', onKey);
  v.addEventListener('ended', close);
  v.addEventListener('error', close);
  // 動画が始まらないとき(読み込みが遅い・再生が止められた)は、4秒でトップページを表示
  timer = setTimeout(function () { if (v.currentTime === 0) close(); }, 4000);
  var p = v.play(); if (p && p.catch) p.catch(close);
  setTimeout(function () { try { btn.focus({ preventScroll: true }); } catch (e) {} }, 0);
})();
