(() => {
  'use strict';

  const pairs = [
    {
      id: 1,
      title: 'Позолоченные протяжки',
      url: 'https://www.ozon.ru/product/f-jewelry-sergi-protyazhki-serebro-925-pozolochennye-dlinnye-4437252893/?at=1vGt1YSllyBfVVL1r0Mpxu73IaPdMg5g&is_apparel_size_selected=true&sh=nIMipNaYNg',
    },
    {
      id: 2,
      title: 'Серебряные конго с фианитами',
      url: 'https://www.ozon.ru/product/skazka-natali-romanovoi-sergi-serebro-925-zhenskie-sergi-kongo-s-kamnyami-fianitami-1546707646/?at=1vGt1Q2uA_R8hY0uysLBGv0DM13EllqX&is_apparel_size_selected=true&sh=nIMipJCMsw',
      favorite: true,
    },
    {
      id: 3,
      title: 'Круглые серьги с фианитами',
      url: 'https://www.ozon.ru/product/sergi-koltsa-kruglye-s-fianitami-serebro-925-s-rodiem-zashchelka-3324229660/?at=1vGt1TtLyiwOPTNYBTYyLeeshWyzNr1I&sh=nIMipJCMsw',
    },
    {
      id: 4,
      title: 'Асимметричные серьги-веточки',
      url: 'https://www.ozon.ru/product/pokrovsky-jewelry-sergi-zhenskie-serebro-925-pozolochennye-kaff-gvozdik-assimetriya-klaymbery-1778195384/?at=1vGt1Ume9vfqUop0PnwKBgOW9jWWwwgK&is_apparel_size_selected=true&sh=nIMipNaYNg',
      favorite: true,
    },
    {
      id: 5,
      title: 'Серьги с прямоугольными звеньями',
      url: 'https://www.ozon.ru/product/sergi-zhenskie-dlinnye-serebro-925-tsepi-s-kamnem-fianit-serebryanye-lamponi-932131070/?at=1vGt1RESFF-iQXUPptQmq28SXqL2ZTZy&is_apparel_size_selected=true&sh=nIMipNaYNg',
    },
    {
      id: 6,
      title: 'Протяжки с клевером',
      url: 'https://www.ozon.ru/product/sergi-serebro-925-proby-pozolochennye-prodevki-na-tsepochkah-klever-s-fianitami-veronika-2979050159/?at=1vGt1NpkmIkZtd1Oq1BzOsGg9NN-tamR&is_apparel_size_selected=true&sh=nIMipNaYNg',
    },
    {
      id: 7,
      title: 'Серьги с фианитом и завитком',
      url: 'https://www.ozon.ru/product/shishkina-sergi-zhenskie-serebro-925-proby-s-fianitom-pod-brilliant-1587485438/?at=1vGt1YdQRug6wyx9vh4ZYYsiaKwvkvht&sh=nIMipJCMsw',
    },
    {
      id: 8,
      title: 'Серьги SOKOLOV с фианитами',
      url: 'https://www.ozon.ru/product/sergi-serebro-925-sokolov-s-fianitami-13-mm-1604120737/?at=1vGt1ROXb0WlSv9NhBBpcZol-s5HFNf2&is_apparel_size_selected=true&sh=nIMipJCMsw',
    },
    {
      id: 9,
      title: 'Позолоченные кольца с камнями',
      url: 'https://www.ozon.ru/product/luchshe-zolota-sergi-3469921211/?at=1vGt1N5oXqApQK7AaXfQ4Vt65vmbJ5QS&is_apparel_size_selected=true&sh=nIMipJCMsw',
    },
    {
      id: 10,
      title: 'Дорожка из пяти камней',
      url: 'https://www.ozon.ru/product/skazka-natali-romanovoi-sergi-dorozhka-s-kamnem-serebro-925-1618734249/?at=1vGt1-bdQs6squSbfU96PmzLuQ8OESaX&is_apparel_size_selected=true&sh=nIMipFxUSg',
    },
    {
      id: 11,
      title: 'Длинные серьги с цепочками',
      url: 'https://www.ozon.ru/product/sergi-dlinnye-serebro-925-visyachie-serebryanye-s-kamnyami-fianitami-1631910186/?at=1vGt1VVWbw6dLo0n8uRFPjHFwvWXjU1d&is_apparel_size_selected=true&sh=nIMipJCMsw',
      favorite: true,
    },
    {
      id: 12,
      title: 'Дорожка из трёх камней',
      url: 'https://www.ozon.ru/product/sergi-serebryanye-zhenskie-dorozhki-s-fianitami-angliyskiy-zamok-serebro-925-proby-618041569/?at=1vGt1TPA-O1uyVirAGzCmSmArCg5tCLs&is_apparel_size_selected=true&sh=nIMipFxUSg',
      favorite: true,
    },
  ];

  const storageKey = `earring-selection:v1:${new URL('.', location.href).pathname}`;
  const elements = Object.fromEntries(
    Array.from(document.querySelectorAll('[id]'), (element) => [element.id, element]),
  );
  const grid = elements['card-grid'];
  const rules = elements.rules;
  const state = readDraft();
  let showValidation = false;

  function readDraft() {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch {
      // The form still works when browser storage is unavailable.
    }

    const answers = {};
    for (const { id } of pairs) {
      const answer = saved.answers?.[id];
      answers[id] = {
        verdict: ['yes', 'no'].includes(answer?.verdict) ? answer.verdict : '',
        score: Number.isInteger(answer?.score) && answer.score >= 1 && answer.score <= 5
          ? answer.score : 0,
        comment: typeof answer?.comment === 'string' ? answer.comment : '',
      };
    }

    const complete = pairs.every(({ id }) => answers[id].verdict);
    const stage = complete && ['final', 'result'].includes(saved.stage) ? saved.stage : 'review';
    const savedSelection = Array.isArray(saved.selected) ? saved.selected : [];
    const selected = new Set(
      pairs
        .filter(({ id }) => answers[id].verdict === 'yes' && savedSelection.includes(id))
        .map(({ id }) => id),
    );
    return { answers, selected, stage, rulesSeen: saved.rulesSeen === true };
  }

  function saveDraft() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ ...state, selected: [...state.selected] }));
    } catch {
      // Continue with the in-memory draft.
    }
  }

  function pluralPairs(count) {
    if (count === 1) return 'пара';
    if (count >= 2 && count <= 4) return 'пары';
    return 'пар';
  }

  function updateScore(stars, score) {
    for (const star of stars.querySelectorAll('button')) {
      const value = Number(star.dataset.score);
      star.textContent = value <= score ? '★' : '☆';
      star.setAttribute('aria-pressed', String(value === score));
    }
  }

  function createCard(pair, index) {
    const card = elements['pair-template'].content.firstElementChild.cloneNode(true);
    const photo = card.querySelector('.pair-photo');
    const photoLink = card.querySelector('.photo-link');
    const photoPath = `./assets/pair-${String(pair.id).padStart(2, '0')}.webp`;
    const title = card.querySelector('.pair-title');
    const verdict = card.querySelector('.verdict');
    const rating = card.querySelector('.rating-row');
    const commentField = card.querySelector('.comment-field');
    const finalChoice = card.querySelector('.final-choice');
    const answer = state.answers[pair.id];
    const isReview = state.stage === 'review';

    title.textContent = pair.title;
    title.id = `pair-title-${pair.id}`;
    card.setAttribute('aria-labelledby', title.id);
    card.querySelector('.pair-number').textContent = `№ ${pair.id}`;
    card.querySelector('.favorite').hidden = !pair.favorite;
    photo.loading = index < 3 ? 'eager' : 'lazy';
    photo.src = photoPath;
    photoLink.href = pair.url;
    photoLink.setAttribute(
      'aria-label',
      `Открыть на Ozon пару № ${pair.id}. ${pair.title}${pair.favorite ? '. Мне особенно понравились' : ''}`,
    );

    if (isReview) {
      finalChoice.remove();
      for (const input of verdict.querySelectorAll('input')) {
        input.name = `verdict-${pair.id}`;
        input.checked = input.value === answer.verdict;
        input.addEventListener('change', () => {
          answer.verdict = input.value;
          if (input.value === 'no') state.selected.delete(pair.id);
          card.classList.remove('needs-answer');
          saveDraft();
          updateProgress();
        });
      }

      const stars = rating.querySelector('.stars');
      updateScore(stars, answer.score);
      stars.addEventListener('click', (event) => {
        const star = event.target.closest('button');
        if (!star) return;
        const score = Number(star.dataset.score);
        answer.score = answer.score === score ? 0 : score;
        updateScore(stars, answer.score);
        saveDraft();
      });

      const comment = commentField.querySelector('textarea');
      comment.id = `comment-${pair.id}`;
      commentField.querySelector('label').htmlFor = comment.id;
      comment.value = answer.comment;
      comment.addEventListener('input', () => {
        answer.comment = comment.value;
        saveDraft();
      });
    } else {
      verdict.remove();
      rating.remove();
      commentField.remove();
      finalChoice.hidden = false;
      const checkbox = finalChoice.querySelector('input');
      const label = finalChoice.querySelector('span');

      function updateFinalChoice() {
        label.textContent = checkbox.checked ? 'Пара выбрана' : 'Выбрать пару';
        checkbox.setAttribute('aria-label', `${label.textContent}. № ${pair.id}, ${pair.title}`);
      }

      checkbox.checked = state.selected.has(pair.id);
      updateFinalChoice();
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) state.selected.add(pair.id);
        else state.selected.delete(pair.id);
        updateFinalChoice();
        saveDraft();
        updateProgress();
      });
    }

    card.dataset.pairId = pair.id;
    return card;
  }

  function updateProgress() {
    const progressBar = elements['progress-bar'];
    const finished = pairs.filter(({ id }) => state.answers[id].verdict).length;
    const review = state.stage === 'review';
    const eligible = pairs.filter(({ id }) => state.answers[id].verdict === 'yes').length;
    elements['progress-label'].textContent = review
      ? `Ответы: ${finished} из ${pairs.length}`
      : `Выбрано: ${state.selected.size} из ${eligible}`;
    progressBar.hidden = !review;
    progressBar.value = finished;
    const remaining = pairs.length - finished;
    elements.validation.textContent = review && showValidation && remaining
      ? `Ответь ещё для ${remaining} ${remaining === 1 ? 'пары' : 'пар'}.` : '';
  }

  function createReport() {
    const finalists = pairs.filter(({ id }) => state.selected.has(id));
    const accepted = pairs.filter(({ id }) => state.answers[id].verdict === 'yes').length;
    const finalLines = finalists.map(({ id, title }) => `№ ${id} — ${title}`);
    const firstStageLines = pairs.map(({ id, title }) => {
      const { verdict, score, comment } = state.answers[id];
      const rating = score ? `${score}/5` : '—';
      const note = comment.trim() ? comment.trim().replace(/\n/g, '\n  ') : '—';
      return `№ ${id} — ${title}\n  Ответ: ${verdict === 'yes' ? 'Да' : 'Нет'} · Оценка: ${rating}\n  Комментарий: ${note}`;
    });

    return [
      'Результаты отбора серёг',
      '',
      `Финальный выбор · ${finalists.length} ${pluralPairs(finalists.length)}`,
      ...(finalists.length ? finalLines : ['Ни одна пара не выбрана.']),
      '',
      `Первый этап · «Да» — ${accepted}, «Нет» — ${pairs.length - accepted}`,
      '',
      firstStageLines.join('\n\n'),
    ].join('\n');
  }

  function render() {
    const isReview = state.stage === 'review';
    const isResult = state.stage === 'result';
    const showPairs = isReview ? pairs : pairs.filter(({ id }) => state.answers[id].verdict === 'yes');
    elements['stage-label'].textContent = isResult ? 'Отбор завершён' : `Этап ${isReview ? 1 : 2} из 2`;
    elements['page-title'].textContent = isReview ? 'Какие серьги тебе нравятся?'
      : isResult ? 'Результаты сохранены' : 'Выбери фаворитов';
    elements['page-description'].textContent = isReview
      ? 'Ответь «Да» или «Нет» для каждой пары. Оценку и комментарий можно оставить по желанию.'
      : isResult ? 'Скопируй итог и пришли его личным сообщением.'
        : 'Здесь пары с ответом «Да». Отметь любые из них или сохрани итог с пустым выбором.';
    if (isReview) elements['step-review'].setAttribute('aria-current', 'step');
    else elements['step-review'].removeAttribute('aria-current');
    if (state.stage === 'final') elements['step-final'].setAttribute('aria-current', 'step');
    else elements['step-final'].removeAttribute('aria-current');

    elements.catalog.hidden = isResult;
    elements.result.hidden = !isResult;
    elements['action-bar'].hidden = isResult;
    if (isResult) {
      elements.report.value = createReport();
      elements['copy-status'].textContent = '';
      grid.replaceChildren();
      return;
    }

    elements['catalog-title'].textContent = isReview ? 'Все пары' : 'Пары с ответом «Да»';
    elements['catalog-count'].textContent = `${showPairs.length} ${pluralPairs(showPairs.length)}`;
    elements['empty-state'].hidden = showPairs.length !== 0;
    elements.back.hidden = isReview;
    elements['continue-label'].textContent = isReview ? 'Следующий этап' : 'Сохранить результаты';
    elements['continue-icon'].textContent = isReview ? '→' : '✓';
    grid.replaceChildren(...showPairs.map(createCard));
    updateProgress();
  }

  function goTo(stage) {
    state.stage = stage;
    showValidation = false;
    saveDraft();
    render();
    window.scrollTo(0, 0);
    elements['page-title'].focus({ preventScroll: true });
  }

  elements.continue.addEventListener('click', () => {
    if (state.stage === 'final') {
      goTo('result');
      return;
    }

    const firstMissing = pairs.find(({ id }) => !state.answers[id].verdict);
    if (!firstMissing) {
      goTo('final');
      return;
    }

    showValidation = true;
    for (const card of grid.children) {
      card.classList.toggle('needs-answer', !state.answers[card.dataset.pairId].verdict);
    }
    updateProgress();
    const firstVerdict = grid.querySelector(`[data-pair-id="${firstMissing.id}"] .verdict`);
    firstVerdict.scrollIntoView({ block: 'center' });
    firstVerdict.querySelector('input').focus({ preventScroll: true });
  });

  elements.back.addEventListener('click', () => goTo('review'));
  elements['edit-results'].addEventListener('click', () => goTo('final'));
  elements['show-rules'].addEventListener('click', () => rules.showModal());
  elements['close-rules'].addEventListener('click', () => rules.close());
  elements['accept-rules'].addEventListener('click', () => rules.close());
  rules.addEventListener('close', () => {
    state.rulesSeen = true;
    saveDraft();
    elements['show-rules'].focus({ preventScroll: true });
  });

  elements['copy-results'].addEventListener('click', async () => {
    const report = elements.report;
    const status = elements['copy-status'];
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(report.value);
        status.textContent = 'Итог скопирован.';
        return;
      } catch {
        // Use the selected report if clipboard permissions are unavailable.
      }
    }

    report.focus();
    report.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      // The selected text is available for manual copying.
    }
    if (copied) elements['copy-results'].focus({ preventScroll: true });
    status.textContent = copied ? 'Итог скопирован.' : 'Текст выделен. Скопируй его через меню браузера.';
  });

  render();
  if (!state.rulesSeen) rules.showModal();
})();
