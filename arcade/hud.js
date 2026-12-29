/* 畫面角落的日期、時間、天氣改可愛版（ewen 12-30：日期是小月曆、時鐘是小時鐘、文字串一樣要在）
 * 放在 scenes.js 後面載入，把 SCN.Scene 的 hudText 換掉；scenes.js 本身不用改。
 * 小圖都是 12×12 的像素圖，畫成 2 倍（24px）才會銳利。
 */
(function () {
  'use strict';
  if (!window.SCN || !SCN.Scene) return;
  var WK = '日一二三四五六';
  function pad(n) { return String(n).padStart(2, '0'); }
  var C = { k: '#1b1714', w: '#ffffff', y: '#f4e64b', Y: '#e0a82e', r: '#d2392b', s: '#d9dee6', S: '#b4bcc8', e: '#8d93a0', E: '#5d6270',
    l: '#7fc3f0', b: '#2f6fc0', m: '#f2a7b8', p: '#fff1a8', P: '#e8c860', g: '#ffffff' };

  function newCv() { var c = document.createElement('canvas'); c.width = c.height = 12; c.className = 'hic'; c.setAttribute('aria-hidden', 'true'); return c; }
  function ctx(c) { var x = c.getContext('2d'); x.clearRect(0, 0, 12, 12); return x; }
  function px(x, i, j, col) { if (i < 0 || j < 0 || i > 11 || j > 11) return; x.fillStyle = C[col] || col; x.fillRect(i, j, 1, 1); }
  /* 依形狀填色，再把邊緣描一圈 */
  function shape(x, inside, fill, line) {
    var m = [], i, j;
    for (j = 0; j < 12; j++) { m[j] = []; for (i = 0; i < 12; i++) m[j][i] = !!inside(i + .5, j + .5); }
    for (j = 0; j < 12; j++) for (i = 0; i < 12; i++) if (m[j][i]) {
      var edge = !(m[j - 1] && m[j - 1][i]) || !(m[j + 1] && m[j + 1][i]) || !m[j][i - 1] || !m[j][i + 1];
      px(x, i, j, edge && line ? line : fill);
    }
  }
  function d(a, b, c, e) { return Math.hypot(a - c, b - e); }

  /* 小月曆：紅色頁頭、兩個圈環，中間寫今天幾號（數字用 12px 像素字，跟框線同一種格子） */
  function cal(day) { var e = document.createElement('span'); e.className = 'hcal'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = '<i></i><b></b>'; e.lastChild.textContent = day; return e; }
  /* 小鬧鐘：兩個鈴鐺、兩隻腳，指針照現在時間 */
  function drawClock(c, h, mi) {
    var x = ctx(c);
    px(x, 1, 1, 'Y'); px(x, 2, 1, 'Y'); px(x, 1, 2, 'Y'); px(x, 8, 1, 'Y'); px(x, 9, 1, 'Y'); px(x, 9, 2, 'Y');
    px(x, 2, 11, 'k'); px(x, 8, 11, 'k');
    shape(x, function (a, b) { return d(a, b, 5.5, 6.5) < 4.9; }, 'w', 'k');
    px(x, 5, 3, 'E'); px(x, 8, 6, 'E'); px(x, 5, 9, 'E'); px(x, 2, 6, 'E');
    function hand(len, ang, col) {
      for (var t = .6; t <= len; t += .3) { var i = Math.round(5 + Math.sin(ang) * t), j = Math.round(6 - Math.cos(ang) * t); px(x, i, j, col); }
    }
    hand(3.2, mi / 60 * 2 * Math.PI, 'k');
    hand(2.1, ((h % 12) + mi / 60) / 12 * 2 * Math.PI, 'r');
    px(x, 5, 6, 'r');
  }
  /* 天氣小臉 */
  function face(x, cx, ey, sleepy) {
    if (sleepy) { px(x, cx - 3, ey, 'k'); px(x, cx - 2, ey, 'k'); px(x, cx + 2, ey, 'k'); px(x, cx + 3, ey, 'k'); }
    else { px(x, cx - 2, ey, 'k'); px(x, cx + 2, ey, 'k'); }
    px(x, cx, ey + 1, 'k');
    px(x, cx - 3, ey + 1, 'm'); px(x, cx + 3, ey + 1, 'm');
  }
  function cloudShape(dy) {
    return function (a, b) { b -= dy; return b < 9.6 && (d(a, b, 3.4, 7.2) < 2.7 || d(a, b, 6.4, 5.4) < 3.3 || d(a, b, 9, 7.2) < 2.6 || (b > 6.5 && a > 1.5 && a < 10.6)); };
  }
  function drawWx(c, k, night) {
    var x = ctx(c);
    if (k === 'clear' && !night) {
      [[5, 0], [5, 11], [0, 5], [11, 5], [1, 1], [10, 1], [1, 10], [10, 10]].forEach(function (p) { px(x, p[0] + (p[0] > 5 ? 0 : 0), p[1], 'Y'); });
      px(x, 6, 0, 'Y'); px(x, 6, 11, 'Y'); px(x, 0, 6, 'Y'); px(x, 11, 6, 'Y');
      shape(x, function (a, b) { return d(a, b, 6, 6) < 3.9; }, 'y', 'Y');
      face(x, 6, 5);
      return;
    }
    if (k === 'clear' && night) {
      shape(x, function (a, b) { return d(a, b, 5.5, 6) < 4.6 && d(a, b, 8.4, 4.2) > 3.6; }, 'p', 'P');
      px(x, 2, 6, 'k'); px(x, 3, 6, 'k'); px(x, 2, 7, 'm');
      px(x, 9, 9, 'y'); px(x, 10, 1, 'y'); px(x, 11, 6, 'y');
      return;
    }
    var dy = (k === 'rain' || k === 'storm' || k === 'snow' || k === 'fog') ? -2 : 0;
    if (k === 'part') {
      if (night) shape(x, function (a, b) { return d(a, b, 4, 3.6) < 3.3 && d(a, b, 6, 2.4) > 2.6; }, 'p', 'P');
      else { px(x, 3, 0, 'Y'); px(x, 0, 3, 'Y'); px(x, 0, 0, 'Y'); shape(x, function (a, b) { return d(a, b, 3.6, 3.6) < 2.9; }, 'y', 'Y'); }
      dy = 1;
    }
    var body = k === 'storm' ? 'e' : (k === 'rain' || k === 'snow' || k === 'fog') ? 's' : 'w';
    shape(x, cloudShape(dy), body, k === 'storm' ? 'E' : 'S');
    face(x, 6, 6 + dy, night && k !== 'storm');
    if (k === 'rain') { px(x, 3, 9, 'l'); px(x, 3, 10, 'b'); px(x, 6, 10, 'l'); px(x, 6, 11, 'b'); px(x, 9, 9, 'l'); px(x, 9, 10, 'b'); }
    if (k === 'storm') { px(x, 6, 8, 'y'); px(x, 5, 9, 'y'); px(x, 6, 9, 'y'); px(x, 6, 10, 'y'); px(x, 5, 11, 'y'); px(x, 3, 10, 'l'); px(x, 9, 10, 'l'); }
    if (k === 'snow') { px(x, 3, 10, 'g'); px(x, 6, 11, 'g'); px(x, 9, 10, 'g'); px(x, 2, 11, 'g'); }
    if (k === 'fog') { for (var i = 1; i <= 10; i++) { if (i % 3) px(x, i, 9, 'S'); if ((i + 1) % 3) px(x, i, 11, 'S'); } }
  }

  var css = '' +
    '.scnhud.cute{gap:10px;padding:2px 10px;font-family:"Fusion Pixel 12px Proportional Traditional Chinese","Noto Sans TC",sans-serif;font-weight:400;-webkit-font-smoothing:none;letter-spacing:.02em;font-size:12px;line-height:24px;border-radius:4px}' +
    '.scnhud.cute .hs{display:inline-flex;align-items:center;gap:4px}' +
    '.scnhud.cute .hcal{position:relative;display:inline-block;flex:none;width:24px;height:24px;box-sizing:border-box;background:#fff;border:2px solid #1b1714;box-shadow:2px 2px 0 #8d93a0;margin-top:2px}' +
    '.scnhud.cute .hcal i{position:absolute;left:0;right:0;top:0;height:6px;background:#d2392b}' +
    '.scnhud.cute .hcal::before,.scnhud.cute .hcal::after{content:"";position:absolute;top:-4px;left:3px;width:2px;height:4px;background:#1b1714;z-index:1}.scnhud.cute .hcal::after{left:auto;right:3px}' +
    '.scnhud.cute .hcal b{position:absolute;left:0;right:0;top:6px;font:12px/14px "Fusion Pixel 12px Proportional Traditional Chinese",sans-serif;font-weight:400;color:#1b1714;text-align:center;letter-spacing:0}' +
    '.scnhud.cute canvas.hic{width:24px;height:24px;image-rendering:pixelated;image-rendering:crisp-edges;flex:none}' +
    '#v-title .scnhud.cute,#v-end .scnhud.cute{font-size:var(--pS,18px);padding:3px 12px}' +
    '@media(max-width:480px){#v-title .scnhud.cute,#v-end .scnhud.cute{font-size:12px;gap:8px;padding:2px 8px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  SCN.Scene.prototype.hudText = function (e) {
    var dt = e.d, WX = SCN.WX;
    var date = (dt.getFullYear() - 1911) + '.' + pad(dt.getMonth() + 1) + '.' + pad(dt.getDate()) + '（' + WK[dt.getDay()] + '）';
    var tm = pad(dt.getHours()) + ':' + pad(dt.getMinutes());
    var temp = WX.temp != null ? Math.round(WX.temp) + '°' + (WX.place ? ' ' + WX.place : WX.here ? ' 所在地' : '') : '';
    var night = e.ph === 'night' || e.ph === 'twi';
    var key = date + tm + temp + e.k + night;
    if (this._h === key) return; this._h = key;
    var hud = this.hud; hud.classList.add('cute'); hud.innerHTML = '';
    function seg(cv, text) { var s = document.createElement('span'); s.className = 'hs'; s.appendChild(cv); var t = document.createElement('span'); t.textContent = text; s.appendChild(t); hud.appendChild(s); }
    seg(cal(dt.getDate()), date);
    var c2 = newCv(); drawClock(c2, dt.getHours(), dt.getMinutes()); seg(c2, tm);
    var c3 = newCv(); drawWx(c3, e.k, night);
    if (temp) seg(c3, temp); else { var s = document.createElement('span'); s.className = 'hs'; s.appendChild(c3); hud.appendChild(s); }
    hud.setAttribute('aria-label', '民國' + date + ' ' + tm + (WX.temp != null ? '，' + (WX.place || '你那裡') + ' ' + Math.round(WX.temp) + ' 度' : ''));
  };
  /* 測試用：?wx=rain 之類可以看各種天氣的小圖 */
  var q = new URLSearchParams(location.search).get('wx');
  if (q) { try { SCN.WX.code = { clear: 0, part: 2, cloud: 3, fog: 45, rain: 61, snow: 71, storm: 95 }[q]; SCN.WX.temp = SCN.WX.temp != null ? SCN.WX.temp : 16; SCN.WX.t = Date.now(); } catch (err) {} }
})();
