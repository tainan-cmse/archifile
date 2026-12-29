/* 畫面角落的日期、時間、天氣：維持 scenes.js 原本的樣子（ewen 12-30「改回簡單的原本的日期、時間、溫度、地點」），
 * 只補一件事：用裝置位置查天氣時，溫度後面寫「所在地」（沒給位置的人照舊寫「林口」）。
 * 放在 scenes.js 後面載入；scenes.js 本身不用改。
 */
(function () {
  'use strict';
  if (!window.SCN || !SCN.Scene) return;
  var orig = SCN.Scene.prototype.hudText;
  SCN.Scene.prototype.hudText = function (e) {
    orig.call(this, e);
    var WX = SCN.WX;
    if (WX.temp == null || WX.place || !WX.here) return;
    var spans = this.hud.querySelectorAll('span'), t = spans[spans.length - 1];
    if (t && !/所在地$/.test(t.textContent)) t.textContent += ' 所在地';
  };
})();
