/* 每日一檔入口條（試玩）
 * 放在頁面看板（.mq）下面，一進來就看到：今天的日期、今天蓋章了沒、最近 7 天的章、再幾格解鎖配件，以及今日話題（隊長說的檔案小知識）。
 * 用法：先載入 files.js，再載入這支：
 *   <script src="../daily/files.js"></script><script src="../daily/badge.js"></script>
 * 進度讀的是每日一檔頁存在瀏覽器裡的紀錄（同一個網站共用），這支只讀不寫。
 */
(function () {
  'use strict';
  var F = window.DAILY_FILES, ORDER = window.DAILY_ORDER, EPOCH = window.DAILY_EPOCH,
      OTD = window.DAILY_ONTHISDAY || {}, HOL = window.DAILY_HOLIDAYS || [];
  if (!F || !ORDER) return;
  var me = document.currentScript && document.currentScript.src;
  var DAILY = me ? new URL('./', me).href : '../daily/';

  var qs = new URLSearchParams(location.search), PD = qs.get('d');
  var PREVIEW = !!(PD && /^\d{4}-\d{2}-\d{2}$/.test(PD));
  function tpe() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
  var TODAY = PREVIEW ? PD : tpe();
  function dnum(s) { var a = s.split('-').map(Number); return Math.round(Date.UTC(a[0], a[1] - 1, a[2]) / 864e5); }
  function dstr(n) { return new Date(n * 864e5).toISOString().slice(0, 10); }
  function md(s) { var a = s.split('-'); return (+a[1]) + '/' + (+a[2]); }
  function holiday(ds) { var m = ds.slice(5); for (var i = 0; i < HOL.length; i++) { var h = HOL[i]; if (h.from.length === 10 ? (ds >= h.from && ds <= h.to) : (m >= h.from && m <= h.to)) return h; } return null; }
  var LOOK = { party: '元旦派對帽', lunar: '新春毛帽', balloon: '兒童節氣球', medal: '國際檔案日獎章', pomelo: '中秋柚子帽' };
  var MS = [{ n: 3, name: '隊徽' }, { n: 7, name: '國家隊帽' }, { n: 14, name: '隊長專屬道具' }];

  var S = { stamps: [] };
  try { S = JSON.parse(localStorage.getItem(PREVIEW ? 'archidaily_preview_v1' : 'archidaily_v1') || 'null') || S; } catch (e) {}
  var st = S.stamps || [], set = {}; st.forEach(function (d) { set[d] = 1; });
  var done = !!set[TODAY], n = st.length, HD = holiday(TODAY), SOL = !!(HD && HD.solemn);
  var otd = OTD[TODAY.slice(5)];

  var css = '' +
    '.dly{text-wrap:pretty;margin:10px 0 0;background:#f8f4e8;border:3px solid #000;border-radius:6px;padding:8px 10px;font:500 15px/1.5 "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;color:#17121f}' +
    '.dly a{color:inherit;text-decoration:none}' +
    '.dly-in{display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:"e h g" "e s g";gap:2px 12px;align-items:center}' +
    '.dly-envw{grid-area:e}.dly-h{grid-area:h;align-self:end}.dly-s{grid-area:s;align-self:start}.dly-go{grid-area:g}' +
    '.dly-envw{display:block;position:relative;width:56px;height:44px}' +
    '.dly-env{display:block;position:relative;width:56px;height:44px;box-sizing:border-box;background:#d8b87a;border:3px solid #17121f;overflow:hidden}' +
    '.dly-env::before{content:"";position:absolute;left:0;right:0;top:0;height:20px;background:#c9a56a;clip-path:polygon(0 0,100% 0,50% 100%)}' +
    '.dly-env b{position:absolute;left:50%;top:50%;transform:translate(-50%,-30%);width:20px;height:20px;border-radius:50%;background:#d2392b;border:2px solid #17121f}' +
    '.dly-dot{position:absolute;right:-7px;top:-7px;width:18px;height:18px;border-radius:50%;background:#d2392b;border:3px solid #fff;box-shadow:0 0 0 2px #17121f;animation:dlyb 1s steps(2) infinite}' +
    '.dly-ok{position:absolute;left:4px;top:-4px;display:grid;place-items:center;box-sizing:border-box;background:#fff;color:#d2392b;font-size:13px;line-height:1.1;text-align:center;border:3px solid #d2392b;border-radius:50%;transform:rotate(-10deg);width:50px;height:50px}' +
    '.dly-t{font:24px/1.15 "Fusion Pixel 12px Proportional Traditional Chinese","Noto Sans TC",sans-serif;-webkit-font-smoothing:none;color:#d2392b;letter-spacing:.04em}' +
    '.dly-t small{font:500 14px/1 "Noto Sans TC",sans-serif;color:#6b6257;margin-left:8px;letter-spacing:0}' +
    '.dly-s{font-size:15px}' +
    '.dly-go{display:inline-flex;align-items:center;min-height:46px;padding:4px 14px;background:#d2392b;color:#fff;border:3px solid #17121f;box-shadow:3px 3px 0 #17121f;font-size:16px;white-space:nowrap}' +
    '.dly-go.done{background:#f4e64b;color:#17121f}' +
    '.dly-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin-top:8px;padding-top:8px;border-top:2px dashed #c9bfa8}' +
    '.dly-wk{display:flex;gap:5px}' +
    '.dly-wk i{font-style:normal;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:12px;border:2px dashed #b9ad95;color:#9a8f7a;background:#fff}' +
    '.dly-wk i.on{border:3px solid #d2392b;color:#d2392b;transform:rotate(-8deg)}' +
    '.dly-wk i.now{border:3px solid #17121f;background:#f4e64b;color:#17121f;animation:dlyb 1s steps(2) infinite}' +
    '.dly-wk i.now.on{background:#fff;border-color:#d2392b;color:#d2392b;animation:none}' +
    '.dly-nx{font-size:14px;color:#3b3328}.dly-nx span{display:block;color:#6b6257}' +
    '.dly-nx b{color:#d2392b;font-weight:500}' +
    '.dly-tag{display:inline-block;background:#d2392b;color:#fff;font-size:12px;padding:0 6px;margin-left:6px;vertical-align:2px}' +
    '.dly.sol .dly-wk i.now{background:#fff;border-color:#5b5b63;color:#3a3a40}.dly.sol .dly-env b{background:#8a8a90}.dly.sol{background:#eeece8}.dly.sol .dly-t{color:#3a3a40}.dly.sol .dly-go{background:#5b5b63}.dly.sol .dly-dot,.dly.sol .dly-wk i.now{animation:none}' +
    '.dly-tp{display:flex;align-items:flex-end;gap:10px;margin-top:8px;padding-top:8px;border-top:2px dashed #c9bfa8}' +
    '.dly-tp img{flex:none;width:56px;height:56px;image-rendering:pixelated}' +
    '.dly-tpb{position:relative;flex:1;min-width:0;background:#fff;border:3px solid #17121f;padding:6px 10px;font-size:15px;line-height:1.6}' +
    '.dly-tpb::before{content:"";position:absolute;left:-12px;bottom:12px;border:6px solid transparent;border-right-color:#17121f;border-right-width:9px}' +
    '.dly-tpb .w{display:inline-block;background:#f4e64b;border:2px solid #17121f;padding:0 6px;font-size:13px;margin-right:6px}' +
    '.dly-tpb .k{display:inline-block;white-space:nowrap;font-size:13px;color:#6b6257}.dly-tpb p{margin:3px 0 1px}.dly-tpb small{display:block;font-size:12px;color:#6b6257}' +
    '@keyframes dlyb{50%{opacity:.35}}' +
    '@media(max-width:560px){.dly-in{grid-template-columns:auto minmax(0,1fr);grid-template-areas:"e h" "s s" "g g";row-gap:6px}.dly-h{align-self:center}.dly-go{justify-content:center}.dly-t{font-size:24px}.dly-wk i{width:28px;height:28px}}' +
    '@media(prefers-reduced-motion:reduce){.dly *{animation:none!important}}';
  var sty = document.createElement('style'); sty.textContent = css; document.head.appendChild(sty);

  var href = DAILY + (PREVIEW ? '?d=' + TODAY : '');
  var first = !n && !done;
  var sub = SOL ? '今天是和平紀念日。<br>今天的檔案，請慢慢看。'
    : done ? '今天已蓋章。<br>明天 00:00 送來下一份。'
    : first ? '每天一份真的國家檔案，<br>答對一題就能蓋章。'
    : '今天的檔案送到了，還沒蓋章。';
  var tag = HD && HD.look && !SOL ? '<span class="dly-tag">' + (LOOK[HD.look] || HD.name) + '</span>' : '';
  if (otd && !SOL) sub += '<br>今天的檔案，和 ' + (+TODAY.slice(0, 4) - otd.y) + ' 年前的今天有關。';

  var wk = '';
  for (var k = 6; k >= 0; k--) {
    var ds = dstr(dnum(TODAY) - k), on = !!set[ds], now = k === 0;
    wk += '<i class="' + (on ? 'on' : '') + (now ? ' now' : '') + '" title="' + md(ds) + (on ? ' 已蓋章' : '') + '">' + (now && !on ? '今' : (+ds.slice(8))) + '</i>';
  }
  var nx = '', next = null;
  for (var j = 0; j < MS.length; j++) if (n < MS[j].n) { next = MS[j]; break; }
  if (next) nx = '借閱章 <b>' + n + '</b> 格，再 <b>' + (next.n - n) + '</b> 格解鎖' + next.name + '。';
  else nx = '借閱章 <b>' + n + '</b> 格，隊長配件都解鎖了。';
  if (next && !SOL) nx += '<span>漏掉一天也不會怎樣，我們會默默等你。</span>';

  /* 今日話題（和每日一檔首頁同一則）：四位隊長輪流說檔案小知識，紀念日換成當天的小知識；228 不放 */
  var TIPS = window.DAILY_TIPS || null, FACTS = window.DAILY_DAY_FACTS || {}, CAPS = ['box1', 'box2', 'box3', 'box4'],
      ROLE = { box1: '徵集隊長', box2: '保存隊長', box3: '修護隊長', box4: '應用隊長' };
  function mod(a, b) { return ((a % b) + b) % b; }
  var tip = null;
  if (TIPS && !SOL) {
    var kk = dnum(TODAY) - dnum(EPOCH), fx = FACTS[TODAY.slice(5)];
    if (fx) tip = { who: fx.who, t: fx.t.replace('{N}', +TODAY.slice(0, 4) - fx.base), src: '資料：' + fx.src, kind: '今天是什麼日子' };
    else { var who = CAPS[mod(kk, 4)], L = TIPS[who] || []; if (L.length) { var x = L[mod(Math.floor(kk / 4), L.length)]; tip = { who: who, t: x[1], src: '出自箱' + '一二三四'.charAt(CAPS.indexOf(who)) + ' ' + x[0] + ' 展板', kind: '檔案小知識' }; } }
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var tipHTML = tip ? '<div class="dly-tp"><img src="' + DAILY + 'img/cap_' + tip.who + '.png" alt="" width="56" height="56">' +
    '<div class="dly-tpb"><span class="w">' + ROLE[tip.who] + '</span><span class="k">今日話題・' + tip.kind + '</span><p>' + esc(tip.t) + '</p><small>' + esc(tip.src) + '</small></div></div>' : '';

  var box = document.createElement('div');
  box.className = 'dly' + (SOL ? ' sol' : '');
  box.setAttribute('role', 'region'); box.setAttribute('aria-label', '每日一檔');
  box.innerHTML =
    '<a class="dly-in" href="' + href + '">' +
      '<span class="dly-envw">' + (done ? '<span class="dly-ok">已<br>蓋章</span>' : '<span class="dly-env"><b></b></span>' + (SOL ? '' : '<span class="dly-dot" aria-hidden="true"></span>')) + '</span>' +
      '<span class="dly-h"><span class="dly-t">今日一檔<small>' + md(TODAY) + '</small></span>' + tag + '</span>' +
      '<span class="dly-s">' + sub + '</span>' +
      '<span class="dly-go' + (done ? ' done' : '') + '">' + (done ? '看我的檔案庫' : first ? '開始收集 ▶' : '領今天的檔案 ▶') + '</span>' +
    '</a>' +
    '<div class="dly-row"><span class="dly-wk" aria-label="最近 7 天的借閱章">' + wk + '</span><span class="dly-nx">' + nx + '</span></div>' + tipHTML;
  if (done) box.querySelector('.dly-in').href = href + '#lib';

  function mount() {
    var mq = document.querySelector('.cab > .mq') || document.querySelector('.mq');
    if (mq && mq.parentNode) mq.parentNode.insertBefore(box, mq.nextSibling);
    else document.body.insertBefore(box, document.body.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
