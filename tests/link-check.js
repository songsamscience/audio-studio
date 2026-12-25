/* 사운드랩 연결 점검용 페이지(개발용). 주소 뒤 ?role= 로 역할을 고른다.
 *   ?role=shell     가짜 껍데기: 사운드랩을 ?embed=1 로 담고, 주고받은 봉투를 window.__got 에 모은다.
 *                   window.sendToTool(type, payload) 로 사운드랩에 봉투를 보낸다.
 *   ?role=receiver  가짜 받는 도구(비디오랩 자리): 받은 보내기를 window.__handoff 에 둔다.
 * 파일은 이 페이지 안에서만 다루고 밖으로 보내지 않는다. */
(() => {
  'use strict';
  const qs = new URLSearchParams(location.search), role = qs.get('role') || 'shell';
  const $ = id => document.getElementById(id);
  const say = t => { $('log').textContent += t + '\n'; };
  $('role').textContent = role === 'shell' ? '가짜 껍데기' : '가짜 받는 도구';
  if (role === 'receiver') {
    window.__handoff = null;
    SongsamUI.link.on('ss:handoff', h => { window.__handoff = h; $('state').textContent = '받음: ' + (h.files?.[0]?.name || ''); say(`받음 intent=${h.intent} from=${h.from} 파일=${h.files?.[0]?.name}`); });
    SongsamUI.link.ready({ tool: qs.get('as') || 'video', version: 'test', accepts: ['audio/', 'video/'] });
    return;
  }
  const got = window.__got = [];
  const frame = document.createElement('iframe');
  frame.id = 'tool'; frame.title = '사운드랩'; frame.allow = 'microphone; display-capture';
  frame.src = '../index.html?embed=1' + (qs.get('theme') ? '&theme=' + qs.get('theme') : '');
  $('stage').append(frame);
  let seq = 0;
  addEventListener('message', e => {
    if (e.origin !== location.origin || e.source !== frame.contentWindow) return;
    const m = e.data; if (!m || m.ss !== 1) return;
    got.push(m); say(`← ${m.type} ${JSON.stringify(m.payload, (k, v) => v instanceof Blob ? `Blob(${v.type}, ${v.size})` : v)}`);
    if (m.type === 'ss:ready') { $('state').textContent = '도구 준비됨'; window.sendToTool('ss:hello', { theme: document.documentElement.dataset.theme, env: 'web', caps: [], suite: 'test' }); }
  });
  window.sendToTool = (type, payload) => { const m = { ss: 1, id: 'shell-' + (++seq), type, from: payload?.from || 'shell', to: 'audio', payload }; frame.contentWindow.postMessage(m, location.origin); return m.id; };
})();
