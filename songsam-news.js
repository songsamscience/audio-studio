/* 송쌤과학 「달라진 점」 안내 1.1.0 (2026-12-26) — 어느 랩에나 이 파일 하나만 넣으면 된다. 스타일도 들어 있다.
 * 1) 단추 자리:  <button type="button" data-ss-news></button>   (판 번호가 저절로 적히고, 새 판이면 점이 붙는다)
 * 2) 내용:       SongsamNews.init({ id:'pdf', name:'송쌤과학 PDF랩', versions:[ {v:'2.1.0', d:'2026-12-26', t:'한 줄 제목', items:[['새로','…'],['바뀜','…'],['고침','…']]}, … ] })
 *    맨 앞이 지금 판이다. 화면에 쓰는 판 번호도 SongsamNews.version에서 읽어 두 곳에 적지 않는다.
 * 3) 단추 없이 열기: SongsamNews.open()   (React 앱은 이것만 불러도 된다)
 * 글 규칙: 판마다 네 줄까지, 한 줄 40자 안쪽, 해요체. 코드·파일·저장소 이야기는 적지 않는다. */
(function (w, d) {
  'use strict';
  var C = null, dlg = null, back = null, KIND = { '새로': 'n', '바뀜': 'c', '고침': 'f' };
  var css = '.ssn-btn{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0 10px;border:0;border-radius:999px;background:transparent;color:var(--ss-t2,#43464D);font:500 12px/1 var(--ss-font,inherit);letter-spacing:.03em;font-variant-numeric:tabular-nums;white-space:nowrap;cursor:pointer}' +
    '.ssn-btn:hover{background:var(--ss-s2,#ECECE7);color:var(--ss-t1,#17181C)}.ssn-btn:focus-visible,.ssn-x:focus-visible,.ssn summary:focus-visible{outline:2px solid var(--ss-accent,#17181C);outline-offset:2px}' +
    '.ssn-btn[data-new]::after{content:"";width:7px;height:7px;border-radius:50%;background:var(--ss-accent,#1C5FCC)}@media(pointer:coarse){.ssn-btn{min-height:44px}.ssn-x{width:44px;height:44px}}' +
    '.ssn{box-sizing:border-box;width:min(560px,calc(100vw - 24px));max-height:min(680px,calc(100dvh - 40px));padding:0;border:1px solid var(--ss-l1,#E1E1DB);border-radius:20px;background:var(--ss-s1,#fff);color:var(--ss-t1,#17181C);font-family:var(--ss-font,inherit);word-break:keep-all;overflow:hidden;box-shadow:0 24px 56px -16px rgb(0 0 0/.35)}' +
    '.ssn:not([open]){display:none}.ssn[open]{display:flex;flex-direction:column}.ssn::backdrop{background:var(--ss-scrim,#17181C73)}.ssn *{box-sizing:border-box}' +
    '.ssn-h{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:24px 24px 16px}.ssn-h h2{margin:0;font-size:24px;line-height:1.28;font-weight:300;letter-spacing:.01em}.ssn-h h2 b{font-weight:800}.ssn-h p{margin:4px 0 0;font-size:13px;color:var(--ss-t2,#43464D)}' +
    '.ssn-x{flex:none;width:40px;height:40px;margin:-6px -8px 0 0;border:0;border-radius:10px;background:transparent;color:inherit;cursor:pointer}.ssn-x:hover{background:var(--ss-s2,#ECECE7)}.ssn-x svg{display:block;margin:auto;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round}' +
    '.ssn-b{overflow:auto;overscroll-behavior:contain;margin:0 24px 24px;border-top:2px solid var(--ss-t1,#17181C)}.ssn-v{display:grid;grid-template-columns:92px minmax(0,1fr);gap:4px 16px;padding:16px 0;border-bottom:1px solid var(--ss-l1,#E1E1DB)}.ssn-b>.ssn-v:last-child,.ssn details .ssn-v:last-child{border-bottom:0}' +
    '.ssn-no{font-size:22px;font-weight:200;line-height:1.2;letter-spacing:.01em;font-variant-numeric:tabular-nums}.ssn-v[data-now] .ssn-no{font-weight:800;color:var(--ss-accent,#17181C)}.ssn-d{margin-top:4px;font-size:12px;color:var(--ss-t2,#43464D);font-variant-numeric:tabular-nums}' +
    '.ssn-v h3{margin:2px 0 8px;font-size:15px;font-weight:700;line-height:1.45;letter-spacing:.02em}.ssn-v ul{margin:0;padding:0;list-style:none}.ssn-v li{display:grid;grid-template-columns:34px minmax(0,1fr);gap:8px;padding:2px 0;font-size:13px;line-height:1.6;color:var(--ss-t2,#43464D)}.ssn-k{font-weight:700;color:var(--ss-t1,#17181C)}.ssn-k--n{color:var(--ss-accent,#17181C)}' +
    '.ssn summary{padding:14px 0;font-size:13px;font-weight:700;cursor:pointer}@media(max-width:640px){.ssn-w{display:none}}@media(max-width:480px){.ssn-h{padding:20px 18px 14px}.ssn-b{margin:0 18px 18px}.ssn-v{grid-template-columns:minmax(0,1fr)}.ssn-v>div:first-child{display:flex;align-items:baseline;gap:8px}.ssn-d{margin:0}}';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function date(s) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || ''); return m ? m[1] + '.' + +m[2] + '.' + +m[3] + '.' : esc(s); }
  function mem(v) { try { var k = 'ss-news-' + C.id; if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function block(x, i) {
    return '<section class="ssn-v"' + (i === 0 ? ' data-now' : '') + '><div><div class="ssn-no">' + esc(x.v) + '</div><div class="ssn-d">' + date(x.d) + '</div></div><div><h3>' + esc(x.t) + '</h3><ul>' +
      (x.items || []).map(function (n) { return '<li><span class="ssn-k ssn-k--' + (KIND[n[0]] || 'c') + '">' + esc(n[0]) + '</span><span>' + esc(n[1]) + '</span></li>'; }).join('') + '</ul></div></section>';
  }
  function style() { if (d.getElementById('ssn-css')) return; var s = d.createElement('style'); s.id = 'ssn-css'; s.textContent = css; d.head.appendChild(s); }
  function paint() {
    if (!C) return; var fresh = mem() !== C.versions[0].v;
    d.querySelectorAll('[data-ss-news]').forEach(function (b) {
      b.classList.add('ssn-btn'); b.innerHTML = '<span class="ssn-w">달라진 점</span>v' + esc(C.versions[0].v); b.title = '달라진 점 보기';
      b.setAttribute('aria-label', '달라진 점 보기, 지금 버전 ' + C.versions[0].v + (fresh ? ', 새 소식 있음' : '')); b.toggleAttribute('data-new', fresh);
    });
  }
  function open() {
    if (!C) return; style(); back = d.activeElement;
    if (!dlg) {
      dlg = d.createElement('dialog'); dlg.className = 'ssn'; dlg.setAttribute('aria-labelledby', 'ssn-title');
      dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('.ssn-x')) dlg.close(); });
      dlg.addEventListener('close', function () { if (back && back.focus) back.focus(); }); d.body.appendChild(dlg);
    }
    var V = C.versions, old = V.slice(3);
    dlg.innerHTML = '<header class="ssn-h"><div><h2 id="ssn-title">무엇이 <b>달라졌나요</b></h2><p>' + esc(C.name) + '</p></div><button type="button" class="ssn-x" aria-label="닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header><div class="ssn-b" tabindex="-1">' +
      V.slice(0, 3).map(block).join('') + (old.length ? '<details><summary>이전 버전 ' + old.length + '개 더 보기</summary>' + old.map(function (x) { return block(x, 9); }).join('') + '</details>' : '') + '</div>';
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
    mem(V[0].v); paint();
  }
  d.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-ss-news]'); if (b) { e.preventDefault(); open(); } });
  w.SongsamNews = { version: null, open: open, paint: paint, init: function (c) {
    if (!c || !c.versions || !c.versions.length) return; C = c; w.SongsamNews.version = c.versions[0].v; style();
    paint(); if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', paint);
  } };
})(window, document);
