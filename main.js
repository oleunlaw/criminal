/* 형사 종합 홈페이지 (시안) */
var CONFIG = {
  GA_ID: 'G-58ER2DT5TV',                       // GA4 측정 ID를 받으면 넣기 (예: 'G-XXXXXXX')
  KAKAO_URL: 'https://pf.kakao.com/_vYxceX/chat',
  TEL: 'tel:01035834544'
};

/* GA4: ID가 있을 때만 켠다 */
if (CONFIG.GA_ID) {
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + CONFIG.GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date()); gtag('config', CONFIG.GA_ID);
}
function track(name, loc) { if (window.gtag) gtag('event', 'click_' + name, { button_location: loc || '', transport_type: 'beacon' }); }
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('[data-act]');
  if (a) track(a.getAttribute('data-act'), a.getAttribute('data-loc'));
});

/* 상단 줄 */
var topBar = document.querySelector('.top');
addEventListener('scroll', function () { topBar.classList.toggle('scrolled', scrollY > 8); }, { passive: true });

/* 내 상황 찾기 */
var STAGES = {
  sus: [
    { v: 'call', t: '경찰에서 출석하라는 연락을 받았어요', rt: '조사 전, 지금이 가장 중요한 때예요', s: [
      ['출석 날짜는 조율할 수 있어요', '일정이 어렵다면 담당 수사관에게 날짜를 바꿔 달라고 말할 수 있어요.'],
      ['그날 일을 시간 순서대로 적어 두세요', '기억이 흐려지기 전에, 언제 누구와 무엇을 했는지 적어 두세요.'],
      ['진술 방향을 먼저 정하세요', '한 번 한 진술은 기록으로 남아요. 조사 전에 변호사와 먼저 정리하세요.']] },
    { v: 'arrest', t: '가족이 체포됐거나 구속될 것 같아요', rt: '구속 여부가 정해지기 전까지 시간이 짧아요', s: [
      ['어느 경찰서인지 먼저 확인하세요', '변호사는 체포된 사람을 바로 만나러 갈 수 있어요.'],
      ['영장심사 전에 자료를 모으세요', '직장, 사는 곳, 가족 관계처럼 도망할 염려가 없다는 자료가 도움이 돼요.'],
      ['말하지 않을 권리가 있어요', '자신에게 불리한 진술을 하지 않을 권리는 헌법이 보장하는 권리예요.']] },
    { v: 'done', t: '조사를 이미 받았어요', rt: '조사가 끝나도 할 수 있는 일이 남아 있어요', s: [
      ['기억나는 진술을 적어 두세요', '무엇을 인정했고 무엇을 부인했는지 정리해 두세요.'],
      ['빠진 부분은 의견서로 보탤 수 있어요', '조사에서 다 말하지 못한 사정은 서면으로 낼 수 있어요.'],
      ['합의와 선처 자료는 일찍 준비하세요', '잘못을 인정하는 사건이라면 빨리 시작할수록 쓸 수 있는 시간이 많아요.']] },
    { v: 'trial', t: '송치됐거나 재판을 앞두고 있어요', rt: '이제는 기록이 모든 것을 말해요', s: [
      ['기록부터 확인하세요', '어떤 혐의로, 어떤 증거가 있는지 먼저 봐야 해요.'],
      ['인정할 것과 다툴 것을 나누세요', '다툴 부분이 있다면 증거와 논리를, 인정한다면 선처 사유를 준비해요.'],
      ['선처 자료를 준비하세요', '반성문, 탄원서, 합의서처럼 재판부가 볼 자료를 미리 모아요.']] }
  ],
  vic: [
    { v: 'plan', t: '고소하려고 해요', rt: '고소장에 무엇을 담느냐가 수사 방향을 정해요', more: ['고소대리 자세히 보기', 'https://oleunlaw.github.io/lawoleun/'], s: [
      ['증거 원본을 지키세요', '캡처, 녹음, 진단서는 고치지 말고 원본 그대로 보관하세요.'],
      ['일어난 일을 시간 순서대로 정리하세요', '날짜, 장소, 한 말과 행동을 순서대로 적어 두세요.'],
      ['어떤 죄인지, 어떤 수사가 필요한지 담으세요', '그래야 수사가 사건의 핵심으로 가요. 고소장 쓰기 전에 변호사와 상의하세요.']] },
    { v: 'interview', t: '피해자 조사를 앞두고 있어요', rt: '조사에서 한 말이 사건의 뼈대가 돼요', more: ['고소대리 자세히 보기', 'https://oleunlaw.github.io/lawoleun/'], s: [
      ['피해 내용을 시간 순서대로 정리하세요', '빠뜨리기 쉬운 부분까지 미리 적어 가세요.'],
      ['낼 증거를 목록으로 만드세요', '무엇을 이미 냈고 무엇을 더 낼지 나눠 두세요.'],
      ['변호사와 함께 갈 수 있어요', '조사 전에 같이 준비하고, 조사에도 함께 가요.']] },
    { v: 'slow', t: '수사가 더디거나 불송치됐어요', rt: '끝난 게 아니라, 다음 방법이 있어요', more: ['고소대리 자세히 보기', 'https://oleunlaw.github.io/lawoleun/'], s: [
      ['진행 상황은 물어볼 수 있어요', '담당 수사관에게 어디까지 진행됐는지 확인할 수 있어요.'],
      ['불송치 결정에는 이의신청을 검토하세요', '결정 이유를 보고 다툴 부분이 있는지 따져 봐요.'],
      ['새 증거나 의견서로 보탤 수 있어요', '수사에서 빠진 부분을 서면으로 짚을 수 있어요.']] },
    { v: 'settle', t: '상대방이 합의를 요청해요', rt: '서두를 필요는 없어요', s: [
      ['바로 답하지 않아도 돼요', '조건을 듣고 생각할 시간을 가지세요.'],
      ['조건은 글로 남기세요', '금액, 지급 날짜, 처벌을 원하지 않는다는 뜻을 담을지까지 적어 두세요.'],
      ['서명 전에 변호사와 확인하세요', '처벌을 원하지 않는다는 뜻은 한번 밝히면 되돌리기 어려울 수 있어요.']] }
  ]
};
var who = null;
var stageBox = document.getElementById('stageOpts');
var result = document.getElementById('result');
function press(group, btn) {
  group.querySelectorAll('.opt').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
}
document.querySelector('[data-step=who]').addEventListener('click', function (e) {
  var b = e.target.closest('.opt'); if (!b) return;
  press(this, b); who = b.getAttribute('data-v');
  stageBox.innerHTML = STAGES[who].map(function (s) {
    return '<button class="opt" type="button" data-v="' + s.v + '" aria-pressed="false">' + s.t + '</button>';
  }).join('');
  result.hidden = true;
  track('finder_who', who);
});
stageBox.addEventListener('click', function (e) {
  var b = e.target.closest('.opt'); if (!b || !who) return;
  press(stageBox, b);
  var s = STAGES[who].filter(function (x) { return x.v === b.getAttribute('data-v'); })[0];
  var more = s.more ? '<a class="more" href="' + s.more[1] + '">' + s.more[0] + '</a>' : '<a class="more" href="#areas">사건 분야별로 더 보기</a>';
  result.innerHTML = '<div class="rt">' + s.rt + '</div><ol>' + s.s.map(function (x) { return '<li><b>' + x[0] + '</b>' + x[1] + '</li>'; }).join('') + '</ol>' +
    '<div class="go"><a class="btn btn-ink" href="' + CONFIG.TEL + '" data-act="call" data-loc="finder">이 상황, 전화로 물어보기</a>' +
    '<a class="btn btn-kakao" href="' + CONFIG.KAKAO_URL + '" target="_blank" rel="noopener" data-act="kakao" data-loc="finder">카카오톡으로 물어보기</a></div>' + more;
  result.hidden = false;
  track('finder_stage', who + '_' + s.v);
  if (innerWidth < 900) result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

/* 영상: 유튜브 채널 최신 목록(videos.json, 하루 한 번 자동 갱신)으로 줄을 다시 그림.
   읽지 못하면 HTML에 적어 둔 영상을 그대로 보여 줌 */
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function vidCard(v) {
  var img = v.short
    ? '<img src="https://i.ytimg.com/vi/' + v.id + '/oardefault.jpg" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg\'" alt="" loading="lazy" draggable="false">'
    : '<img src="https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg" alt="" loading="lazy" draggable="false">';
  return '<div class="vid' + (v.short ? ' short' : '') + '"><div class="thumb" data-yt="' + esc(v.id) + '">' + img +
    '<button class="play" type="button" aria-label="영상 재생"></button></div><div class="body">' +
    (v.cat ? '<span class="cat">' + esc(v.cat) + '</span>' : '') + '<b>' + esc(v.title) + '</b></div></div>';
}
var vrail = document.getElementById('vrail');
if (vrail && window.fetch) {
  fetch('videos.json?d=' + new Date().toISOString().slice(0, 10)).then(function (r) { return r.json(); }).then(function (d) {
    if (!d.videos || !d.videos.length) return;
    var more = vrail.querySelector('.more-ch');
    vrail.innerHTML = d.videos.slice(0, 15).map(vidCard).join('') + (more ? more.outerHTML : '');
    vrail.scrollLeft = 0;
  }).catch(function () {});
}

/* 누르면 그 자리에서 재생 (쇼츠·롱폼 모두), 다른 영상은 멈춤 */
if (vrail) vrail.addEventListener('click', function (e) {
  var t = e.target.closest('.thumb[data-yt]');
  if (!t || t.querySelector('iframe')) return;
  vrail.querySelectorAll('.thumb[data-yt]').forEach(function (o) { if (o !== t && o._html) { o.innerHTML = o._html; } });
  t._html = t.innerHTML;
  var id = t.getAttribute('data-yt');
  t.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1" title="설명 영상" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  track('video', id);
});
/* 영상 줄: PC는 마우스로 끌어서 넘기기 + 화살표 */
var rail = document.getElementById('vrail');
if (rail) {
  var down = false, sx = 0, sl = 0, moved = 0;
  rail.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true; moved = 0; sx = e.clientX; sl = rail.scrollLeft;
  });
  addEventListener('pointermove', function (e) {
    if (!down) return;
    var dx = e.clientX - sx;
    if (Math.abs(dx) > 5 && !rail.classList.contains('drag')) rail.classList.add('drag');
    moved = Math.max(moved, Math.abs(dx));
    if (rail.classList.contains('drag')) { rail.scrollLeft = sl - dx; e.preventDefault(); }
  });
  addEventListener('pointerup', function () {
    if (!down) return; down = false;
    setTimeout(function () { rail.classList.remove('drag'); }, 0);
  });
  rail.addEventListener('click', function (e) { if (moved > 5) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
  rail.addEventListener('dragstart', function (e) { e.preventDefault(); });
  function step(dir) { rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: 'smooth' }); }
  var rp = document.querySelector('.rail-nav .rp'), rn = document.querySelector('.rail-nav .rn');
  if (rp) rp.addEventListener('click', function () { step(-1); });
  if (rn) rn.addEventListener('click', function () { step(1); });
}

