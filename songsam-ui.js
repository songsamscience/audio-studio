/* 가져온 날: 2026-12-26 (공통 폴더 songsam-ui.js V2.3.0, 고치지 않음) */
/* 송쌤과학 자료 만들기 묶음 — songsam-ui.js  V2.1.0 (2026-12-26 · 도구 8종)
 * 의존성 없음 · 일반 <script>로 동작(모듈 아님). <head>에서 불러오면 첫 칠 전에 테마를 맞춘다.
 * window.SongsamUI = { BRAND, tool(), icon(), theme, toast(), mount(), link, env }
 * 연결 규격(메시지 봉투·window.songsamHost)은 통합설계_V1.0.md (다)절이 기준이다.
 */
(function (w, d) {
  'use strict';
  if (w.SongsamUI) return;
  var root = d.documentElement;

  /* ── 1. 이름·색·아이콘 (brand.json 사본 — 그 파일을 고치면 여기도 같이) ── */
  var BRAND = {
    themeKey: 'ssw-theme',
    channels: {
      youtube: { href: 'https://www.youtube.com/@songsamscience', label: '송쌤과학 유튜브 채널 (새 창)', title: 'YouTube @songsamscience (새 창)' },
      instagram: { href: 'https://www.instagram.com/songsamscience/', label: '송쌤과학 인스타그램 (새 창)', title: 'Instagram @songsamscience (새 창)' }
    },
    tools: [
      { id: 'suite', name: '송쌤과학 랩스테이션', short: '홈', tagline: '사진·PDF·소리·녹음·영상·GIF·목소리·프롬프트를 한 곳에서 만들고 고쳐요' },
      { id: 'image', name: '송쌤과학 포토랩', short: '사진', tagline: '사진 배경 지우기·자르기·모자이크·문서 스캔' },
      { id: 'pdf', name: '송쌤과학 PDF랩', short: 'PDF', tagline: 'PDF 합치기·나누기·쪽 번호·서명 등 27가지' },
      { id: 'audio', name: '송쌤과학 사운드랩', short: '소리', tagline: '음원 형식 바꾸기·구간 자르기·소리 키우기' },
      { id: 'mic', name: '송쌤과학 레코드랩', short: '녹음', tagline: '마이크로 내 목소리 녹음하고 잡음 줄이기' },
      { id: 'video', name: '송쌤과학 비디오랩', short: '영상', tagline: '영상 자르고 이어 붙이기·자막·모자이크' },
      { id: 'gif', name: '송쌤과학 모션랩', short: 'GIF', tagline: '화면 녹화·사진 여러 장을 움직이는 GIF로' },
      { id: 'voice', name: '송쌤과학 보이스랩', short: '목소리', tagline: '글을 넣으면 AI 목소리가 읽어 주는 음원으로' },
      { id: 'prompt', name: '송쌤과학 프롬프트랩', short: '프롬프트', tagline: '가상실험실을 만들어 달라는 AI 요청 글 짜기' }
    ],
    work: [   /* 수업·평가 도구 (2.2.0) — 랩스테이션 목록에는 넣지 않는다 */
      { id: 'class', name: '송쌤과학 교실도우미랩', short: '교실', tagline: '자리·모둠·뽑기·타이머를 한 화면에서' },
      { id: 'dbot', name: '송쌤과학 디벗도우미랩', short: '디벗', tagline: '디벗 기기 업무를 순서대로' },
      { id: 'score', name: '송쌤과학 스코어랩', short: '배점', tagline: '정기시험 배점과 정답 분포 맞추기' },
      { id: 'essay', name: '송쌤과학 서논술평가랩', short: '서논술', tagline: '서·논술형 평가 계획부터 문항·채점기준까지' },
      { id: 'sgb', name: '송쌤과학 만능생기부랩', short: '생기부', tagline: '생기부 문구를 쓰는 AI 지침 만들기와 글자수 검사' }
    ]
  };
  var ICONS = {
    suite: 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M16.5 13.5v6 M13.5 16.5h6',
    image: 'M4 5h16v14H4z M4 16l4.5-4.5 4 4 2.5-2.5 5 5 M15.5 8.5a1 1 0 1 0 .01 0',
    pdf: 'M7 3h7l4 4v14H7z M14 3v4h4 M10 12h5 M10 16h5',
    audio: 'M4 10v4 M8 7v10 M12 4v16 M16 8v8 M20 10v4',
    video: 'M8.5 6.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0z M8.5 17.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0z M8 8.2L20 18 M8 15.8L20 6',
    gif: 'M8 8h12v12H8z M4 16V4h12 M12.5 11.5v5l4-2.5z',
    mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z M6 11a6 6 0 0 0 12 0 M12 17v4',
    voice: 'M4 9.5v5h3.5l5 4v-13l-5 4z M16 9.5a3.5 3.5 0 0 1 0 5 M18.5 7a7 7 0 0 1 0 10',
    pause: 'M8 5v14 M16 5v14',
    stop: 'M6 6h12v12H6z',
    chevron: 'M9 6l6 6-6 6',
    prompt: 'M5 5h14v10h-8l-4 4v-4H5z M9 9h6 M9 12h4',
    class: 'M3 5h18v11H3z M9 20l3-4 3 4 M7 9h6 M7 12h4',
    dbot: 'M6 3h12v18H6z M11 18h2',
    score: 'M3 20h18 M6 20v-8 M11 20V5 M16 20v-6 M20 9l-3-3 M17 9l3-3',
    essay: 'M4 20l1-4L16.5 4.5l3 3L8 19z M14 7l3 3 M12 20h8',
    sgb: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z M12 8.5a1.8 1.8 0 1 0 .01 0 M8.5 15.5a3.5 3.5 0 0 1 7 0',
    download: 'M12 4v11 M7.5 11l4.5 4.5 4.5-4.5 M5 20h14',
    flask: 'M9 3h6 M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3 M7.5 15h9',
    sun: 'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8z M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1.4 1.4 M17.6 17.6L19 19 M19 5l-1.4 1.4 M6.4 17.6L5 19',
    moon: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z',
    help: 'M12 21a9 9 0 1 0 0-18a9 9 0 0 0 0 18z M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7 M12 16.8v.2',
    menu: 'M4 7h16 M4 12h16 M4 17h16',
    tools: 'M4 6h10 M18 6h2 M4 12h2 M10 12h10 M4 18h12 M20 18h0 M16 4v4 M8 10v4 M18 16v4',
    save: 'M12 4v11 M7.5 11l4.5 4.5 4.5-4.5 M5 20h14',
    open: 'M4 19V6h6l2 2h8v11z',
    search: 'M11 18a7 7 0 1 0 0-14a7 7 0 0 0 0 14z M20 20l-4-4',
    undo: 'M9 7L4 12l5 5 M4 12h10a6 6 0 0 1 0 12',
    send: 'M5 12h13 M13 7l5 5-5 5',
    lock: 'M7 11V8a5 5 0 0 1 10 0v3 M5 11h14v9H5z',
    close: 'M6 6l12 12 M18 6L6 18',
    clock: 'M12 21a9 9 0 1 0 0-18a9 9 0 0 0 0 18z M12 7v5l3 2',
    plus: 'M12 5v14 M5 12h14',
    play: 'M8 5v14l11-7z',
    record: 'M12 19a7 7 0 1 0 0-14a7 7 0 0 0 0 14z M12 14a2 2 0 1 0 0-4a2 2 0 0 0 0 4z',
    folder: 'M4 19V6h6l2 2h8v11z M4 11h16',
    text: 'M5 6h14 M12 6v13 M9 19h6'
  };
  var YT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8z"/><path fill="#fff" d="M9.6 15.6V8.4l6.2 3.6z"/></svg>';
  var IG = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>';

  function icon(name, cls) {
    var p = ICONS[name] || ICONS.suite;
    return '<svg class="ss-ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>';
  }
  function tool(id) {
    for (var i = 0; i < BRAND.tools.length; i++) if (BRAND.tools[i].id === id) return BRAND.tools[i];
    for (i = 0; i < BRAND.work.length; i++) if (BRAND.work[i].id === id) return BRAND.work[i];
    return null;
  }
  function brandHTML() {
    function ch(k, cls, svg) {
      var c = BRAND.channels[k];
      return '<a class="ss-ch ' + cls + '" href="' + c.href + '" target="_blank" rel="noopener noreferrer" aria-label="' + c.label + '" title="' + c.title + '">' + svg + '</a>';
    }
    return '<span class="ss-brand__chip">' + icon('flask') + '</span><span class="ss-brand__word">송쌤과학</span>' +
      '<span class="ss-vr" aria-hidden="true"></span><span class="ss-brand__ch">' + ch('youtube', 'ss-ch--yt', YT) + ch('instagram', 'ss-ch--ig', IG) + '</span>';
  }

  /* ── 2. 환경: 설치판 / 통합 껍데기 안 / 혼자 ── */
  var qs = new URLSearchParams(w.location.search);
  var host = w.songsamHost || null;                 // 설치판의 preload가 넣어 준다. 웹에는 없다.
  var embedded = qs.get('embed') === '1';
  var env = { host: host, desktop: !!host, embedded: embedded, mode: host ? 'desktop' : (embedded && w.parent !== w ? 'embed' : 'alone') };
  if (embedded) root.classList.add('ss-embed');
  root.setAttribute('data-ss-env', env.mode);

  /* ── 3. 테마: <html data-theme>, 저장 키 ssw-theme, 단축키 D ── */
  function store(k, v) {
    try { if (v === undefined) return w.localStorage.getItem(k); w.localStorage.setItem(k, v); } catch (e) { return null; }
  }
  var theme = {
    get: function () { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; },
    set: function (t, opts) {
      t = t === 'dark' ? 'dark' : 'light';
      root.setAttribute('data-theme', t);
      if (!opts || opts.save !== false) store(BRAND.themeKey, t);
      theme.paint();
      if (!opts || opts.announce !== false) link.send('ss:theme', { theme: t });
      if (host && host.theme && (!opts || opts.announce !== false)) { try { host.theme.set(t); } catch (e) {} }
    },
    toggle: function () { theme.set(theme.get() === 'dark' ? 'light' : 'dark'); },
    paint: function () {
      var dark = theme.get() === 'dark';
      var label = dark ? '밝은 화면으로 바꾸기 (D)' : '어두운 화면으로 바꾸기 (D)';
      d.querySelectorAll('[data-ss-theme-toggle]').forEach(function (b) {
        b.innerHTML = icon(dark ? 'sun' : 'moon');
        b.setAttribute('aria-label', label); b.title = label; b.setAttribute('aria-pressed', String(dark));
      });
    },
    init: function () {
      var t = qs.get('theme') || store(BRAND.themeKey) || root.getAttribute('data-theme') ||
        (w.matchMedia && w.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      root.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
    }
  };
  theme.init();
  w.addEventListener('storage', function (e) {     // 같은 출처의 다른 창·틀과 맞춤
    if (e.key === BRAND.themeKey && e.newValue) theme.set(e.newValue, { save: false, announce: false });
  });

  /* ── 4. 알림(한 자리 · 같은 글은 횟수만) ── */
  var toastBox, lastToast;
  function toast(msg, opts) {
    opts = opts || {};
    if (!toastBox) {
      toastBox = d.createElement('div'); toastBox.className = 'ss-toasts ss-root';
      toastBox.style.background = 'transparent';
      toastBox.setAttribute('role', 'status'); toastBox.setAttribute('aria-live', 'polite'); d.body.appendChild(toastBox);
    }
    if (lastToast && lastToast.msg === msg && lastToast.el.isConnected) {
      lastToast.n++; lastToast.el.querySelector('.ss-toast__msg').textContent = msg + ' (' + lastToast.n + ')';
      return lastToast.el;
    }
    var el = d.createElement('div'); el.className = 'ss-toast'; el.dataset.type = opts.type || 'info';
    var m = d.createElement('span'); m.className = 'ss-toast__msg'; m.textContent = msg; el.appendChild(m);
    if (opts.action) {
      var a = d.createElement('button'); a.type = 'button'; a.textContent = opts.action.label;
      a.onclick = function () { opts.action.run(); el.remove(); }; el.appendChild(a);
    }
    if (opts.type === 'error') {
      var x = d.createElement('button'); x.type = 'button'; x.textContent = '닫기'; x.onclick = function () { el.remove(); }; el.appendChild(x);
    }
    toastBox.appendChild(el); lastToast = { msg: msg, el: el, n: 1 };
    w.setTimeout(function () { el.remove(); }, opts.duration || (opts.type === 'error' ? 8000 : 2800));
    return el;
  }

  /* ── 5. 연결: 통합 껍데기·설치판과 주고받기 ── */
  var listeners = {}, seq = 0, self = null;
  function emit(env_) { (listeners[env_.type] || []).concat(listeners['*'] || []).forEach(function (fn) { try { fn(env_.payload, env_); } catch (e) { console.error(e); } }); }
  function onEnvelope(m) {
    if (!m || m.ss !== 1 || typeof m.type !== 'string') return;
    if (m.to && self && m.to !== self && m.to !== '*') return;
    if (m.type === 'ss:theme' && m.payload) theme.set(m.payload.theme, { save: false, announce: false });
    emit(m);
  }
  var link = {
    mode: env.mode,
    /** 봉투를 보낸다. 혼자 열렸으면 아무 일도 하지 않고 false. */
    send: function (type, payload, to) {
      var m = { ss: 1, id: (self || 'tool') + '-' + Date.now().toString(36) + '-' + (++seq), type: type, from: self, to: to || 'shell', payload: payload || {} };
      if (host && host.bus) { host.bus.post(m); return true; }
      if (env.mode === 'embed') { w.parent.postMessage(m, w.location.origin); return true; }
      return false;
    },
    on: function (type, fn) { (listeners[type] = listeners[type] || []).push(fn); return function () { listeners[type] = listeners[type].filter(function (f) { return f !== fn; }); }; },
    /** 도구가 준비되면 한 번 부른다. accepts = 받을 수 있는 MIME 머리(예: ['image/','application/pdf']). */
    ready: function (info) {
      self = info.tool; root.setAttribute('data-ss-tool', root.getAttribute('data-ss-tool') || info.tool);
      link.send('ss:ready', { tool: info.tool, version: info.version || '', accepts: info.accepts || [] });
      var id = qs.get('handoff');                    // 혼자 열렸을 때: 같은 출처 IndexedDB에서 꺼낸다
      if (id && env.mode === 'alone') idb('get', id).then(function (h) { if (h) { emit({ type: 'ss:handoff', payload: h }); idb('delete', id); } });
    },
    /** 결과를 다른 도구로 보낸다. files: [{name, type, blob}] (설치판은 blob 대신 token 가능) */
    handoff: function (to, files, opts) {
      opts = opts || {};
      var payload = { handoffId: 'h' + Date.now().toString(36), to: to, from: self, intent: opts.intent || 'open', files: files, meta: opts.meta || {} };
      if (link.send('ss:handoff', payload, to)) return Promise.resolve({ ok: true, value: { delivered: 'shell' } });
      var url = (SongsamUI.urls || {})[to];
      if (!url) return Promise.resolve({ ok: false, error: 'no_target', message: '보낼 도구의 주소를 몰라요. 파일로 저장한 뒤 그 도구에서 열어 주세요.' });
      return idb('put', payload.handoffId, payload).then(function () {
        w.open(url + (url.indexOf('?') < 0 ? '?' : '&') + 'handoff=' + payload.handoffId, '_blank', 'noopener');
        return { ok: true, value: { delivered: 'tab' } };
      }, function () { return { ok: false, error: 'storage', message: '브라우저에 임시로 담지 못했어요. 파일로 저장한 뒤 열어 주세요.' }; });
    }
  };
  w.addEventListener('message', function (e) { if (e.origin === w.location.origin && e.source !== w) onEnvelope(e.data); });
  if (host && host.bus) host.bus.on(onEnvelope);
  function idb(op, key, val) {
    return new Promise(function (res, rej) {
      var r = w.indexedDB.open('ss-handoff', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('box'); };
      r.onerror = function () { rej(r.error); };
      r.onsuccess = function () {
        var tx = r.result.transaction('box', op === 'get' ? 'readonly' : 'readwrite'), s = tx.objectStore('box');
        var q = op === 'get' ? s.get(key) : op === 'put' ? s.put(val, key) : s.delete(key);
        tx.oncomplete = function () { res(q.result); }; tx.onerror = function () { rej(tx.error); };
      };
    });
  }

  /* ── 6. 화면에 붙이기 ── */
  function closeDrawer() { root.removeAttribute('data-ss-open'); }
  function mount(scope) {
    scope = scope || d;
    scope.querySelectorAll('[data-ss-icon]').forEach(function (el) { if (!el.firstChild) el.innerHTML = icon(el.getAttribute('data-ss-icon')); });
    scope.querySelectorAll('[data-ss-brand]').forEach(function (el) { if (!el.firstChild) { el.classList.add('ss-brand'); el.innerHTML = brandHTML(); } });
    /* 설치판에서만 되는 기능: data-ss-desktop="기능 이름"(없으면 설치판이기만 하면 됨) */
    scope.querySelectorAll('[data-ss-desktop]').forEach(function (el) {
      var cap = el.getAttribute('data-ss-desktop');
      var ok = !!host && (!cap || (host.has && host.has(cap)));
      if (ok) { el.removeAttribute('data-ss-locked'); var b = el.querySelector('.ss-desk'); if (b) b.remove(); return; }
      el.setAttribute('data-ss-locked', ''); el.setAttribute('aria-disabled', 'true');
      if (!el.querySelector('.ss-desk')) { var s = d.createElement('span'); s.className = 'ss-desk'; s.textContent = '설치판'; el.appendChild(s); }
      var why = el.getAttribute('data-ss-why') || (host ? '이 컴퓨터에서는 쓸 수 없는 기능이에요.' : '설치판(윈도우·맥)에서 쓸 수 있어요.');
      el.title = why;
    });
    theme.paint();
  }
  d.addEventListener('click', function (e) {
    var t = e.target;
    if (t === root) return closeDrawer();
    var el = t.closest && t.closest('[data-ss-theme-toggle],[data-ss-toggle],[data-ss-locked]');
    if (!el) return;
    if (el.hasAttribute('data-ss-locked')) {
      e.preventDefault(); e.stopPropagation();
      toast(el.title, SongsamUI.urls && SongsamUI.urls.download && !host ? { action: { label: '설치판 보기', run: function () { w.open(SongsamUI.urls.download, '_blank', 'noopener'); } } } : undefined);
    } else if (el.hasAttribute('data-ss-theme-toggle')) theme.toggle();
    else { var k = el.getAttribute('data-ss-toggle'); root.getAttribute('data-ss-open') === k ? closeDrawer() : root.setAttribute('data-ss-open', k); }
  }, true);
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.hasAttribute('data-ss-open')) return closeDrawer();
    var a = d.activeElement, typing = a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable);
    if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'd' || e.key === 'D' || e.key === 'ㅇ')) theme.toggle();
  });
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', function () { mount(); }); else mount();

  var SongsamUI = w.SongsamUI = { version: '2.3.0', BRAND: BRAND, ICONS: ICONS, env: env, urls: {}, tool: tool, icon: icon, theme: theme, toast: toast, mount: mount, link: link };
})(window, document);
