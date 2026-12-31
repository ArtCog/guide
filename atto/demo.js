/* Atto Studio, демо интерфейса. Самостоятельная страница: со студией не связана, ничего не отправляет и не сохраняет. */
(() => {
const {styles, films} = window.ATTO, KANAL = 'https://t.me/iimersive';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const uzko = () => innerWidth < 861;
const P = {
  menu: 'M3.5 6h17M3.5 12h17M3.5 18h17', grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', plus: 'M12 5v14M5 12h14',
  film: 'M4 4h16v16H4zM8 4v16M16 4v16M4 12h4M16 12h4M4 8h4M16 8h4M4 16h4M16 16h4', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20c.6-3.6 3.4-5.5 7-5.5s6.4 1.9 7 5.5',
  layers: 'M12 3 3 8l9 5 9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5', star: 'M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8zM19 3v4M17 5h4M5 18v3M3.5 19.5h3',
  phone: 'M7.5 3h9v18h-9z', wide: 'M3 7h18v10H3z', wave: 'M4 10v4M8 7v10M12 4v16M16 8v8M20 10v4', pic: 'M4 4h16v16H4zM4 16l5-5 4 4 2-2 5 5M15 9h.01',
  copy: 'M8 8h12v12H8zM16 8V4H4v12h4', down: 'M6 9l6 6 6-6', left: 'M15 6l-6 6 6 6', right: 'M9 6l6 6-6 6', x: 'M6 6l12 12M18 6 6 18',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4', cube: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9', doc: 'M6 3h8l4 4v14H6zM9 11h6M9 15h6',
  loop: 'M4 11V9a3 3 0 0 1 3-3h12l-3-3M20 13v2a3 3 0 0 1-3 3H5l3 3', prev: 'M6 5v14M19 5 9 12l10 7z', next: 'M18 5v14M5 5l10 7-10 7z',
  vol: 'M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11', mute: 'M4 9v6h4l5 4V5L8 9zM17 10l4 4M21 10l-4 4', full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', note: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5'
};
const i = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${n === 'play' ? '<path d="M7 5l12 7-12 7z" fill="currentColor"/>' : n === 'pause' ? '<path d="M8 5v14M16 5v14" stroke-width="3.5"/>' : `<path d="${P[n]}"/>`}</svg>`;
const znak = '<svg class="znak" aria-hidden="true"><use href="#ochki"/></svg>';
const vr = (s, d = 2) => {
  s = Math.max(0, s); const m = Math.floor(s / 60), r = s - m * 60;
  return m + ':' + (d ? r.toFixed(d).padStart(3 + d, '0') : String(Math.floor(r)).padStart(2, '0'));
};
const mn = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c;

const REZH = {
  live: {t: 'Монтаж', i: 'film', kto: 'В кадре вы', chto: 'монтаж видео', ph: 'Ваши пожелания к монтажу (необязательно)', golos: ['video', 'text', 'file'], src: 'Добавить видео', srcOk: 'moj-dubl.mp4', nado: 'добавить видео', primer: 'Живой монтаж, крупные слова по смыслу, без лишних эффектов.', stil: 'v84', film: 'lime'},
  character: {t: 'ИИ-персонаж', i: 'user', kto: 'В кадре ИИ-персонаж', chto: 'графика вокруг персонажа', ph: 'Что скажет персонаж? Введите текст для озвучки...', golos: ['text', 'file'], src: 'Картинка персонажа', srcOk: 'geroj.png', nado: 'вставить текст', primer: 'Осторожно! Эти четыре программы бесплатны, и корпорациям это не нравится.', stil: 'a85', film: 'lime'},
  faceless: {t: 'Без ведущего', i: 'layers', kto: 'В кадре предметы', chto: '3D', ph: 'Введите текст для закадрового голоса...', golos: ['text', 'file', 'none'], nado: 'вставить текст', primer: 'Кто-то переписал диспетчер задач с нуля. И он открывается быстрее, чем ты моргнёшь.', stil: 'm95', film: 'argus'},
  cartoon: {t: 'Мультфильм', i: 'star', kto: 'В кадре нарисованные герои', chto: 'мультфильм', ph: 'Введите текст, который прозвучит в мультфильме...', golos: ['text', 'file', 'none'], nado: 'вставить текст', primer: 'Жил-был кот, который решил научиться монтажу.', stil: 'c01', film: 'oruzhie'}
};
const GOLOS = {video: ['Голос из видео', 'голос из видео'], text: ['Озвучить текст', 'текст озвучит ИИ-голос'], file: ['Аудиофайл', 'голос из записи'], none: ['Без слов', 'без слов']};
const MAT = ['Скриншот сайта', 'Логотип', 'Фото товара', 'Короткое видео'];
const PRIMER = 'В демо подставили файл-пример, ничего не загружается';
const st = {rezh: 'live', tekst: {}, golos: {}, src: {}, stil: {}, vid: '9:16', graf: '3D', mat: new Set(), vkl: 'presety', obr: '', q: '', vse: false, poisk: false, zametki: '', zam: {}};
const R = () => REZH[st.rezh], golos = () => st.golos[st.rezh] || R().golos[0], stil = () => styles[st.rezh].find(s => s[0] === st.stil[st.rezh]);
const cvet = n => `linear-gradient(${150 + n * 13}deg,hsl(${n * 47 % 360} 55% 34%),hsl(${(n * 47 + 70) % 360} 60% 17%))`;

/* ---------- уведомление и окно ---------- */
let tt, prezhde;
const toast = (t, kn, f) => {
  const e = $('#toast');
  e.innerHTML = `<span>${esc(t)}</span>${kn ? `<button>${esc(kn)}</button>` : ''}`;
  if (kn) $('button', e).onclick = () => {e.classList.remove('da'); f();};
  e.classList.add('da'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('da'), kn ? 6500 : 2600);
};
const zakryt = () => {
  if (!$('.fon')) return;
  $('#sloj').innerHTML = ''; document.body.style.overflow = '';
  if (prezhde?.isConnected) prezhde.focus({preventScroll: true});
};
const okno = (h, cls = '') => {
  if (!$('.fon')) prezhde = document.activeElement;
  $('#toast').classList.remove('da');
  $('#sloj').innerHTML = `<div class="fon"><div class="okno ${cls}" role="dialog" aria-modal="true" tabindex="-1">${h}</div></div>`;
  document.body.style.overflow = 'hidden';
  $('.fon').onclick = e => {if (e.target.matches('.fon') || e.target.closest('[data-x]')) zakryt();};
  $('.okno').focus({preventScroll: true});
  return $('.okno');
};
const krest = `<button class="ib" data-x aria-label="Закрыть">${i('x')}</button>`;
const kop = async (t, ok) => {
  try {await navigator.clipboard.writeText(t); toast(ok);} catch {
    const a = Object.assign(document.createElement('textarea'), {value: t}); document.body.append(a); a.select();
    const da = document.execCommand('copy'); a.remove(); toast(da ? ok : 'Браузер не дал скопировать');
  }
};

/* ---------- что попробовать ---------- */
const kuda = h => {if (location.hash === h) put(); else location.hash = h;};
const GID = [
  ['rezh', 'Переключи режим', () => kuda('#new')],
  ['stil', 'Выбери стиль', () => {kuda('#new'); setTimeout(() => $('.shapka')?.scrollIntoView({behavior: 'smooth', block: 'start'}), 80);}],
  ['zad', 'Собери задание', () => {kuda('#new'); setTimeout(zapolnit, 80);}],
  ['film', 'Включи готовый ролик', () => kuda('#film/lime')],
  ['zam', 'Оставь замечание к сцене', () => {kuda('#film/lime'); setTimeout(() => {$('[data-insp=zam]')?.click(); const t = $('.insp textarea'); t?.scrollIntoView({block: 'center'}); t?.focus();}, 120);}]
];
const sdel = new Set(); let svern = uzko();
const gid = () => {
  const vse = sdel.size === GID.length, e = $('#gid');
  e.className = svern ? 'sv' : '';
  e.innerHTML = `<button class="g0" aria-expanded="${!svern}" aria-label="Что попробовать, ${sdel.size} из ${GID.length}">${vse ? 'Всё потрогал' : 'Что попробовать'}<small>${sdel.size}/${GID.length}</small></button>
    <ul>${GID.map(([k, t]) => `<li class="${sdel.has(k) ? 'ok' : ''}"><button data-g="${k}"><i>${sdel.has(k) ? '✓' : ''}</i>${t}</button></li>`).join('')}</ul>
    ${vse ? `<div class="fin">Это демо, полная версия скоро. Поставь ⚡ под постом, и я расскажу подробнее.<a class="btn main" href="${KANAL}" target="_blank" rel="noopener">Открыть канал</a></div>` : ''}`;
  $('.g0', e).onclick = () => {svern = !svern; gid();};
  $$('[data-g]', e).forEach(b => b.onclick = () => {if (uzko()) svern = true; GID.find(x => x[0] === b.dataset.g)[2](); gid();});
};
const otm = k => {if (sdel.has(k)) return; sdel.add(k); if (sdel.size === GID.length) svern = uzko(); gid();};

/* ---------- шапка и меню ---------- */
const zakrMenu = () => {$$('.menu').forEach(m => m.remove()); $$('[aria-expanded=true]:not(.g0)').forEach(b => b.setAttribute('aria-expanded', 'false'));};
const menu = (kn, punkty, vybrano) => {
  const bylo = kn.getAttribute('aria-expanded') === 'true'; zakrMenu(); if (bylo) return;
  kn.setAttribute('aria-expanded', 'true');
  const m = document.createElement('div'); m.className = 'menu';
  m.innerHTML = punkty.map(([ic, t], k) => `<button data-k="${k}" ${vybrano ? `role="menuitemradio" aria-checked="${vybrano(k)}"` : ''}>${ic ? i(ic) : ''}${esc(t)}</button>`).join('');
  kn.parentElement.append(m);
  const r = m.getBoundingClientRect(); if (r.right > innerWidth - 8) m.style.left = innerWidth - 8 - r.right + 'px';
  m.onclick = e => {
    const b = e.target.closest('[data-k]'); if (!b) return; e.stopPropagation();
    if (punkty[b.dataset.k][2]() === 'ostavit') b.setAttribute('aria-checked', vybrano(+b.dataset.k)); else zakrMenu();
  };
};
const ITOG = '<div class="itog"><p><b>2,5 млн+</b>просмотров</p><p><b>4 000+</b>подписчиков</p><p><b>2 недели</b>на всё</p></div>';
const shapka = (put_, pravo) => {
  $('#top').innerHTML = `<div class="pop"><button class="ib" data-burger aria-label="Меню" aria-expanded="false">${i('menu')}</button></div><a class="brand" href="#new">${znak}<span>Atto Studio</span></a><span class="demo">Демо<em>полная версия скоро</em></span>${put_ ? `<span class="put"><i>/</i>${esc(put_)}</span>` : ''}<span class="sp"></span>${pravo}`;
  $('[data-burger]').onclick = e => menu(e.currentTarget, [['plus', 'Новый ролик', () => {location.hash = '#new';}], ['grid', 'Мои ролики', () => {location.hash = '#films';}], ['note', 'Заметки агенту', () => {location.hash = '#zametki';}]]);
};
const knMoi = `<a class="btn" href="#films" aria-label="Мои ролики">${i('grid')}<span class="bt">Мои ролики</span></a>`;

/* ---------- новый ролик ---------- */
const nehvataet = () => {
  const a = [];
  if (st.rezh === 'live' ? !st.src.live : golos() === 'text' && !(st.tekst[st.rezh] || '').trim()) a.push(R().nado);
  if (st.rezh !== 'live' && golos() === 'file' && !st.src[st.rezh + 'g']) a.push('добавить запись');
  if (st.vkl === 'presety' ? !stil() : !st.obr) a.push(st.vkl === 'presety' ? 'выбрать стиль' : 'добавить образец');
  return a;
};
const stroka = () => `${R().kto}, ${GOLOS[golos()][1]}, ${st.rezh === 'faceless' ? st.graf : R().chto}`;
const ostalos = () => {const a = nehvataet(), e = $('.ost'); if (e) e.textContent = a.length ? 'Осталось ' + a.join(' и ') : 'Всё готово, можно копировать задание';};
const linza = () => {
  const s = st.vkl === 'presety' && stil(), e = $('.linza'); e.classList.toggle('est', !!s);
  e.innerHTML = !s ? `${znak}<p>${st.vkl === 'presety' ? 'Выберите стиль ниже' : st.obr ? 'Стиль возьмём с образца' : 'Добавьте образец ниже'}</p>`
    : st.rezh === 'cartoon' ? `<div class="plitka risunok" style="position:absolute;inset:0;width:100%;height:100%;--f:${cvet(s[1])}">${znak}</div><p>${esc(s[2])}</p>`
    : `<video src="media/${s[0]}.mp4" poster="media/${s[0]}.jpg" muted loop autoplay playsinline></video><p>${esc(s[2])}</p>`;
  $('video', e)?.play().catch(() => {});
};
const novyj = () => {
  document.body.className = 'v-new'; const r = R();
  shapka('Новый ролик', knMoi);
  const presety = st.vkl === 'presety';
  $('#app').innerHTML = `<div class="new"><section class="vstup"><div><h2>Не верьте на слово, потыкайте сами</h2><p>Переключайте режимы, листайте стили, включайте <a href="#films">готовые ролики</a></p></div>${ITOG}</section><section class="hero"><div class="linza"></div><div class="karta"><h1>Что снимаем?</h1>
  <div class="tabs" role="tablist">${Object.entries(REZH).map(([k, x]) => `<button role="tab" data-rezh="${k}" aria-selected="${k === st.rezh}">${i(x.i)}${x.t}</button>`).join('')}</div>
  <p class="stroka">${stroka()}</p><textarea aria-label="Текст" placeholder="${r.ph}">${esc(st.tekst[st.rezh] || '')}</textarea>
  <div class="chips">
    <div class="pop"><button class="btn" data-m="vid" aria-expanded="false">${i(st.vid === '9:16' ? 'phone' : 'wide')}${st.vid}${i('down')}</button></div>
    <div class="pop"><button class="btn" data-m="golos" aria-expanded="false">${i('wave')}${GOLOS[golos()][0]}${i('down')}</button></div>
    <div class="pop"><button class="btn" data-m="mat" aria-expanded="false">${i('pic')}Материалы${st.mat.size ? ' · ' + st.mat.size : ''}</button></div>
    ${st.rezh === 'faceless' ? `<div class="seg teplo" role="group" aria-label="Графика">${['2D', '3D'].map(g => `<button data-graf="${g}" aria-pressed="${g === st.graf}">${i(g === '2D' ? 'layers' : 'cube')}${g}</button>`).join('')}</div>` : ''}
  </div>
  <div class="niz">${r.src ? `<button class="btn" data-src>${st.src[st.rezh] ? i('film') + r.srcOk + i('x') : i('plus') + r.src}</button>` : ''}${st.rezh !== 'live' && golos() === 'file' ? `<button class="btn" data-srcg>${st.src[st.rezh + 'g'] ? i('wave') + 'golos.wav' + i('x') : i('plus') + 'Добавить запись'}</button>` : ''}<button class="btn main" data-zad>Скопировать задание${i('copy')}</button></div></div></section>
  <section><div class="shapka"><h2>Стиль${presety ? `<small>${styles[st.rezh].length}</small>` : ''}</h2>
  <div class="seg" role="group" aria-label="Откуда стиль"><button data-vkl="presety" aria-pressed="${presety}">${i('grid')}Пресеты</button><button data-vkl="obrazec" aria-pressed="${!presety}">${i('film')}По образцу</button></div><span class="ost" role="status"></span>
  ${presety ? `${st.poisk ? `<label class="poisk kp">${i('search')}<input type="search" aria-label="Найти стиль" placeholder="Название, номер" value="${esc(st.q)}"></label>` : `<button class="btn kp kv" data-poisk aria-label="Найти стиль">${i('search')}</button>`}${st.rezh === 'cartoon' ? '' : `<button class="btn kv" data-vse aria-pressed="${st.vse}" aria-label="${st.vse ? 'Остановить примеры' : 'Запустить все примеры'}">${i(st.vse ? 'pause' : 'play')}</button>`}` : ''}</div>
  <div id="spisok"></div></section></div>`;
  linza(); ostalos(); spisok();
  const a = $('#app'); a.onclick = klik;
  a.oninput = e => {
    if (e.target.matches('.karta textarea')) {st.tekst[st.rezh] = e.target.value; ostalos();}
    if (e.target.matches('.poisk input')) {st.q = e.target.value; spisok();}
    if (e.target.matches('.pole')) {st.obr = e.target.value.trim(); ostalos();}
  };
};
const igraj = p => {
  if ($('video', p) || st.rezh === 'cartoon') return;
  const v = document.createElement('video');
  v.muted = v.loop = v.playsInline = true; v.src = `media/${p.dataset.id}.mp4`; v.style.opacity = 0; v.onplaying = () => {v.style.opacity = 1;};
  $('img', p)?.after(v); v.play().catch(() => {});
};
const stop = p => {const v = $('video', p); if (v) {v.pause(); v.removeAttribute('src'); v.load(); v.remove();}};
const nab = new IntersectionObserver(es => es.forEach(e => {if (st.vse && e.isIntersecting) igraj(e.target); else stop(e.target);}));
const plitka = ([id, n, t]) => {
  const vyb = st.stil[st.rezh] === id, ris = st.rezh === 'cartoon';
  return `<article class="plitka ${vyb ? 'vyb' : ''} ${ris ? 'risunok' : ''}" data-id="${id}" style="--f:${cvet(n)}">${ris ? znak : `<img src="media/${id}.jpg" alt="" loading="lazy" decoding="async">`}<button class="vzyat" aria-pressed="${vyb}" aria-label="№ ${n} · ${esc(t)}">${esc(t)}</button><span class="n" aria-hidden="true">${n}</span>${ris ? '' : `<button class="gl" aria-label="Просмотр: ${esc(t)}">${i('play')}</button>`}</article>`;
};
const spisok = () => {
  nab.disconnect(); const e = $('#spisok');
  if (st.vkl === 'obrazec') {
    e.innerHTML = `<div class="pusto obrazec"><b>Какой ролик взять за образец?</b>Возьмём стиль, шрифты и ритм монтажа. Сам ролик в кадр не попадёт.<div><input class="pole" aria-label="Ссылка на образец" placeholder="Ссылка на YouTube, TikTok или видео" value="${esc(st.obr)}"><span>или</span><button class="btn" data-obr>${i('plus')}Загрузить видео</button></div></div>`;
    return;
  }
  const q = st.q.trim().toLowerCase(), a = styles[st.rezh].filter(s => !q || s[2].toLowerCase().includes(q) || String(s[1]) === q);
  e.innerHTML = a.length ? `<div class="setka ${st.rezh === 'faceless' ? 'krupno' : ''}">${a.map(plitka).join('')}</div>${st.rezh === 'cartoon' ? '<p class="tiho" style="margin-top:18px">В демо у мультфильмов только названия стилей. Примеры с видео есть в трёх других режимах.</p>' : ''}` : '<div class="pusto">Такого стиля нет. Попробуйте другое слово или номер.</div>';
  const mysh = matchMedia('(hover:hover)').matches;
  $$('.plitka', e).forEach(p => {nab.observe(p); if (mysh) {p.onmouseenter = () => igraj(p); p.onmouseleave = () => {if (!st.vse) stop(p);};}});
};
const vybrat = id => {
  st.stil[st.rezh] = id;
  $$('#spisok .plitka').forEach(p => {const da = p.dataset.id === id; p.classList.toggle('vyb', da); $('.vzyat', p).setAttribute('aria-pressed', da);});
  linza(); ostalos(); otm('stil');
  if (uzko()) toast(`Стиль «${stil()[2]}» выбран`, 'К заданию', () => scrollTo({top: 0, behavior: 'smooth'}));
};
const zapolnit = () => {
  const r = R();
  if (st.rezh === 'live') st.src.live = true;
  if (golos() === 'file') st.src[st.rezh + 'g'] = true;
  if (!(st.tekst[st.rezh] || '').trim()) st.tekst[st.rezh] = r.primer;
  if (st.vkl === 'obrazec' && !st.obr) st.obr = 'obrazec.mp4';
  if (st.vkl === 'presety' && !stil()) st.stil[st.rezh] = r.stil;
  novyj(); scrollTo({top: 0, behavior: 'smooth'}); toast('Подставил пример. Теперь жми «Скопировать задание»');
};
const zadanie = () => {
  const s = stil(), t = (st.tekst[st.rezh] || '').trim();
  return ['Собери ролик в Atto Studio.', `${stroka().replace('кадре вы', 'кадре я')}.`, `Кадр: ${st.vid}.`,
    st.vkl === 'presety' ? `Стиль: № ${s[1]} · ${s[2]}.` : `Образец: ${st.obr}. Взять стиль, шрифты и ритм.`,
    st.src[st.rezh] && R().src ? `Файл: ${R().srcOk}.` : '', st.src[st.rezh + 'g'] && golos() === 'file' ? 'Голос: golos.wav.' : '',
    st.mat.size ? `Материалы: ${[...st.mat].map(k => MAT[k].toLowerCase()).join(', ')}.` : '',
    t ? `${st.rezh === 'live' ? 'Пожелания' : 'Текст'}: ${t}` : ''].filter(Boolean).join('\n');
};
const SHAGI = [['Вставляешь задание агенту', 'Claude Code или Codex на твоём компьютере'], ['Смотришь план и кадры', 'Правишь словами, руками ничего не двигаешь'], ['Забираешь готовый MP4', 'Со звуком, 1080×1920']];
const pokazZad = () => {
  const f = films.find(x => x.id === R().film), t = zadanie(); otm('zad');
  const o = okno(`<header>Задание готово${krest}</header><pre>${esc(t)}</pre><ol class="shagi">${SHAGI.map((x, k) => `<li><i>${k + 1}</i><span><b>${x[0]}</b>${x[1]}</span></li>`).join('')}</ol><div class="ryad"><button class="btn" data-kop>${i('copy')}Скопировать</button><button class="btn main" data-gotov>${i('play')}Смотреть готовый ролик</button></div><p class="tiho" style="margin-top:13px">В демо новый ролик не собирается. Откроется тот, что уже сделан в студии в режиме «${f.mode}».</p>`, 'shir');
  $('[data-kop]', o).onclick = () => kop(t, 'Задание скопировано');
  $('[data-gotov]', o).onclick = () => {zakryt(); location.hash = '#film/' + f.id;};
};
const prosmotr = id => {
  const a = styles[st.rezh], k = a.findIndex(s => s[0] === id), s = a[k];
  const o = okno(`<header>№ ${s[1]} · ${esc(s[2])}${krest}</header><div class="prosm"><button class="ib" data-d="-1" aria-label="Предыдущий стиль">${i('left')}</button><video src="media/${id}.mp4" poster="media/${id}.jpg" muted loop autoplay playsinline></video><button class="ib" data-d="1" aria-label="Следующий стиль">${i('right')}</button></div><button class="btn main" data-ok>Выбрать стиль</button>`);
  $('video', o).play().catch(() => {});
  $$('[data-d]', o).forEach(b => b.onclick = () => prosmotr(a[(k + +b.dataset.d + a.length) % a.length][0]));
  $('[data-ok]', o).onclick = () => {zakryt(); vybrat(id);};
};
const klik = e => {
  const b = e.target.closest('button'); if (!b || b.closest('.menu')) return;
  const d = b.dataset, p = b.closest('.plitka'), g = st.rezh + 'g';
  if (d.rezh) {const x = $('.tabs').scrollLeft; st.rezh = d.rezh; st.q = ''; novyj(); $('.tabs').scrollLeft = x; $('.tabs [aria-selected=true]').scrollIntoView({block: 'nearest', inline: 'nearest'}); otm('rezh');}
  else if (d.graf) {st.graf = d.graf; novyj();}
  else if (d.vkl) {st.vkl = d.vkl; novyj();}
  else if ('poisk' in d) {st.poisk = true; novyj(); $('.poisk input').focus();}
  else if ('vse' in d) {st.vse = !st.vse; novyj();}
  else if ('src' in d) {st.src[st.rezh] = !st.src[st.rezh]; novyj(); if (st.src[st.rezh]) toast(PRIMER);}
  else if ('srcg' in d) {st.src[g] = !st.src[g]; novyj(); if (st.src[g]) toast(PRIMER);}
  else if ('obr' in d) {st.obr = 'obrazec.mp4'; novyj(); toast(PRIMER);}
  else if ('zad' in d) {
    const a = nehvataet(); if (!a.length) return pokazZad();
    const o = $('.ost'); o.classList.remove('trj'); void o.offsetWidth; o.classList.add('trj');
    toast('Осталось ' + a.join(' и '), 'Заполнить примером', zapolnit);
  }
  else if (d.m === 'vid') menu(b, [['phone', '9:16 · Вертикальный', () => {st.vid = '9:16'; novyj();}], ['wide', '16:9 · Горизонтальный', () => {st.vid = '16:9'; novyj();}]], k => k === +(st.vid === '16:9'));
  else if (d.m === 'golos') menu(b, R().golos.map(x => ['', GOLOS[x][0], () => {st.golos[st.rezh] = x; novyj();}]), k => R().golos[k] === golos());
  else if (d.m === 'mat') menu(b, MAT.map((m, k) => ['pic', m, () => {if (!st.mat.delete(k)) st.mat.add(k); b.lastChild.data = 'Материалы' + (st.mat.size ? ' · ' + st.mat.size : ''); return 'ostavit';}]), k => st.mat.has(k));
  else if (p && b.matches('.gl')) prosmotr(p.dataset.id);
  else if (p) vybrat(p.dataset.id);
};

/* ---------- мои ролики ---------- */
const imya = f => f.title.replace(/,$/, '');
const spisokRolikov = () => {
  document.body.className = 'v-films'; shapka('', `<a class="btn" href="#new" aria-label="Новый ролик">${i('plus')}<span class="bt">Новый ролик</span></a>`);
  $('#app').onclick = $('#app').oninput = null;
  $('#app').innerHTML = `<div class="films"><h1>Мои ролики <small>${films.length}</small></h1><p class="tih">2,5 млн+ просмотров<span> · 4 000+ подписчиков</span> за 2 недели</p><div class="rolls">${films.map(f => `<a class="roll" href="#film/${f.id}"><span class="ob"><img src="media/${f.id}.jpg" alt=""><span class="t">${i('play')}${vr(f.dur, 0)}</span></span><b>${esc(imya(f))}</b><span>Видео · ${f.mode}</span></a>`).join('')}</div></div>`;
};

/* ---------- ролик ---------- */
let ubrat = () => {};
const rolik = id => {
  const f = films.find(x => x.id === id); if (!f) {location.replace('#films'); return;}
  const S = f.scenes, N = S.length, zam = st.zam[id] ??= [];
  let cur = -1, petlya = false, insp = 'tekst', vid = 'video', skor = 1, zhiv = -1, raf;
  document.body.className = 'v-film'; if (!svern) {svern = true; gid();}
  const sprite = k => `background-image:url(media/${id}-sceny.jpg);background-size:${N * 100}% 100%;background-position:${k / (N - 1) * 100}% 0`;
  const nn = k => String(k + 1).padStart(2, '0');
  shapka(imya(f), `<button class="btn rim" data-brif aria-label="Бриф">${i('doc')}<span class="bt">Бриф</span></button>${knMoi}`);
  $('#app').oninput = $('#app').onclick = null;
  $('#app').innerHTML = `<div class="film">
  <section class="sceny" aria-label="Сцены"><header>Сцены<small>${N}</small></header><label class="poisk">${i('search')}<input type="search" placeholder="Найти сцену" aria-label="Найти сцену"></label>
    <button class="ves" data-s="-1" aria-current="true">Весь ролик<small>${vr(f.dur, 0)}</small></button>
    <div class="spis">${S.map((s, k) => `<button class="scena" data-s="${k}"><span class="kadr" style="${sprite(k)}"></span><span>${esc(s[0])}<small>${vr(s[1])}</small></span></button>`).join('')}</div></section>
  <section class="stol" aria-label="Плеер"><div class="verh"><span class="gde">${uzko() ? esc(imya(f)) : 'Весь ролик'}</span><button class="btn vesk" data-s="-1" hidden>Весь ролик</button><span class="sp"></span><div class="seg"><button data-vid="video" aria-pressed="true">Видео</button><button data-vid="kadry" aria-pressed="false">Стоп-кадры</button></div></div>
    <div class="ekran"><div class="ram"><video src="media/${id}.mp4" poster="media/${id}.jpg" playsinline preload="metadata"></video><span class="bolsh">${i('play')}</span></div><div class="kadry" hidden>${S.map((s, k) => `<button data-s="${k}" aria-label="${esc(s[0])}" style="${sprite(k)}">${nn(k)}</button>`).join('')}</div></div>
    <div class="pult"><div class="kn"><div><span class="vr"></span><button class="ib" data-petlya aria-label="Повтор" aria-pressed="false">${i('loop')}</button></div><div><button class="ib" data-sh="-1" aria-label="Предыдущая сцена">${i('prev')}</button><button class="pusk" aria-label="Пуск"></button><button class="ib" data-sh="1" aria-label="Следующая сцена">${i('next')}</button></div><div><button class="skor" aria-label="Скорость">1×</button><button class="ib" data-zvuk aria-label="Звук">${i('vol')}</button><button class="ib" data-full aria-label="Во весь экран">${i('full')}</button></div></div>
      <div class="lenta" role="slider" tabindex="0" aria-label="Время" aria-valuemin="0" aria-valuemax="${Math.round(f.dur)}" style="background-image:url(media/${id}-lenta.jpg)"><i></i><b></b></div>
      <div class="dol">${S.map((s, k) => `<button data-s="${k}" style="flex:${(s[2] - s[1]).toFixed(2)} 1 0" title="${esc(s[0])}">${nn(k)}</button>`).join('')}</div></div></section>
  <section class="insp" aria-label="Текст и замечания"><div class="seg"><button data-insp="tekst" aria-pressed="true">Текст</button><button data-insp="zam" aria-pressed="false">Замечания</button></div><div class="tel"></div></section></div>`;
  const a = $('.film'), v = $('video', a), L = $('.lenta', a);
  const gran = () => cur < 0 ? [0, f.dur] : [S[cur][1], S[cur][2]];
  const gde = () => cur < 0 ? (uzko() ? imya(f) : 'Весь ролик') : `Сцена ${cur + 1} · ${S[cur][0]}`;
  const vesTekst = () => cur < 0 ? S.map(s => s[3]).join(' ') : S[cur][3];
  const tik = () => {
    const t = v.currentTime, p = Math.min(100, t / f.dur * 100) + '%';
    $('i', L).style.width = p; $('b', L).style.left = p; L.setAttribute('aria-valuenow', Math.round(t)); L.setAttribute('aria-valuetext', vr(t, 0));
    $('.vr', a).innerHTML = `${vr(t)} <span>/ ${vr(f.dur)}</span>`; const m = $('.mom', a); if (m) m.textContent = vr(t);
    let k = S.findIndex(s => t < s[2] - .01); if (k < 0) k = N - 1;
    if (k !== zhiv) {
      zhiv = k;
      $$('.dol button', a).forEach((b, j) => b.setAttribute('aria-current', j === k));
      $$('.tekst span', a).forEach(x => x.classList.toggle('zv', +x.dataset.f === k));
      const x = $('.tekst .zv', a), T = $('.tekst', a);
      if (uzko()) {const d = $('.dol', a), b = d.children[k]; d.scrollTo({left: b.offsetLeft - d.offsetLeft - d.offsetWidth / 2, behavior: 'smooth'});}
      else if (x && !v.paused) T.scrollTo({top: x.offsetTop - T.offsetTop - T.clientHeight / 2, behavior: 'smooth'});
    }
    if (cur >= 0 && !v.paused && t >= S[cur][2] - .03) {if (petlya) v.currentTime = S[cur][1]; else {v.pause(); v.currentTime = Math.max(S[cur][1], S[cur][2] - .05);}}
  };
  const pokazInsp = () => {
    const zag = pr => `<div class="zag"><span>${esc(gde())}</span><span class="sch">${pr}</span></div>`;
    $('.tel', a).innerHTML = insp === 'tekst'
      ? `${zag(vesTekst().split(/\s+/).length + ' сл.')}<div class="blok"><div class="tekst">${S.map((s, k) => cur < 0 || cur === k ? `<span data-f="${k}">${esc(s[3])}</span> ` : '').join('')}</div><div class="r"><button class="btn" data-kt>${i('copy')}Скопировать</button><span class="tiho">Нажми на фразу</span></div></div>`
      : `${zag(zam.length)}<div class="blok"><textarea aria-label="Замечание" placeholder="Что нужно изменить в этом кадре или фрагменте?"></textarea><div class="r"><span class="tiho">К моменту <span class="mom"></span></span><button class="btn main" data-sz>Сохранить</button></div></div>${zam.length ? `<div class="zag ist"><span>История</span><button data-ka>Скопировать для агента</button></div>${zam.map((z, k) => `<button class="zam" data-z="${k}"><b>${vr(z[0])}</b><span>${esc(z[1])}</span></button>`).join('')}` : '<p class="tiho net">Замечаний пока нет. Напиши, например: «Сделай слово крупнее».</p>'}`;
    $$('u', L).forEach(x => x.remove()); zam.forEach(z => L.insertAdjacentHTML('beforeend', `<u style="left:${z[0] / f.dur * 100}%"></u>`));
    zhiv = -1; tik();
  };
  const otmetka = () => {$$('.ves,.scena', a).forEach(b => b.setAttribute('aria-current', +b.dataset.s === cur)); $('.gde', a).textContent = gde(); $('.vesk', a).hidden = cur < 0; v.loop = petlya && cur < 0;};
  const knopka = () => {const ide = !v.paused; $('.ram', a).classList.toggle('idet', ide); $('.pusk', a).innerHTML = i(ide ? 'pause' : 'play'); $('.pusk', a).setAttribute('aria-label', ide ? 'Пауза' : 'Пуск');};
  const smen = x => {vid = x; if (x === 'kadry') v.pause(); $('.ram', a).hidden = x === 'kadry'; $('.kadry', a).hidden = x !== 'kadry'; $$('[data-vid]', a).forEach(b => b.setAttribute('aria-pressed', b.dataset.vid === x));};
  const pusk = () => {if (!v.paused) {v.pause(); return;} if (vid === 'kadry') smen('video'); const [s, e] = gran(); if (v.currentTime >= e - .08 || v.currentTime < s - .05) v.currentTime = s; v.play().catch(() => {});};
  const vyb = (k, play) => {
    cur = k; otmetka(); v.currentTime = k < 0 ? 0 : S[k][1] + .01; if (vid === 'kadry') smen('video'); pokazInsp();
    const el = $(`.scena[data-s="${k}"]`, a), c = $('.spis', a);
    if (el && uzko()) c.scrollTo({left: el.offsetLeft - c.offsetLeft - c.offsetWidth / 2 + 43, behavior: 'smooth'}); else el?.scrollIntoView({block: 'nearest'});
    if (play) v.play().catch(() => {});
  };
  a.onclick = e => {
    const fr = e.target.closest('[data-f]'), b = e.target.closest('button');
    if (fr) {v.currentTime = S[fr.dataset.f][1] + .01; tik(); return;}
    if (e.target.closest('.ram')) {pusk(); return;}
    if (!b) return; const d = b.dataset;
    if (d.s) vyb(+d.s, vid === 'kadry' || !v.paused);
    else if (b.matches('.pusk')) pusk();
    else if (d.vid) smen(d.vid);
    else if (d.sh) {const k = Math.max(0, Math.min(N - 1, (cur < 0 ? zhiv : cur) + +d.sh)); if (cur < 0) {v.currentTime = S[k][1] + .01; tik();} else vyb(k, !v.paused);}
    else if ('petlya' in d) {petlya = !petlya; b.classList.toggle('vkl', petlya); b.setAttribute('aria-pressed', petlya); v.loop = petlya && cur < 0;}
    else if (b.matches('.skor')) {skor = {1: 1.5, 1.5: 2, 2: .5, .5: 1}[skor]; v.playbackRate = skor; b.textContent = skor + '×';}
    else if ('zvuk' in d) {v.muted = !v.muted; b.innerHTML = i(v.muted ? 'mute' : 'vol');}
    else if ('full' in d) (v.requestFullscreen || v.webkitEnterFullscreen)?.call(v);
    else if (d.insp) {insp = d.insp; $$('[data-insp]', a).forEach(x => x.setAttribute('aria-pressed', x.dataset.insp === insp)); pokazInsp();}
    else if ('kt' in d) kop(vesTekst(), 'Текст скопирован');
    else if ('sz' in d) {
      const t = $('.insp textarea', a).value.trim(); if (!t) {$('.insp textarea', a).focus(); toast('Напиши, что изменить'); return;}
      zam.push([v.currentTime, t]); zam.sort((x, y) => x[0] - y[0]); pokazInsp(); otm('zam'); toast('Сохранено. В студии агент поправит эту сцену');
    }
    else if ('ka' in d) kop(`Правки к ролику «${imya(f)}»:\n` + zam.map(z => `${vr(z[0])} ${z[1]}`).join('\n'), 'Правки скопированы для агента');
    else if (d.z) {v.currentTime = zam[d.z][0]; tik();}
  };
  $('.sceny input', a).oninput = e => {const q = e.target.value.trim().toLowerCase(); $$('.scena', a).forEach((b, k) => {b.hidden = !!q && !(S[k][0] + ' ' + S[k][3]).toLowerCase().includes(q);});};
  const naLente = e => {
    const r = L.getBoundingClientRect(); if (cur >= 0) {cur = -1; otmetka(); pokazInsp();}
    v.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * f.dur; tik();
  };
  L.onpointerdown = e => {L.setPointerCapture(e.pointerId); naLente(e); L.onpointermove = naLente;};
  L.onpointerup = L.onpointercancel = () => {L.onpointermove = null;};
  $('[data-brif]').onclick = () => {
    const o = okno(`<header>Бриф ролика${krest}</header><ol class="shagi">${[['Режим', f.mode], ['Кадр', '9:16, 1080×1920'], ['Длина', `${vr(f.dur, 0)}, ${N} ${mn(N, 'сцена', 'сцены', 'сцен')}`], ['Голос', 'Озвучка по тексту'], ['Текст', S.map(s => s[3]).join(' ').slice(0, 170) + '…']].map(x => `<li><span><b>${x[0]}</b>${esc(x[1])}</span></li>`).join('')}</ol><button class="btn main" data-tak>${i('plus')}Сделать похожий</button>`);
    $('[data-tak]', o).onclick = () => {zakryt(); st.rezh = f.mode === 'ИИ-персонаж' ? 'character' : 'faceless'; st.vkl = 'presety'; st.stil[st.rezh] = R().stil; location.hash = '#new';};
  };
  const krug = () => {tik(); raf = requestAnimationFrame(krug);};
  v.onplay = () => {knopka(); otm('film'); cancelAnimationFrame(raf); krug();};
  v.onpause = v.onended = () => {knopka(); cancelAnimationFrame(raf); tik();};
  v.onseeked = v.onloadedmetadata = tik;
  const klav = e => {
    if (e.target.matches('input,textarea') || $('.fon')) return;
    if (e.code === 'Space' && !e.target.closest('button,a')) {e.preventDefault(); pusk();}
    if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') {e.preventDefault(); v.currentTime = Math.max(0, Math.min(f.dur, v.currentTime + (e.code === 'ArrowLeft' ? -1 : 1)));}
  };
  document.addEventListener('keydown', klav);
  ubrat = () => {document.removeEventListener('keydown', klav); cancelAnimationFrame(raf); v.onpause = v.onseeked = null; v.pause(); v.removeAttribute('src'); v.load(); ubrat = () => {};};
  knopka(); pokazInsp();
};

/* ---------- заметки агенту ---------- */
const ZAM = ['В конце ролика всегда призыв в мой Telegram-канал', 'Сохранять авторские тезисы и финал дословно', 'Объяснять простыми словами, без сложного жаргона', 'Спокойный экспертный тон, без крика'];
const zametki = () => {
  document.body.className = 'v-zam'; shapka('Заметки агенту', knMoi); const a = $('#app');
  a.innerHTML = `<div class="zametki"><h1>Личные заметки для агента</h1><p class="tiho">Призыв в конце, тон речи или стоп-слова. Агент прочитает их перед каждым роликом.</p><div class="blok"><textarea maxlength="4000" placeholder="Заметок нет" aria-label="Заметки">${esc(st.zametki)}</textarea><div class="r"><span class="tiho sc">${st.zametki.length} / 4000</span><button class="btn main" data-sohr>Сохранить</button></div></div><b>Быстро добавить</b><div class="bystro">${ZAM.map((z, k) => `<button class="btn" data-b="${k}">${i('plus')}${z}</button>`).join('')}</div></div>`;
  a.oninput = e => {st.zametki = e.target.value; $('.sc').textContent = st.zametki.length + ' / 4000';};
  a.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.b) {const z = ZAM[b.dataset.b]; if (!st.zametki.includes(z)) {st.zametki = (st.zametki ? st.zametki + '\n' : '') + z + '.'; zametki();}}
    else if ('sohr' in b.dataset) toast('В демо заметки живут до закрытия страницы');
  };
};

/* ---------- общее ---------- */
document.addEventListener('pointerdown', e => {if (!e.target.closest('.pop')) zakrMenu();});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {if ($('.menu')) zakrMenu(); else zakryt();}
  if (e.key !== 'Tab' || !$('.okno')) return;
  const f = $$('button,a', $('.okno')), na = document.activeElement; if (!f.length) return;
  if (e.shiftKey && (na === f[0] || na === $('.okno'))) {e.preventDefault(); f.at(-1).focus();}
  else if (!e.shiftKey && na === f.at(-1)) {e.preventDefault(); f[0].focus();}
});
function put() {
  ubrat(); nab.disconnect(); zakryt(); zakrMenu(); scrollTo(0, 0);
  const h = location.hash.slice(1);
  if (h.startsWith('film/')) rolik(h.slice(5)); else if (h === 'films') spisokRolikov(); else if (h === 'zametki') zametki(); else novyj();
}
addEventListener('hashchange', put); put(); gid();
})();