/* 파트너 변호사: 휴대폰은 눌러서 약력 열기 */
document.querySelectorAll('.pt').forEach(function (c) {
  c.addEventListener('click', function () {
    document.querySelectorAll('.pt').forEach(function (o) { if (o !== c) o.classList.remove('on'); });
    c.classList.toggle('on');
  });
});
/* 결정문 크게 보기 */
var lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
lb.innerHTML = '<button class="x" type="button" aria-label="닫기">×</button><div class="in"></div>';
document.body.appendChild(lb);
function closeLb() { lb.classList.remove('on'); document.body.style.overflow = ''; }
lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('x')) closeLb(); });
addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });
document.querySelectorAll('.doc[data-full]').forEach(function (d) {
  d.addEventListener('click', function () {
    var srcs = [d.getAttribute('data-full'), d.getAttribute('data-full2')].filter(Boolean);
    lb.querySelector('.in').innerHTML = srcs.map(function (s) { return '<img src="' + s + '" alt="결정문">'; }).join('');
    lb.classList.add('on'); lb.scrollTop = 0; document.body.style.overflow = 'hidden';
    track('doc', srcs[0]);
  });
});

/* ===== 단계별 질문 (2026-12-14) ===== */
(function () {
  var tabs = document.querySelectorAll('.qna .st'), items = document.querySelectorAll('.qa');
  if (!tabs.length) return;
  function show(st) {
    tabs.forEach(function (b) { b.classList.toggle('on', b.dataset.st === st); });
    items.forEach(function (d) { d.classList.toggle('show', d.dataset.st.split(' ').indexOf(st) >= 0); });
  }
  show(tabs[0].dataset.st);
  function openQ(id) {
    var d = document.getElementById(id); if (!d || !d.classList.contains('qa')) return;
    if (!d.classList.contains('show')) show(d.dataset.st.split(' ')[0]);
    d.open = true; d.classList.remove('flash'); void d.offsetWidth; d.classList.add('flash');
    setTimeout(function () { d.scrollIntoView({behavior: 'smooth', block: 'start'}); }, 30);
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('.qna .st'); if (t) { show(t.dataset.st); return; }
    var a = e.target.closest('.qa-rel a');
    if (a) { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); openQ(a.getAttribute('href').slice(1)); return; }
    var v = e.target.closest('.qa-vid[data-yt]');
    if (v && !v.querySelector('iframe')) v.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + v.dataset.yt + '?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
  });
  items.forEach(function (d) {
    d.addEventListener('toggle', function () { if (d.open && window.gtag) gtag('event', 'qa_open', {question: d.id}); });
  });
  if (/^#q\d+$/.test(location.hash)) openQ(location.hash.slice(1));
  window.addEventListener('hashchange', function () { if (/^#q\d+$/.test(location.hash)) openQ(location.hash.slice(1)); });
})();
