/* 節慶祝賀：特別的日子，首頁會自動換上應景的祝賀牌和像素裝飾，導覽員卷卷也會先說一句祝賀。
 * 日期一律用臺灣時間判斷，半夜 12 點會自己換；平常日子首頁和原本完全一樣。
 *
 * 要改文字或加節日，改下面這張表就好：
 *   on    日期。'12-31' 是每年都有；'2027-02-06' 是只有那一年（農曆節日要每年補）；from / to 是一段日子。
 *         同一天有好幾條時，用排在前面的那一條，所以指定年份的要放在每年都有的前面。
 *   t     祝賀牌大字；s 第二行；say 卷卷開場多說的那一句。
 *         {Y} 會換成今年（2026）、{N} 換成明年、{A} 換成國家檔案館開館滿幾年。
 *   fx    裝飾：fireworks 煙火、lantern 燈籠、balloon 氣球、moon 月亮、confetti 彩紙；不寫就沒有。
 *   count true 會倒數到隔天的 0 點。
 *   solemn true 是安靜紀念的日子：灰色牌子、沒有裝飾、音樂先關著（可以自己打開），卷卷也不多說。
 *
 * 預覽別天的樣子：網址後面加 ?d=2027-01-01；要看跨年那一刻加 ?d=2026-12-31T23:59:50。
 */
