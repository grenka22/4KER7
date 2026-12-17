(() => {
  'use strict';

  const pairs = [
    {
      id: 1,
      productId: '2606669391',
      title: 'Серебряные кольца с камнями',
      url: 'https://www.ozon.ru/product/sergi-koltsa-zhenskie-serebro-925-s-kamnyami-yuvelirnye-2606669391/?at=1mKu1NhF4MHzFxLi67TmEKKi225l_EuK&is_apparel_size_selected=true&sh=nIMipHh1Ew',
    },
    {
      id: 2,
      productId: '470222695',
      title: 'Серебряные конго с подвесками',
      url: 'https://www.ozon.ru/product/sergi-koltsa-serebro-925-zhenskie-kongo-serebryanye-s-podveskami-470222695/?at=1mKu1YVOFO0d8AK_7DNnBJ8t7HaQ8Gm0&is_apparel_size_selected=true&sh=nIMipHh1Ew',
    },
    {
      id: 3,
      productId: '1068377282',
      title: 'Длинные блестящие серьги',
      url: 'https://www.ozon.ru/product/sergi-zhenskie-blestyashchie-dlinnye-sergi-1068377282/?at=1mKu1ZAQF9eiMerdBikkv3UjRjIZv2Yh&is_apparel_size_selected=true&sh=nIMipHh1Ew',
    },
    {
      id: 4,
      productId: '4783972558',
      title: 'Кольца с подвесками-сердечками',
      url: 'https://www.ozon.ru/product/sergi-4783972558/?at=1mKu1WVXZq5Iv4lygo0BsChc6b8UD_t7&is_apparel_size_selected=true&sh=nIMipHh1Ew',
    },
    {
      id: 5,
      productId: '1639805361',
      title: 'Серебряные протяжки-цепочки',
      url: 'https://www.ozon.ru/product/sergi-dlinnye-serebro-925-protyazhki-zhenskie-serebryanye-tsepochki-1639805361/?at=1mKu1Nx8nsedijuFOFhppPzoagB7o3vi&is_apparel_size_selected=true&sh=nIMipHh1Ew',
    },
    {
      id: 6,
      productId: '1380376641',
      title: 'Длинные протяжки с бабочкой',
      url: 'https://www.ozon.ru/product/sergi-zhenskie-bizhuteriya-dlinnye-visyachie-protyazhki-s-babochkoy-pod-serebro-1380376641/?at=1mKu1PV5wilAd-p2Ue_FrSqx819Njay3&is_apparel_size_selected=true&sh=nIMipHh1Ew',
    },
    {
      id: 7,
      productId: '3745251058',
      title: 'Круглые конго под серебро',
      url: 'https://www.ozon.ru/product/sergi-zhenskie-bizhuteriya-koltsa-kruglye-kongo-pod-serebro-3745251058/?at=1mKu1PBVLljemUDfnSxeoqt1sDbgM2JX&is_apparel_size_selected=true&sh=nIMipHh1Ew',
    },
    {
      id: 8,
      productId: '3425453164',
      title: 'Гвоздики с длинными цепочками',
      url: 'https://www.ozon.ru/product/sergi-gvozdiki-dlinnye-tsepochki-3425453164/?at=1mKu1Pxhu4GPOgtMA5dxXBw4DLMYGPhY&is_apparel_size_selected=true&sh=nIMipHh1Ew',
    },
    {
      id: 9,
      productId: '5675688500',
      title: 'Серьги-капли',
      url: 'https://www.ozon.ru/product/sergi-bizhuteriya-kapli-5675688500/?at=1mKu1PCVuU5iNW3YaNSDsIxqMvD_l-kR&is_apparel_size_selected=true&sh=nIMipHh1Ew',
    },
    {
      id: 10,
      productId: '1848977252',
      title: 'Комплект украшений MARLEX',
      url: 'https://www.ozon.ru/product/marlex-komplekt-ukrasheniy-iskusstvennyy-kamen-1848977252/?at=1mKu1WJ1-olFK_QIsd8rbJda2ohPoEi2&is_apparel_size_selected=true&sh=nIMipHh1Ew',
    },
    {
      id: 11,
      productId: '2855479501',
      title: 'Гвоздики-сердечки под серебро',
      url: 'https://www.ozon.ru/product/sergi-zhenskie-bizhuteriya-gvozdiki-serdechki-pod-serebro-2855479501/?at=1mKu1Z0nthdb26FG92odwM-7PGDH-yNF&is_apparel_size_selected=true&sh=nIMipHh1Ew',
    },
    {
      id: 12,
      productId: '1572446852',
      title: 'Серьги с цирконами',
      url: 'https://www.ozon.ru/product/sergi-zhenskie-bizhuteriya-1572446852/?at=1mKu1TlHUU7MXGNBpMeCgIY-NKudrZrs&is_apparel_size_selected=true&sh=nIMipHh1Ew',
    },
  ];

  const storagePrefix = `earring-selection:v1:${new URL('.', location.href).pathname}:`;
  const collectionId = pairs.map(({ productId }) => productId).join(',');
  const previousCollectionId = pairs.map(({ id, productId }) => id === 10 ? '5675688500' : productId).join(',');
  const storageKey = storagePrefix + collectionId;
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
      const currentDraft = localStorage.getItem(storageKey);
      if (currentDraft !== null) {
        saved = JSON.parse(currentDraft) || {};
      } else {
        // The previous collection had the same earrings in slots 9 and 10.
        saved = JSON.parse(localStorage.getItem(storagePrefix + previousCollectionId)) || {};
        delete saved.answers?.[10];
      }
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
    const photoPath = `./assets/${pair.productId}.webp`;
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

  elements['favorite-note'].hidden = !pairs.some(({ favorite }) => favorite);
  render();
  if (!state.rulesSeen) rules.showModal();
})();
