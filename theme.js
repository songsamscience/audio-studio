/* 테마 저장 이름을 묶음 공통 'ssw-theme'로 옮긴다(옛 'ss.theme' 값은 한 번만 읽어 옮김). 실제 적용은 songsam-ui.js가 한다. */
try { var o = localStorage.getItem('ss.theme'); if (o && !localStorage.getItem('ssw-theme')) localStorage.setItem('ssw-theme', o === 'dark' ? 'dark' : 'light'); if (o) localStorage.removeItem('ss.theme'); } catch (_) {}