(function () {
  'use strict';
  var LIST = [
    { on: '12-31', name: '年末', t: '{Y} 最後一天', s: '今天也會變成歷史的一頁。謝謝你來闖關！', count: true, fx: 'fireworks',
      say: '今天是 {Y} 年的最後一天！謝謝你把今年的最後一個任務留給國家檔案。' },
    { on: '01-01', name: '元旦', t: '{Y} 新年快樂', s: '新的一年，從找到第一份檔案開始。', fx: 'fireworks',
      say: '{Y} 新年快樂！新的一年，第一個任務就從這裡開始。' }
  ];

  /* ---------- 今天是哪一天（臺灣時間） ---------- */
  var H8 = 8 * 36e5, qs = new URLSearchParams(location.search).get('d') || '', shift = 0;
  (function () {
    var m = /^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}:\d{2}))?$/.exec(qs); if (!m) return;
    var real = Date.now(), tod = (real + H8) % 864e5;
    var want = m[2] ? Date.parse(m[1] + 'T' + m[2] + '+08:00') : Date.parse(m[1] + 'T00:00:00+08:00') + tod;
    if (!isNaN(want)) shift = want - real;
  })();
  function now() { return Date.now() + shift; }
  function iso() { return new Date(now() + H8).toISOString().slice(0, 10); }
  function hit(v, d) { return v && (v.length === 10 ? v === d : v === d.slice(5)); }
  function find(d) {
    for (var i = 0; i < LIST.length; i++) { var h = LIST[i];
      if (hit(h.on, d)) return h;
      if (h.from) { var x = h.from.length === 10 ? d : d.slice(5); if (x >= h.from && x <= h.to) return h; } }
    return null;
  }
  function fill(s) { var y = +iso().slice(0, 4); return String(s || '').replace(/\{Y\}/g, y).replace(/\{N\}/g, y + 1).replace(/\{A\}/g, y - 2025); }

  var host = document.getElementById('v-title'), line = document.getElementById('lineup');
  if (!host || !line) return;

  var css = document.createElement('style');
  css.textContent =
    '#v-title>canvas.festfx{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;z-index:0;pointer-events:none}' +
    '#fest{flex:none;box-sizing:border-box;width:max-content;max-width:min(560px,96%);background:#b3231a;color:#fff;border:4px solid var(--ink);outline:3px solid var(--yellow);outline-offset:-8px;box-shadow:6px 6px 0 var(--ink);padding:14px 26px 13px;display:grid;gap:4px;justify-items:center}' +
    '#fest[hidden]{display:none}' +
    '#fest .ft{font:400 36px/1.15 var(--px);-webkit-font-smoothing:none;color:var(--yellow);letter-spacing:.05em;text-shadow:3px 3px 0 var(--ink)}' +
    '#fest .fs{font:500 17px/1.5 var(--tx);text-wrap:balance}#fest .fs i{font-style:normal;display:inline-block}' +
    '#fest .fc{font:500 15px/1.5 var(--tx);background:var(--ink);padding:1px 10px;margin-top:3px;font-variant-numeric:tabular-nums}' +
    '#fest .fc[hidden]{display:none}' +
    '#fest .fc b{font-weight:700;color:var(--yellow);margin-left:4px}' +
    '#fest.sol{background:#55555c;outline-color:#cfccc4}#fest.sol .ft{color:#fff}' +
    '#v-title.hasfest .press{display:none}' +
    '@media(max-width:640px){#fest{padding:12px 16px 11px;box-shadow:4px 4px 0 var(--ink)}#fest .ft{font-size:28px}#fest .fs{font-size:15px}#fest .fc{font-size:14px}#v-title.hasfest .tiny,#v-title.hasfest .tagline{display:none}}';
  document.head.appendChild(css);

  var box = document.createElement('div'); box.id = 'fest'; box.hidden = true; box.setAttribute('role', 'status');
  box.innerHTML = '<span class="ft"></span><span class="fs"></span><span class="fc" hidden aria-live="off"></span>';
  line.insertAdjacentElement('afterend', box);
  var cv = document.createElement('canvas'); cv.className = 'festfx'; cv.setAttribute('aria-hidden', 'true'); cv.hidden = true;
  host.insertBefore(cv, host.querySelector('.logo')); /* 一定要排在背景（檔案館場景）後面，不然會被蓋住 */

  var cur = null, day = '', hushed = false;
  function pad(n) { return String(n).padStart(2, '0'); }
  /* 一句一句斷行，不會把一句話從中間切開 */
  function sent(el, t) { el.textContent = ''; (t.match(/[^。！？]+[。！？]?/g) || []).forEach(function (x) { var i = document.createElement('i'); i.textContent = x; el.appendChild(i); }); }
  function tick() {
    var d = iso();
    if (d !== day) { day = d; cur = find(d);
      host.classList.toggle('hasfest', !!cur); box.hidden = !cur; cv.hidden = !(cur && cur.fx);
      if (cur) { box.classList.toggle('sol', !!cur.solemn);
        box.querySelector('.ft').textContent = fill(cur.t); sent(box.querySelector('.fs'), fill(cur.s));
        box.querySelector('.fc').hidden = !cur.count;
        if (cur.solemn && !hushed) { hushed = true; var b = document.getElementById('bSnd'); if (b && b.getAttribute('aria-pressed') === 'true') b.click(); } } }
    if (cur && cur.count) { var left = Math.floor((864e5 - (now() + H8) % 864e5) / 1000);
      box.querySelector('.fc').innerHTML = '距離 ' + (+day.slice(0, 4) + 1) + ' 年還有 <b>' + pad(left / 3600 | 0) + ':' + pad((left / 60 | 0) % 60) + ':' + pad(left % 60) + '</b>'; }
  }

  /* ---------- 像素裝飾 ---------- */
  var COL = ['#f4e64b', '#ff6a5a', '#8fe0ff', '#9be08a', '#ffb3d1', '#ffffff'];
  function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  var FX = {
    fireworks: function (c, w, h, g, f) { /* 在天空的幾個位置輪流放 */
      for (var k = 0, K = w < 110 ? 8 : 6; k < K; k++) { var T = 34, a = f + k * 13, n = Math.floor(a / T), p = a % T, s = n * 7 + k * 31;
        var side = (k + n) % 2, x = Math.round(w * (side ? .72 + rnd(s) * .24 : .04 + rnd(s) * .24)), y = Math.round(g * (.1 + rnd(s + 1) * (w < 110 ? .7 : .42))), col = COL[(k + n) % COL.length];
        if (p < 9) { var ry = Math.round(g + (y - g) * (p / 9)); c.fillStyle = '#fff'; c.fillRect(x, ry, 1, 2); c.fillStyle = col; c.fillRect(x, ry + 2, 1, 2); continue; }
        var q = p - 9; if (q > 20) continue; var R = (w < 110 ? 10 : 13) * (1 - Math.pow(1 - Math.min(1, q / 12), 2)), drop = q > 10 ? (q - 10) * .5 : 0;
        for (var j = 0; j < 16; j++) { if (q > 13 && (j + q) % 2) continue; var an = j * Math.PI / 8, r2 = j % 2 ? R : R * .62;
          c.fillStyle = j % 2 ? col : '#fff'; c.fillRect(Math.round(x + Math.cos(an) * r2), Math.round(y + Math.sin(an) * r2 + drop), q < 8 ? 2 : 1, q < 8 ? 2 : 1); }
        if (q < 3) { c.fillStyle = '#fff'; c.fillRect(x - 1, y - 1, 3, 3); } } }
  };
  var f = 20, RM = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function draw() {
    if (!cur || !FX[cur.fx] || document.hidden || host.hidden) return;
    var r = host.getBoundingClientRect(); if (!r.height) return;
    var w = Math.max(40, Math.ceil(r.width / 4)), h = Math.max(40, Math.ceil(r.height / 4));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    var c = cv.getContext('2d'); c.clearRect(0, 0, w, h);
    FX[cur.fx](c, w, h, Math.round((line.getBoundingClientRect().bottom - r.top) / 4), f);
    if (!RM.matches) f++;
  }
  tick(); draw();
  setInterval(tick, 1000); setInterval(draw, 125);
  window.FEST = { list: LIST, find: find, fill: fill, today: iso,
    /* 卷卷開場時多說的祝賀（沒有就是空的） */
    say: function () { tick(); return cur && cur.say && !cur.solemn ? [fill(cur.say)] : []; } };
})();
