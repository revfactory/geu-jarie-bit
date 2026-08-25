/* 그 자리의 빛 — available light */
(() => {
  'use strict';

  const DATA = [
    { file:'01-dawn-diner.webp',  no:'01', focus:'72% 58%', time:'04:10', light:'실내 형광등',
      title:'김 서린 유리 안쪽은<br>이미 아침이다', place:'새벽 국밥집',
      text:'유리 한 장을 두고 바깥은 아직 밤, 안쪽은 벌써 하루가 시작됐다. 숟가락을 든 손이 잠깐 멈춘 자리에서 누군가의 하루가 끝나기도 한다.',
      tags:['새벽 네 시','유리 너머'], pos:'bl', side:'left' },

    { file:'02-rain-alley.webp',  no:'02', focus:'50% 62%', time:'23:40', light:'간판과 가로등',
      title:'우산은 사람보다<br>조금 앞서 간다', place:'비 오는 상가 골목',
      text:'젖은 아스팔트가 간판을 한 번 더 켠다. 골목은 좁아서 빛이 갈 데가 없고, 그래서 바닥에 다 쏟아진다.',
      tags:['비 오는 밤','뒷모습'], pos:'tl', side:'left' },

    { file:'03-riverside.webp',   no:'03', focus:'27% 62%', time:'19:55', light:'강 건너 역광',
      title:'얼굴을 지우고<br>어깨선만 남긴다', place:'해 넘어간 강변 계단',
      text:'둘은 아무 말도 하지 않는다. 건너편에서 오는 빛이 너무 세서, 이쪽은 그냥 검은 형태로 남는 편이 낫다.',
      tags:['역광','두 사람'], pos:'tr', side:'right' },

    { file:'04-bookstore.webp',   no:'04', focus:'76% 52%', time:'15:20', light:'천장 형광등',
      title:'책장 위에만<br>불이 있다', place:'헌책방 세 번째 통로',
      text:'통로 아래쪽은 늘 어둡다. 고개를 숙이면 글자보다 종이 냄새가 먼저 온다. 여기서는 서 있는 자세가 곧 읽는 자세다.',
      tags:['오후','좁은 통로'], pos:'ml', side:'left' },

    { file:'05-market.webp',      no:'05', focus:'28% 58%', time:'05:05', light:'알전구 하나',
      title:'허리를 펴는 동작이<br>오늘의 개점이다', place:'새벽 재래시장',
      text:'전구 하나가 정수리부터 내려온다. 어깨까지만 밝고 그 아래는 그림자여서, 사람보다 손이 먼저 보인다.',
      tags:['새벽','좌판'], pos:'mr', side:'right' },

    { file:'06-subway.webp',      no:'06', focus:'68% 58%', time:'00:48', light:'차내 형광등',
      title:'창은 바깥이 아니라<br>우리를 비춘다', place:'심야 지하철 마지막 칸',
      text:'셋은 서로를 보지 않는다. 창밖이 완전히 어두워지면 유리는 거울이 되고, 앉은 사람들은 두 번씩 실려 간다.',
      tags:['심야','승객 셋'], pos:'bl', side:'left' },

    { file:'07-rooftop.webp',     no:'07', focus:'30% 64%', time:'22:30', light:'벽등 하나',
      title:'도시는 발밑에서<br>낮게 깔린다', place:'여름 밤 낮은 옥상',
      text:'플라스틱 의자 세 개가 오늘의 전부다. 벽등 하나로는 절반밖에 밝히지 못해서, 나머지 절반은 각자 알아서 어둡다.',
      tags:['여름밤','의자 셋'], pos:'tr', side:'right' },

    { file:'08-convenience.webp', no:'08', focus:'72% 58%', time:'01:15', light:'편의점 형광등',
      title:'뚜껑을 누르는 삼 분,<br>아무도 말하지 않는다', place:'편의점 앞 파라솔',
      text:'흰 빛이 위에서 곧게 떨어진다. 테이블만 환하고 얼굴 아래는 그늘이라, 이 시간에는 표정을 숨기기가 쉽다.',
      tags:['새벽 한 시','파라솔'], pos:'ml', side:'left' },

    { file:'09-old-cafe.webp',    no:'09', focus:'30% 52%', time:'16:40', light:'창으로 드는 햇빛',
      title:'빛이 테이블 위에<br>길게 눕는다', place:'오래된 동네 커피숍',
      text:'신문은 접히다 만 채로 그대로 있다. 오후의 빛은 서두르지 않고, 여기 앉은 사람들도 그 속도에 맞춰 앉아 있다.',
      tags:['오후','창가 두 자리'], pos:'mr', side:'right' },

    { file:'10-bus-stop.webp',    no:'10', focus:'30% 58%', time:'21:05', light:'형광등과 헤드라이트',
      title:'눈은 조명 아래에서만<br>하얗다', place:'겨울 밤 버스 정류장',
      text:'셋이 간격을 두고 서서 각자 다른 방향의 도로를 본다. 조명 밖으로 나간 눈송이는 떨어지는 동안 보이지 않는다.',
      tags:['겨울','기다림'], pos:'br', side:'right' },
  ];

  const DIR = 'images/';
  const $  = (s, r = document) => r.querySelector(s);
  const stage  = $('#stage');
  const places = $('#places');
  const index  = $('#index');
  const hero   = $('.hero');

  /* ── 배경 스택 ─────────────────────────────────────────── */
  DATA.forEach((d, i) => {
    const p = document.createElement('div');
    p.className = 'plate';
    p.dataset.i = i;
    const img = document.createElement('div');
    img.className = 'plate__img';
    img.style.backgroundImage = `url("${DIR}${d.file}")`;
    img.style.backgroundPosition = d.focus; // 좁은 화면에서 인물이 잘려 나가지 않게
    p.appendChild(img);
    stage.appendChild(p);
  });
  const plates = [...stage.children];

  /* ── 장면 섹션 ─────────────────────────────────────────── */
  places.innerHTML = DATA.map((d, i) => `
    <section class="place" id="p${i + 1}" data-pos="${d.pos}" data-shot="${i + 1}" data-side="${d.side}">
      <div class="plate-body">
        <span class="plate-num">${d.no}</span>
        <p class="plate-meta r"><span><b>${d.time}</b><s></s>${d.place}<s></s><i>${d.light}</i></span></p>
        <h2 class="plate-title r"><span>${d.title}</span></h2>
        <p class="plate-text r"><span>${d.text}</span></p>
        <p class="plate-tag r"><span>${d.tags.map(t => `<u>${t}</u>`).join('')}</span></p>
      </div>
    </section>`).join('');

  /* ── 인덱스 ────────────────────────────────────────────── */
  index.innerHTML = DATA.map((d, i) =>
    `<a href="#p${i + 1}" data-shot="${i + 1}"><em>${d.place}</em>${d.no}<i></i></a>`).join('');
  const links = [...index.children];

  /* ── 등장 지연 ─────────────────────────────────────────── */
  document.querySelectorAll('.place, .hero').forEach(sec => {
    sec.querySelectorAll('.r').forEach((el, i) => el.style.setProperty('--d', `${0.08 + i * 0.11}s`));
  });

  /* ── 활성 장면 추적 ────────────────────────────────────── */
  const railFill = $('#railFill'), railNum = $('#railNum'), clock = $('#clock');
  let current = -1, ticker = null;

  const setActive = shot => {
    if (shot === current) return;
    current = shot;
    const d = DATA[shot - 1];

    plates.forEach((p, i) => p.classList.toggle('is-on', i === shot - 1));
    links.forEach(a => a.classList.toggle('is-on', +a.dataset.shot === shot));
    document.body.dataset.side = d.side;
    railFill.style.height = `${(shot / DATA.length) * 100}%`;
    railNum.textContent = d.no;
  };

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      const shot = +e.target.dataset.shot;
      if (shot) setActive(shot);
      onHero(e.target === hero);
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.place, .hero').forEach(s => io.observe(s));

  /* 표제에서는 실제 시계, 장면에서는 그 사진의 시각 */
  const pad = n => String(n).padStart(2, '0');
  function onHero(isHero) {
    clearInterval(ticker);
    if (isHero) {
      const tick = () => {
        const t = new Date();
        clock.textContent = `${pad(t.getHours())}:${pad(t.getMinutes())}`;
      };
      tick();
      ticker = setInterval(tick, 20000);
    } else if (current > 0) {
      clock.textContent = DATA[current - 1].time;
    }
  }

  /* ── 키보드 이동 ───────────────────────────────────────── */
  const stops = [hero, ...document.querySelectorAll('.place'), $('.colophon')];
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const at = stops.findIndex(s => s.getBoundingClientRect().top > -window.innerHeight * 0.5);
    let to = null;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') to = Math.min(at + 1, stops.length - 1);
    else if (e.key === 'ArrowUp' || e.key === 'PageUp') to = Math.max(at - 1, 0);
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = stops.length - 1;
    if (to === null) return;
    e.preventDefault();
    stops[to].scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ── 선행 로딩 ─────────────────────────────────────────── */
  const loader = $('#loader'), fill = $('#loaderFill'), num = $('#loaderNum');
  let done = 0, finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    document.body.classList.remove('is-loading');
    loader.classList.add('is-done');
    setActive(+hero.dataset.shot);
    hero.classList.add('in');
    onHero(true);
  };

  const bump = () => {
    done += 1;
    num.textContent = String(done);
    fill.style.width = `${(done / DATA.length) * 100}%`;
    if (done >= DATA.length) setTimeout(finish, 480);
  };

  document.body.classList.add('is-loading');
  DATA.forEach(d => {
    const im = new Image();
    im.onload = im.onerror = bump;
    im.src = DIR + d.file;
  });
  setTimeout(finish, 14000); // 이미지가 안 와도 화면은 열어 준다
})();
