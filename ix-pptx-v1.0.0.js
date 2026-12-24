// ix-pptx-v1.0.0.js
// ============================================================
// INBXIFY ix series · FILL IN A POWERPOINT IN THE BROWSER
// v1.0.0 (23 Dec 2026, 🪶 QUILL - Proposal Deck S1). First user: quill-decks.
//   A .pptx is a zip of XML. This opens one, changes words on its slides, and zips it again. Every part it does not
//   change is copied byte for byte, so pictures, fonts, notes and layouts are untouched. No library; Chrome 103+.
//     IxPptx.open(arrayBuffer)            -> Promise(deck)
//     deck.fill({ '[Publisher name]': 'Renna Media' })   merge tags, also when PowerPoint split a tag across runs
//     deck.line('Prepared for ', 'Prepared for Joe Renna · January 12, 2027')   replaces the line starting so -> true/false
//     deck.flag(['NOT READY TO PRESENT', …]) puts the red box on the first slide; deck.unflag() takes it off
//     deck.check()                        -> { flag, tags: ['[Publisher name]', …], line(prefix) }
//     deck.save()                         -> Promise(Blob)
//   HARDCODING (provisional): HC-P-QPD1-13 the red box: its name 'NOT READY flag', place, size, colour and fonts.
// ============================================================
(function () {
  'use strict';
  var FLAG = 'NOT READY flag', MIME = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
  var T = null;
  function crc(b) { if (!T) { T = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; T[n] = c >>> 0; } }
    var r = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) r = T[(r ^ b[i]) & 255] ^ (r >>> 8); return (r ^ 0xFFFFFFFF) >>> 0; }
  function pipe(bytes, s) { return new Response(new Blob([bytes]).stream().pipeThrough(s)).arrayBuffer().then(function (a) { return new Uint8Array(a); }); }
  function X(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function U(s) { return String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&'); }

  function open(buf) {
    var b = new Uint8Array(buf), v = new DataView(buf), e = b.length - 22, bad = function () { return new Error('That file is not a PowerPoint (.pptx).'); };
    while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) return Promise.reject(bad());
    var n = v.getUint16(e + 10, true), at = v.getUint32(e + 16, true), parts = [], dec = new TextDecoder();
    for (var i = 0; i < n; i++) {
      if (v.getUint32(at, true) !== 0x02014b50) return Promise.reject(bad());
      var nl = v.getUint16(at + 28, true), xl = v.getUint16(at + 30, true), cl = v.getUint16(at + 32, true), lo = v.getUint32(at + 42, true), cs = v.getUint32(at + 20, true);
      var s = lo + 30 + v.getUint16(lo + 26, true) + v.getUint16(lo + 28, true);
      parts.push({ name: dec.decode(b.subarray(at + 46, at + 46 + nl)), method: v.getUint16(at + 10, true), crc: v.getUint32(at + 16, true), size: v.getUint32(at + 24, true), data: b.subarray(s, s + cs) });
      at += 46 + nl + xl + cl;
    }
    var by = {}; parts.forEach(function (p) { by[p.name] = p; });
    if (!by['ppt/presentation.xml']) return Promise.reject(bad());
    var want = parts.filter(function (p) { return /^ppt\/slides\/slide\d+\.xml$/.test(p.name) || p.name === 'ppt/presentation.xml' || p.name === 'ppt/_rels/presentation.xml.rels'; });
    return Promise.all(want.map(function (p) { return (p.method ? pipe(p.data, new DecompressionStream('deflate-raw')) : Promise.resolve(p.data)).then(function (d) { p.text = dec.decode(d); }); })).then(function () { return deck(parts, by); });
  }

  function deck(parts, by) {
    var slides = parts.filter(function (p) { return /^ppt\/slides\/slide/.test(p.name); });
    var first = (function () {                                 // the first slide shown, whatever its file number
      var m = /<p:sldId [^>]*r:id="([^"]+)"/.exec(by['ppt/presentation.xml'].text), rel = by['ppt/_rels/presentation.xml.rels'].text, t = null;
      if (m) (rel.match(/<Relationship [^>]*>/g) || []).forEach(function (r) { if (r.indexOf('Id="' + m[1] + '"') >= 0) t = (/Target="([^"]+)"/.exec(r) || [])[1]; });
      return by['ppt/' + String(t).replace(/^\/?(ppt\/)?/, '')] || slides[0];
    })();
    var PARA = /<a:p(?: [^>]*)?>[\s\S]*?<\/a:p>/g, RUN = /<a:t(?: [^>]*)?>([^<]*)<\/a:t>/g;
    function texts(x) { var o = [], m; RUN.lastIndex = 0; while ((m = RUN.exec(x))) o.push(U(m[1])); return o; }
    function put(x, list) { var i = 0; return x.replace(RUN, function () { return '<a:t>' + X(list[i++]) + '</a:t>'; }); }
    function each(fn) { slides.forEach(function (s) { var t = s.text.replace(PARA, fn); if (t !== s.text) { s.text = t; s.dirty = true; } }); }
    var D = {
      fill: function (map) {
        each(function (x) {
          var r = texts(x), hit = false;
          Object.keys(map).forEach(function (tag) {
            var at, from = 0, to = String(map[tag]);
            while ((at = r.join('').indexOf(tag, from)) >= 0) {
              var pos = 0, end = at + tag.length, done = false; hit = true;
              r = r.map(function (t) { var a = pos, z = pos + t.length; pos = z; if (z <= at || a >= end) return t;
                var out = t.slice(0, Math.max(0, at - a)) + (done ? '' : to) + t.slice(Math.min(t.length, end - a)); done = true; return out; });
              from = at + to.length;
            }
          });
          return hit ? put(x, r) : x;
        });
        return D;
      },
      line: function (prefix, text) {
        var hit = false;
        each(function (x) { var r = texts(x); if (hit || r.join('').indexOf(prefix) !== 0) return x; hit = true; return put(x, r.map(function (t, i) { return i ? '' : text; })); });
        return hit;
      },
      unflag: function () {
        slides.forEach(function (s) { var t = s.text.replace(/<p:sp(?: [^>]*)?>[\s\S]*?<\/p:sp>/g, function (x) { return x.indexOf('name="' + FLAG + '"') >= 0 ? '' : x; }); if (t !== s.text) { s.text = t; s.dirty = true; } });
        return D;
      },
      flag: function (lines) {
        D.unflag();
        var p = lines.map(function (l, i) { return '<a:p><a:r><a:rPr lang="en-US" sz="' + (i ? 1600 : 2200) + '" b="' + (i ? 0 : 1) + '"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:latin typeface="' + (i ? '+mn-lt' : '+mj-lt') + '"/></a:rPr><a:t>' + X(l) + '</a:t></a:r></a:p>'; }).join('');
        first.text = first.text.replace('</p:spTree>', '<p:sp><p:nvSpPr><p:cNvPr id="9001" name="' + FLAG + '"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="6720840" y="457200"/><a:ext cx="4617720" cy="1600200"/></a:xfrm><a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 6000"/></a:avLst></a:prstGeom><a:solidFill><a:srgbClr val="C2271A"/></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr><p:txBody><a:bodyPr wrap="square" anchor="ctr"/><a:lstStyle/>' + p + '</p:txBody></p:sp></p:spTree>');
        first.dirty = true; return D;
      },
      check: function () {
        var tags = [], lines = [];
        slides.forEach(function (s) { (s.text.match(PARA) || []).forEach(function (x) { var t = texts(x).join(''); lines.push(t); (t.match(/\[[A-Z][^\]]{2,40}\]/g) || []).forEach(function (g) { if (tags.indexOf(g) < 0) tags.push(g); }); }); });
        return { flag: slides.some(function (s) { return s.text.indexOf('name="' + FLAG + '"') >= 0; }), tags: tags, slides: slides.length, line: function (prefix) { return lines.filter(function (l) { return l.indexOf(prefix) === 0; })[0] || ''; } };
      },
      save: function () {
        return Promise.all(parts.map(function (p) {
          if (!p.dirty) return { name: p.name, method: p.method, crc: p.crc, size: p.size, data: p.data };
          var raw = new TextEncoder().encode(p.text);
          return pipe(raw, new CompressionStream('deflate-raw')).then(function (z) { return { name: p.name, method: 8, crc: crc(raw), size: raw.length, data: z }; });
        })).then(function (ps) {
          var out = [], cen = [], off = 0, enc = new TextEncoder();
          function head(p, nm, central, at) {
            var h = new DataView(new ArrayBuffer(central ? 46 : 30)), k = central ? 2 : 0; h.setUint32(0, central ? 0x02014b50 : 0x04034b50, true);
            if (central) h.setUint16(4, 20, true); h.setUint16(4 + k, 20, true); h.setUint16(6 + k, 0x800, true); h.setUint16(8 + k, p.method, true); h.setUint16(12 + k, 33, true);
            h.setUint32(14 + k, p.crc, true); h.setUint32(18 + k, p.data.length, true); h.setUint32(22 + k, p.size, true); h.setUint16(26 + k, nm.length, true); if (central) h.setUint32(42, at, true); return h.buffer;
          }
          ps.forEach(function (p) { var nm = enc.encode(p.name); cen.push(head(p, nm, true, off), nm); out.push(head(p, nm, false), nm, p.data); off += 30 + nm.length + p.data.length; });
          var cs = cen.reduce(function (a, c) { return a + c.byteLength; }, 0), e = new DataView(new ArrayBuffer(22));
          e.setUint32(0, 0x06054b50, true); e.setUint16(8, ps.length, true); e.setUint16(10, ps.length, true); e.setUint32(12, cs, true); e.setUint32(16, off, true);
          return new Blob(out.concat(cen, [e.buffer]), { type: MIME });
        });
      }
    };
    return D;
  }
  window.IxPptx = { open: open, MIME: MIME, VERSION: '1.0.0' };
})();
