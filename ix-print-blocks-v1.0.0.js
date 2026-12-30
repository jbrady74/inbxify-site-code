/* ix-print-blocks-v1.0.0.js
   v1.0.0 (30 Dec 2026, Allocator Check Ads S1) THE SEPARATE PRINTED BLOCKS OF A PAGE. Print revenue's own function, moved word for word out of
     quill-print-revenue v1.0.21 so TA Studio can box ads without loading Print revenue.
       IxPrintBlocks.boxes(ink, W, H, ppi) -> [[x, y, w, h], ...] in pixels; ink: 1 where printed; ppi: pixels per inch
   HARDCODING: HC-P-PV-9 the smallest block that can be an ad, 1.2 inches (as Print revenue). */
(function () {
  'use strict';
  if (window.IxPrintBlocks) return;
  var MIN_IN = 1.2;
  function boxes(ink, W, H, ppi) {                                                        // every separate printed block big enough to be an ad, outermost only, in reading order
    var seen = new Uint8Array(W * H), st = new Int32Array(W * H), out = [], min = MIN_IN * ppi;
    for (var i = 0; i < W * H; i++) {
      if (!ink[i] || seen[i]) continue; var n = 0, x0 = W, x1 = 0, y0 = H, y1 = 0; st[n++] = i; seen[i] = 1;
      while (n) { var p = st[--n], x = p % W, y = (p / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { var X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; var q = Y * W + X; if (ink[q] && !seen[q]) { seen[q] = 1; st[n++] = q; } } }
      if (x1 - x0 + 1 >= min && y1 - y0 + 1 >= min) out.push([x0, y0, x1 - x0 + 1, y1 - y0 + 1]);
    }
    out.sort(function (a, b) { return b[2] * b[3] - a[2] * a[3]; }); var keep = [];
    out.forEach(function (b) { if (!keep.some(function (k) { return b[0] >= k[0] - 1 && b[1] >= k[1] - 1 && b[0] + b[2] <= k[0] + k[2] + 1 && b[1] + b[3] <= k[1] + k[3] + 1; })) keep.push(b); });
    return keep.sort(function (a, b) { return Math.abs(a[1] - b[1]) > ppi / 2 ? a[1] - b[1] : a[0] - b[0]; });
  }
  window.IxPrintBlocks = { version: '1.0.0', boxes: boxes };
})();
