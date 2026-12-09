/* FisioIntegra · proposta de site · interações */
(() => {
  const WA_NUMBER = '5561998194044';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ================= Dados ================= */
  const SERVICES = [
    { key: 'ortopedica', name: 'Fisioterapia ortopédica', short: 'Ortopédica', for: 'Coluna, joelho, ombro, tendões', img: 'ortopedica',
      text: 'Tratamento de dores e lesões musculoesqueléticas, como hérnia de disco, lombalgia, tendinites, entorses e pós-operatório. O foco é aliviar a dor e devolver a mobilidade para o dia a dia.',
      tags: ['Lombalgia', 'Hérnia de disco', 'Tendinite', 'Pós-operatório'] },
    { key: 'esportiva', name: 'Reabilitação esportiva', short: 'Esportiva', for: 'Corrida, futebol, academia, lutas', img: 'esportiva',
      text: 'Atendimento para atletas e praticantes de esporte. Tratamos a lesão e treinamos força, potência e controle até o retorno seguro ao treino e à competição.',
      tags: ['Entorse de tornozelo', 'Lesão muscular', 'LCA', 'Canelite'] },
    { key: 'neurologica', name: 'Fisioterapia neurológica', short: 'Neurológica', for: 'AVC, Parkinson, lesões nervosas', img: 'neurologica',
      text: 'Reabilitação para quem convive com condições neurológicas. Trabalhamos equilíbrio, marcha, coordenação e força para recuperar movimentos e autonomia.',
      tags: ['AVC', 'Parkinson', 'Equilíbrio', 'Marcha'] },
    { key: 'geriatrica', name: 'Fisioterapia geriátrica', short: 'Geriátrica', for: 'Prevenção de quedas depois dos 60', img: 'geriatrica',
      text: 'Cuidado para a terceira idade com exercícios de força, equilíbrio e mobilidade. Menos risco de quedas e mais independência para as atividades de casa e da rua.',
      tags: ['Prevenção de quedas', 'Artrose', 'Osteoporose', 'Mobilidade'] },
    { key: 'pilates', name: 'Pilates', short: 'Pilates', for: 'Postura, força e consciência corporal', img: 'pilates',
      text: 'Pilates com aparelhos conduzido por fisioterapeutas. Fortalece o centro do corpo, melhora a postura e ajuda a manter os resultados depois da alta.',
      tags: ['Postura', 'Core', 'Flexibilidade', 'Pós-reabilitação'] },
    { key: 'rpg', name: 'RPG', short: 'RPG', for: 'Dores posturais e escoliose', img: 'rpg',
      text: 'Reeducação Postural Global: posturas de alongamento ativo que tratam as cadeias musculares como um todo. Indicada para dores crônicas, escoliose e desvios posturais.',
      tags: ['Escoliose', 'Cervicalgia', 'Desvios posturais', 'Tensão crônica'] },
    { key: 'osteopatia', name: 'Osteopatia', short: 'Osteopatia', for: 'Mobilidade articular e visceral', img: 'osteopatia',
      text: 'Técnicas manuais que avaliam e tratam articulações, músculos e vísceras de forma integrada. Boa opção para dores que mudam de lugar ou não melhoram com tratamentos isolados.',
      tags: ['Manipulação', 'Dor lombar', 'Cefaleia', 'Disfunção visceral'] },
    { key: 'acupuntura', name: 'Acupuntura', short: 'Acupuntura', for: 'Dor, tensão e ansiedade', img: 'acupuntura',
      text: 'Agulhamento em pontos específicos para controle da dor, relaxamento muscular e equilíbrio do organismo. Combina bem com a fisioterapia para acelerar a melhora.',
      tags: ['Dor crônica', 'Ansiedade', 'Tensão muscular', 'Enxaqueca'] },
    { key: 'pelvica', name: 'Fisioterapia pélvica', short: 'Pélvica', for: 'Gestação, pós-parto, incontinência', img: 'pelvica',
      text: 'Avaliação e tratamento do assoalho pélvico para mulheres e homens. Atuamos na gestação, no pós-parto, na incontinência urinária e nas dores pélvicas.',
      tags: ['Incontinência', 'Gestação', 'Pós-parto', 'Dor pélvica'] },
    { key: 'massoterapia', name: 'Massoterapia', short: 'Massoterapia', for: 'Relaxamento e alívio de tensões', img: 'massoterapia',
      text: 'Massagem terapêutica e relaxante para soltar a musculatura, aliviar o estresse e complementar o tratamento fisioterapêutico.',
      tags: ['Massagem terapêutica', 'Relaxante', 'Drenagem', 'Bem-estar'] }
  ];
  const byKey = Object.fromEntries(SERVICES.map(s => [s.key, s]));

  const LETTERS = [
    ['Individual', 'Cada plano nasce da sua avaliação, não de um protocolo pronto.'],
    ['Nome', 'Aqui você é chamado pelo nome. E os pacientes também lembram o nome de quem cuidou deles.'],
    ['Técnica', 'Terapia manual, exercício terapêutico e eletroterapia, escolhidos para o seu caso.'],
    ['Equipe', 'Fisioterapeutas, osteopata, acupunturista e especialista em RPG conversando sobre o mesmo paciente.'],
    ['Gradual', 'Do alívio da dor à volta ao treino, cada etapa tem objetivo claro e você acompanha a evolução.'],
    ['Retorno', 'Voltar a correr, a carregar o neto, a dormir sem dor. É para lá que o tratamento aponta.'],
    ['Acolhimento', 'Ambiente calmo e humanizado, da recepção à última sessão.']
  ];

  const MIX_KEYS = ['ortopedica', 'pilates', 'rpg', 'osteopatia', 'acupuntura', 'pelvica'];
  const MIX = {
    'ortopedica+pilates': ['Da reabilitação à prevenção', 'A fisioterapia trata a lesão. O Pilates mantém o resultado com força e controle para a dor não voltar.'],
    'ortopedica+rpg': ['Dor que volta tem causa postural', 'Tratamos o ponto dolorido e corrigimos a cadeia muscular que sobrecarrega aquela região.'],
    'ortopedica+osteopatia': ['Mobilidade completa', 'Exercícios para a articulação lesionada e técnicas manuais para soltar as regiões vizinhas.'],
    'ortopedica+acupuntura': ['Menos dor, mais movimento', 'A acupuntura reduz a dor e abre caminho para os exercícios renderem mais em cada sessão.'],
    'ortopedica+pelvica': ['Lombar e assoalho pélvico', 'Coluna, quadril e assoalho pélvico tratados juntos, porque fazem parte do mesmo sistema de sustentação.'],
    'pilates+rpg': ['Postura que se sustenta', 'A RPG alonga e realinha. O Pilates fortalece a nova postura para ela ficar.'],
    'osteopatia+pilates': ['Corpo solto e forte', 'A osteopatia devolve mobilidade. O Pilates transforma essa mobilidade em controle.'],
    'acupuntura+pilates': ['Corpo e mente em equilíbrio', 'Agulhas para tensão e ansiedade, Pilates para respiração, foco e consciência corporal.'],
    'pelvica+pilates': ['Gestação e pós-parto ativos', 'Assoalho pélvico preparado e abdômen recuperado com exercícios seguros para cada fase.'],
    'osteopatia+rpg': ['Alinhamento global', 'Duas abordagens que olham o corpo inteiro: postura em cadeia e mobilidade articular e visceral.'],
    'acupuntura+rpg': ['Tensões crônicas', 'A acupuntura relaxa os pontos de tensão. A RPG reorganiza a postura que os criou.'],
    'pelvica+rpg': ['Base estável', 'Postura e respiração ajustadas para o assoalho pélvico trabalhar melhor.'],
    'acupuntura+osteopatia': ['Dores difíceis de explicar', 'Quando a dor muda de lugar, duas leituras do corpo inteiro ajudam a encontrar a origem.'],
    'osteopatia+pelvica': ['Dor pélvica e lombar', 'Técnicas manuais viscerais e treino do assoalho pélvico para as dores da região.'],
    'acupuntura+pelvica': ['Cólicas e dor pélvica', 'Acupuntura no controle da dor e fisioterapia pélvica no tratamento funcional.']
  };

  const MOMENTS = [
    { mark: 'Treino', img: 'corrida', who: 'Corro, jogo ou treino e me machuquei.',
      text: 'O objetivo é tratar a lesão sem perder condicionamento e voltar ao esporte com testes que mostram quando é seguro.',
      tags: ['esportiva', 'ortopedica', 'pilates'] },
    { mark: 'Escritório', img: 'escritorio', who: 'Passo o dia sentado e a coluna reclama.',
      text: 'Dor no pescoço, nos ombros e na lombar costuma ter causa postural. Tratamos a dor e ajustamos a postura que a provoca.',
      tags: ['rpg', 'ortopedica', 'pilates'] },
    { mark: 'Gestação', img: 'pelvica', who: 'Estou gestante ou no pós-parto.',
      text: 'Preparação do assoalho pélvico para o parto, alívio das dores da gestação e recuperação do abdômen e da continência depois.',
      tags: ['pelvica', 'pilates', 'massoterapia'] },
    { mark: 'Pós-cirurgia', img: 'pos-cirurgia', who: 'Fiz uma cirurgia há pouco tempo.',
      text: 'Reabilitação pós-operatória de joelho, ombro, coluna e quadril, com progressão segura até a alta e retorno às atividades.',
      tags: ['ortopedica', 'esportiva'] },
    { mark: '60+', img: '60mais', who: 'Passei dos 60 e quero continuar ativo.',
      text: 'Força, equilíbrio e mobilidade para prevenir quedas e manter a independência em casa e na rua.',
      tags: ['geriatrica', 'pilates', 'acupuntura'] },
    { mark: 'Neurológico', img: 'geriatrica', who: 'Tive um AVC ou convivo com Parkinson.',
      text: 'Treino de marcha, equilíbrio e coordenação para recuperar movimentos e autonomia, com metas que a família acompanha.',
      tags: ['neurologica', 'geriatrica'] }
  ];

  /* ================= Topo e menu ================= */
  const top = $('.top');
  const burger = $('.top__burger');
  const menu = $('#menu');
  const onScrollTop = () => top.classList.toggle('is-stuck', window.scrollY > 30);
  onScrollTop();
  window.addEventListener('scroll', onScrollTop, { passive: true });

  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(menu.hidden));
  $$('#menu a, #menu button').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ================= Coluna de navegação ================= */
  const sections = $$('[data-spine]');
  const spineList = $('.spine__list');
  const DARK = new Set(['integra', 'pacientes', 'visita']);
  sections.forEach(sec => {
    const li = document.createElement('li');
    li.innerHTML = `<a href="#${sec.id}" aria-label="${sec.dataset.spine}"><span class="spine__dot"></span><span class="spine__tip">${sec.dataset.spine}</span></a>`;
    spineList.appendChild(li);
  });
  const spineLinks = $$('.spine__list a');
  const spineDots = $$('.spine__dot');
  const spine = $('.spine');

  const updateSpine = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    const n = spineDots.length - 1;
    // Curva em S que se endireita conforme a rolagem avança
    spineDots.forEach((d, i) => {
      const x = Math.sin((i / n) * Math.PI * 2) * 16 * (1 - p);
      d.style.transform = `translateX(${x.toFixed(2)}px)`;
    });
    const mid = innerHeight * 0.45;
    let current = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= mid) current = i; });
    spineLinks.forEach((a, i) => {
      a.classList.toggle('is-on', i === current);
      a.classList.toggle('is-past', i < current);
    });
    spine.classList.toggle('on-dark', DARK.has(sections[current].id));
  };
  updateSpine();
  window.addEventListener('scroll', updateSpine, { passive: true });
  window.addEventListener('resize', updateSpine);

  /* ================= Hero: arco de pontos do logotipo ================= */
  const svg = $('.hero__dots');
  const NS = 'http://www.w3.org/2000/svg';
  const DOTS = 19;
  const cx = 360, cy = 320, R = 300;
  const dots = [];
  for (let i = 0; i < DOTS; i++) {
    const t = i / (DOTS - 1);
    const ang = (118 + t * 124) * Math.PI / 180; // arco do lado esquerdo
    const x = cx + R * Math.cos(ang);
    const y = cy - R * Math.sin(ang);
    const r = 3 + Math.sin(t * Math.PI) * 9;
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', x.toFixed(1));
    c.setAttribute('cy', y.toFixed(1));
    c.setAttribute('r', r.toFixed(1));
    if (i < 2 || i > DOTS - 3) c.classList.add('ink');
    svg.appendChild(c);
    dots.push({ el: c, x, y, ox: 0, oy: 0, tx: 0, ty: 0 });
    setTimeout(() => c.classList.add('is-in'), reduce ? 0 : 500 + i * 55);
  }
  if (fine && !reduce) {
    const hero = $('.hero');
    let pointer = null;
    hero.addEventListener('pointermove', e => {
      const b = svg.getBoundingClientRect();
      const s = 640 / b.height;
      pointer = { x: (e.clientX - b.left) * s, y: (e.clientY - b.top) * s };
    });
    hero.addEventListener('pointerleave', () => { pointer = null; });
    const tick = () => {
      dots.forEach(d => {
        d.tx = 0; d.ty = 0;
        if (pointer) {
          const dx = d.x - pointer.x, dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            const f = (1 - dist / 130) * 34;
            d.tx = (dx / (dist || 1)) * f;
            d.ty = (dy / (dist || 1)) * f;
          }
        }
        d.ox += (d.tx - d.ox) * 0.12;
        d.oy += (d.ty - d.oy) * 0.12;
        d.el.setAttribute('transform', `translate(${d.ox.toFixed(2)} ${d.oy.toFixed(2)})`);
      });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ================= Acróstico ================= */
  const letterBtns = $$('.word__letters button');
  const meaning = $('.word__meaning');
  const selectLetter = (i) => {
    letterBtns.forEach((b, j) => b.setAttribute('aria-selected', String(i === j)));
    $('.word__term', meaning).textContent = LETTERS[i][0];
    $('.word__text', meaning).textContent = LETTERS[i][1];
    meaning.classList.remove('swap'); void meaning.offsetWidth; meaning.classList.add('swap');
  };
  letterBtns.forEach((b, i) => {
    b.addEventListener('click', () => selectLetter(i));
    if (fine) b.addEventListener('mouseenter', () => selectLetter(i));
    b.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + letterBtns.length) % letterBtns.length;
        letterBtns[n].focus(); selectLetter(n);
      }
    });
  });

  /* ================= Índice de especialidades ================= */
  const list = $('.index__list');
  SERVICES.forEach(s => {
    const li = document.createElement('li');
    li.className = 'svc';
    li.dataset.img = `assets/img/${s.img}.jpg`;
    li.innerHTML = `
      <button class="svc__row" aria-expanded="false" aria-controls="p-${s.key}">
        <span class="svc__name">${s.name}</span>
        <span class="svc__for">${s.for}</span>
        <span class="svc__plus" aria-hidden="true"></span>
      </button>
      <div class="svc__panel" id="p-${s.key}" role="region" aria-label="${s.name}">
        <div class="svc__inner">
          <div class="svc__content">
            <img src="assets/img/${s.img}.jpg" alt="${s.name} na FisioIntegra" loading="lazy">
            <div>
              <p>${s.text}</p>
              <ul>${s.tags.map(t => `<li>${t}</li>`).join('')}</ul>
              <button class="btn btn--solid" data-open-form data-service="${s.key}">Agendar ${s.short === 'RPG' ? 'RPG' : s.short.toLowerCase()}</button>
            </div>
          </div>
        </div>
      </div>`;
    list.appendChild(li);
  });
  $$('.svc').forEach(li => {
    const row = $('.svc__row', li);
    row.addEventListener('click', () => {
      const open = !li.classList.contains('is-open');
      $$('.svc.is-open').forEach(o => { o.classList.remove('is-open'); $('.svc__row', o).setAttribute('aria-expanded', 'false'); });
      li.classList.toggle('is-open', open);
      row.setAttribute('aria-expanded', String(open));
    });
  });
  // Imagem que acompanha o cursor (apenas desktop)
  if (fine) {
    const float = $('.index__float');
    const fimg = $('img', float);
    let fx = 0, fy = 0, tx = 0, ty = 0, active = false;
    $$('.svc').forEach(li => {
      const row = $('.svc__row', li);
      row.addEventListener('mouseenter', () => {
        if (li.classList.contains('is-open')) return;
        fimg.src = li.dataset.img; float.classList.add('is-on'); active = true;
      });
      row.addEventListener('mouseleave', () => { float.classList.remove('is-on'); active = false; });
      row.addEventListener('click', () => { float.classList.remove('is-on'); });
    });
    window.addEventListener('pointermove', e => { tx = e.clientX + 170; ty = e.clientY; });
    const loop = () => {
      fx += (tx - fx) * (reduce ? 1 : 0.14);
      fy += (ty - fy) * (reduce ? 1 : 0.14);
      if (active) float.style.left = fx + 'px', float.style.top = fy + 'px';
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ================= Combinações ================= */
  const chipsWrap = $('.mix__chips');
  const venn = $('.venn');
  const [va, vb] = $$('.venn__c span');
  const mixRes = $('.mix__result');
  const mixTitle = $('.mix__title'), mixText = $('.mix__text'), mixCta = $('.mix__cta');
  let picked = [];
  MIX_KEYS.forEach(k => {
    const b = document.createElement('button');
    b.className = 'chip'; b.type = 'button'; b.dataset.key = k;
    b.setAttribute('aria-pressed', 'false');
    b.textContent = byKey[k].short;
    chipsWrap.appendChild(b);
  });
  const renderMix = () => {
    $$('.chip', chipsWrap).forEach(c => c.setAttribute('aria-pressed', String(picked.includes(c.dataset.key))));
    va.textContent = picked[0] ? byKey[picked[0]].short : '';
    vb.textContent = picked[1] ? byKey[picked[1]].short : '';
    venn.classList.toggle('has-a', !!picked[0]);
    venn.classList.toggle('has-b', !!picked[1]);
    venn.classList.toggle('is-met', picked.length === 2);
    if (picked.length === 2) {
      const key = [...picked].sort().join('+');
      const alt = [...picked].sort().reverse().join('+');
      const m = MIX[key] || MIX[alt] || MIX[`${picked[0]}+${picked[1]}`] || MIX[`${picked[1]}+${picked[0]}`];
      mixTitle.textContent = m[0];
      mixText.textContent = m[1];
      mixCta.hidden = false;
      mixCta.dataset.service = picked.join(',');
    } else {
      mixTitle.textContent = picked.length ? `${byKey[picked[0]].short} e mais uma` : 'Escolha duas especialidades';
      mixText.textContent = picked.length ? 'Selecione a segunda especialidade para ver como elas se somam.' : 'Os círculos se encontram quando você seleciona a segunda.';
      mixCta.hidden = true;
    }
    mixRes.classList.remove('swap'); void mixRes.offsetWidth; mixRes.classList.add('swap');
  };
  chipsWrap.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    const k = c.dataset.key;
    if (picked.includes(k)) picked = picked.filter(x => x !== k);
    else { picked.push(k); if (picked.length > 2) picked.shift(); }
    renderMix();
  });

  /* ================= Seu momento ================= */
  const media = $('.moment__media');
  const ruler = $('#ruler');
  const marks = $('.ruler__marks');
  const mBody = $('.moment__body');
  MOMENTS.forEach((m, i) => {
    const img = new Image();
    img.src = `assets/img/${m.img}.jpg`; img.alt = m.who; img.loading = 'lazy';
    media.appendChild(img);
    const li = document.createElement('li');
    li.textContent = m.mark;
    li.addEventListener('click', () => { ruler.value = i; setMoment(i); });
    marks.appendChild(li);
  });
  let currentMoment = 0;
  const setMoment = (i) => {
    currentMoment = i;
    const m = MOMENTS[i];
    $$('img', media).forEach((im, j) => im.classList.toggle('is-on', j === i));
    $$('li', marks).forEach((li, j) => li.classList.toggle('is-on', j === i));
    $('.moment__who', mBody).textContent = m.who;
    $('.moment__text', mBody).textContent = m.text;
    $('.moment__tags', mBody).innerHTML = m.tags.map(k => `<li>${byKey[k].short}</li>`).join('');
    $('[data-from-moment]', mBody).dataset.service = m.tags.join(',');
    ruler.style.setProperty('--fill', (i / (MOMENTS.length - 1) * 100) + '%');
    ruler.setAttribute('aria-valuetext', m.mark);
    mBody.classList.remove('swap'); void mBody.offsetWidth; mBody.classList.add('swap');
  };
  ruler.addEventListener('input', () => setMoment(+ruler.value));
  setMoment(0);

  /* ================= Baralho de avaliações ================= */
  const deck = $('.deck');
  let cards = $$('.card', deck);
  const layDeck = () => cards.forEach((c, i) => c.dataset.pos = i);
  layDeck();
  let busy = false;
  const nextCard = () => {
    if (busy) return; busy = true;
    const first = cards[0];
    first.classList.add('is-leaving');
    setTimeout(() => {
      first.classList.remove('is-leaving');
      cards.push(cards.shift());
      layDeck(); busy = false;
    }, reduce ? 10 : 520);
  };
  deck.addEventListener('click', nextCard);
  deck.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nextCard(); } });

  /* ================= Revelações ao rolar ================= */
  $$('.h2:not(.hero .h2), .tools__img, .house__photo, .moment__media, .mix__stage, .visit__map').forEach(el => el.classList.add('rv'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-seen'); io.unobserve(en.target); } });
  }, { threshold: 0.2 });
  $$('.rv, .tool').forEach(el => io.observe(el));

  /* ================= Formulário de qualificação ================= */
  const modal = $('#modal');
  const form = $('.qform', modal);
  const stepsEls = $$('.qstep', form);
  const dotsEls = $$('.steps i', modal);
  const back = $('.qback', form);
  const next = $('.qnext', form);
  const done = $('.done', modal);
  const doneWa = $('.done__wa', modal);
  const planField = $('.field--plan', form);
  const svcOpts = $('[data-name="servicos"]', form);
  let step = 0;
  let lastFocus = null;
  const data = { nome: '', servicos: [], situacao: '', pagamento: '', convenio: '', periodo: '' };

  [...SERVICES.map(s => [s.key, s.short]), ['naosei', 'Ainda não sei']].forEach(([k, label]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'opt'; b.dataset.key = k; b.textContent = label;
    b.setAttribute('aria-pressed', 'false');
    svcOpts.appendChild(b);
  });
  $$('.opts:not(.opts--multi) .opt', form).forEach(b => b.setAttribute('aria-pressed', 'false'));

  const showStep = (i) => {
    step = i;
    stepsEls.forEach((s, j) => s.classList.toggle('is-on', j === i));
    dotsEls.forEach((d, j) => { d.classList.toggle('is-on', j === i); d.classList.toggle('is-done', j < i); });
    back.hidden = i === 0;
    next.textContent = i === stepsEls.length - 1 ? 'Enviar pelo WhatsApp' : 'Continuar';
    $$('.qerr', form).forEach(e => e.hidden = true);
    const focusable = $('input:not([hidden] input), .opt', stepsEls[i]);
    if (focusable) setTimeout(() => focusable.focus({ preventScroll: true }), 60);
  };

  const syncServiceButtons = () => {
    $$('.opt', svcOpts).forEach(b => b.setAttribute('aria-pressed', String(data.servicos.includes(b.dataset.key))));
  };

  const openForm = (preset) => {
    lastFocus = document.activeElement;
    if (preset) {
      data.servicos = preset.split(',').filter(k => byKey[k]);
      syncServiceButtons();
    }
    form.hidden = false; done.hidden = true;
    $('.steps', modal).hidden = false;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    showStep(0);
  };
  const closeForm = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-open-form]');
    if (t) { e.preventDefault(); setMenu(false); openForm(t.dataset.service); }
  });
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', closeForm));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) closeForm();
    if (e.key === 'Tab' && !modal.hidden) {
      const f = $$('button:not([hidden]), input:not([hidden]), a[href]', modal).filter(el => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Seleção de opções
  form.addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b) return;
    const group = b.closest('.opts');
    const name = group.dataset.name;
    if (name === 'servicos') {
      const k = b.dataset.key;
      if (data.servicos.includes(k)) data.servicos = data.servicos.filter(x => x !== k);
      else data.servicos.push(k);
      syncServiceButtons();
    } else {
      $$('.opt', group).forEach(o => o.setAttribute('aria-pressed', String(o === b)));
      data[name] = b.textContent.trim();
      if (name === 'pagamento') {
        planField.hidden = data.pagamento !== 'Convênio';
        if (!planField.hidden) setTimeout(() => $('input', planField).focus(), 50);
      }
    }
    $$('.qerr', stepsEls[step]).forEach(er => er.hidden = true);
  });

  const valid = () => {
    if (step === 0) { data.nome = form.nome.value.trim(); return data.nome.length > 1; }
    if (step === 1) return data.servicos.length > 0;
    if (step === 2) return !!data.situacao;
    if (step === 3) { data.convenio = form.convenio.value.trim(); return !!data.pagamento; }
    if (step === 4) return !!data.periodo;
    return true;
  };

  const waLink = () => {
    const svc = data.servicos.map(k => k === 'naosei' ? 'ainda não sei qual especialidade' : byKey[k].name).join(', ');
    const pay = data.pagamento === 'Convênio' ? `Convênio${data.convenio ? ` (${data.convenio})` : ''}` : 'Particular';
    const msg = [
      `Olá, FisioIntegra! Meu nome é ${data.nome}.`,
      `Tenho interesse em: ${svc}.`,
      `Situação: ${data.situacao}.`,
      `Atendimento: ${pay}.`,
      `Melhor período: ${data.periodo}.`,
      'Vim pelo site e gostaria de agendar uma avaliação.'
    ].join('\n');
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!valid()) { $('.qerr', stepsEls[step]).hidden = false; return; }
    if (step < stepsEls.length - 1) { showStep(step + 1); return; }
    const link = waLink();
    doneWa.href = link;
    window.open(link, '_blank', 'noopener');
    form.hidden = true;
    $('.steps', modal).hidden = true;
    $('.done__title', done).textContent = `Tudo certo, ${data.nome.split(' ')[0]}!`;
    done.hidden = false;
    // reinicia a animação do check
    const check = $('.done__check', done);
    check.replaceWith(check.cloneNode(true));
    setTimeout(() => doneWa.focus({ preventScroll: true }), 80);
  });
  back.addEventListener('click', () => showStep(Math.max(0, step - 1)));

  $('.done__redo', done).addEventListener('click', () => {
    Object.assign(data, { nome: '', servicos: [], situacao: '', pagamento: '', convenio: '', periodo: '' });
    form.reset();
    $$('.opt', form).forEach(o => o.setAttribute('aria-pressed', 'false'));
    planField.hidden = true;
    form.hidden = false; done.hidden = true;
    $('.steps', modal).hidden = false;
    showStep(0);
  });
})();
