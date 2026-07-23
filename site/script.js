(function () {
  const storageKey = "first-conversation-model-language";
  const content = window.MODEL_CONTENT;
  const state = {
    language: getInitialLanguage(),
    tab: "quick",
    exampleFilter: "all"
  };

  const elements = {
    html: document.documentElement,
    languageButtons: Array.from(document.querySelectorAll("[data-lang]")),
    tabButtons: Array.from(document.querySelectorAll("[data-tab]")),
    views: Array.from(document.querySelectorAll("[data-view]")),
    bindings: Array.from(document.querySelectorAll("[data-bind]")),
    quick: document.querySelector('[data-render="quick"]'),
    flow: document.querySelector('[data-render="flow"]'),
    examples: document.querySelector('[data-render="examples"]'),
    exampleFilters: document.querySelector('[data-render="exampleFilters"]'),
    recovery: document.querySelector('[data-render="recovery"]')
  };

  init();

  function init() {
    elements.languageButtons.forEach((button) => {
      button.addEventListener("click", () => setLanguage(button.dataset.lang));
    });

    elements.tabButtons.forEach((button) => {
      button.addEventListener("click", () => setTab(button.dataset.tab));
      button.addEventListener("keydown", handleTabKeydown);
    });

    render();
  }

  function getInitialLanguage() {
    const savedLanguage = readStorage(storageKey);
    if (savedLanguage && content.languages[savedLanguage]) {
      return savedLanguage;
    }
    return content.defaultLanguage;
  }

  function setLanguage(language) {
    if (!content.languages[language]) {
      return;
    }
    state.language = language;
    writeStorage(storageKey, language);
    render();
  }

  function setTab(tab) {
    state.tab = tab;
    renderTabs();
  }

  function handleTabKeydown(event) {
    const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (!keys.includes(event.key)) {
      return;
    }

    event.preventDefault();

    const currentIndex = elements.tabButtons.findIndex((button) => button.dataset.tab === state.tab);
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % elements.tabButtons.length;
    }

    if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + elements.tabButtons.length) % elements.tabButtons.length;
    }

    if (event.key === "Home") {
      nextIndex = 0;
    }

    if (event.key === "End") {
      nextIndex = elements.tabButtons.length - 1;
    }

    const nextButton = elements.tabButtons[nextIndex];
    setTab(nextButton.dataset.tab);
    nextButton.focus();
  }

  function render() {
    renderLanguage();
    renderBindings();
    renderTabs();
    renderQuick();
    renderFlow();
    renderExampleFilters();
    renderExamples();
    renderRecovery();
  }

  function currentCopy() {
    return content.languages[state.language];
  }

  function renderLanguage() {
    elements.html.lang = state.language;
    elements.languageButtons.forEach((button) => {
      const isActive = button.dataset.lang === state.language;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function renderBindings() {
    const copy = currentCopy();
    elements.bindings.forEach((node) => {
      const key = node.dataset.bind;
      node.textContent = copy[key] || copy.headings[key] || "";
    });

    elements.tabButtons.forEach((button) => {
      button.textContent = copy.tabs[button.dataset.tab];
    });
  }

  function renderTabs() {
    elements.tabButtons.forEach((button) => {
      const isActive = button.dataset.tab === state.tab;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
      button.setAttribute("tabindex", isActive ? "0" : "-1");
    });

    elements.views.forEach((view) => {
      const isActive = view.dataset.view === state.tab;
      view.classList.toggle("is-active", isActive);
      view.hidden = !isActive;
    });
  }

  function renderQuick() {
    const copy = currentCopy();
    if (!copy.quick.length) {
      elements.quick.innerHTML = renderEmptyState(copy.empty.quick);
      return;
    }

    elements.quick.innerHTML = copy.quick
      .map((card) => {
        const accentClass = card.accent ? ` quick-card--${card.accent}` : "";
        return `
          <article class="quick-card${accentClass}">
            <h2>${escapeHtml(card.title)}</h2>
            <p>${escapeHtml(card.body)}</p>
            ${renderList(card.items)}
          </article>
        `;
      })
      .join("");
  }

  function renderFlow() {
    const copy = currentCopy();
    if (!copy.flow.length) {
      elements.flow.innerHTML = renderEmptyState(copy.empty.flow);
      return;
    }

    elements.flow.innerHTML = copy.flow
      .map((stage, index) => {
        const isOpen = index === 0 ? " open" : "";
        return `
          <details class="flow-stage"${isOpen}>
            <summary>
              <span class="flow-stage__number">${escapeHtml(stage.stage)}</span>
              <span class="flow-stage__title">${escapeHtml(stage.title)}</span>
            </summary>
            <div class="flow-stage__body">
              <div class="flow-stage__goal">
                <span>${escapeHtml(stage.goal)}</span>
              </div>
              <div class="flow-stage__columns">
                ${renderNamedList(copy.labels.do, stage.do, "do")}
                ${renderNamedList(copy.labels.avoid, stage.avoid, "avoid")}
              </div>
              <div class="flow-stage__example">
                <span>${escapeHtml(copy.labels.example)}</span>
                <p>${escapeHtml(stage.example)}</p>
              </div>
            </div>
          </details>
        `;
      })
      .join("");
  }

  function renderExampleFilters() {
    const copy = currentCopy();
    const filters = Object.entries(copy.filters);

    elements.exampleFilters.innerHTML = filters
      .map(([id, label]) => {
        const activeClass = id === state.exampleFilter ? " is-active" : "";
        return `<button class="filter-chip${activeClass}" type="button" data-filter="${id}">${escapeHtml(label)}</button>`;
      })
      .join("");

    elements.exampleFilters.querySelectorAll("[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        state.exampleFilter = button.dataset.filter;
        renderExampleFilters();
        renderExamples();
      });
    });
  }

  function renderExamples() {
    const copy = currentCopy();
    const examples =
      state.exampleFilter === "all"
        ? copy.examples
        : copy.examples.filter((example) => example.category === state.exampleFilter);

    if (!examples.length) {
      elements.examples.innerHTML = renderEmptyState(copy.empty.examples);
      return;
    }

    elements.examples.innerHTML = examples
      .map((example, index) => {
        const isOpen = index === 0 ? " open" : "";
        return `
          <details class="example-card"${isOpen}>
            <summary>
              <span class="example-card__meta">
                <span>${escapeHtml(copy.filters[example.category])}</span>
                <span class="risk-label risk-label--${escapeHtml(example.risk)}">${escapeHtml(copy.risks[example.risk])}</span>
              </span>
              <span class="example-card__title">${escapeHtml(example.title)}</span>
            </summary>
            <div class="example-card__body">
              ${renderDefinition(copy.labels.when, example.when)}
              ${renderDefinition(copy.labels.avoid, example.avoid)}
              ${renderDefinition(copy.labels.line, example.line, "line")}
              ${renderDefinition(copy.labels.why, example.why)}
            </div>
          </details>
        `;
      })
      .join("");
  }

  function renderRecovery() {
    const copy = currentCopy();
    if (!copy.recovery.length) {
      elements.recovery.innerHTML = renderEmptyState(copy.empty.recovery);
      return;
    }

    elements.recovery.innerHTML = `
      <div class="recovery-grid">
        ${copy.recovery.map((item) => renderRecoveryCard(item, copy)).join("")}
      </div>
      <section class="nonverbal-panel">
        <div class="nonverbal-panel__heading">
          <h2>${escapeHtml(copy.labels.nonverbal)}</h2>
        </div>
        <div class="nonverbal-grid">
          ${copy.nonverbal.map((item) => renderNonverbalCard(item)).join("")}
        </div>
      </section>
    `;
  }

  function renderEmptyState(text) {
    return `
      <div class="empty-state">
        <div class="empty-state__marker" aria-hidden="true"></div>
        <p>${escapeHtml(text)}</p>
      </div>
    `;
  }

  function renderList(items) {
    if (!items || !items.length) {
      return "";
    }

    return `
      <ul>
        ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    `;
  }

  function renderNamedList(title, items, type) {
    return `
      <section class="mini-list mini-list--${type}">
        <h3>${escapeHtml(title)}</h3>
        ${renderList(items)}
      </section>
    `;
  }

  function renderDefinition(title, value, type) {
    const typeClass = type ? ` definition--${type}` : "";
    return `
      <section class="definition${typeClass}">
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(value)}</p>
      </section>
    `;
  }

  function renderRecoveryCard(item, copy) {
    return `
      <article class="recovery-card">
        <h2>${escapeHtml(item.situation)}</h2>
        ${renderDefinition(copy.labels.action, item.action)}
        ${renderDefinition(copy.labels.line, item.line, "line")}
      </article>
    `;
  }

  function renderNonverbalCard(item) {
    return `
      <article class="nonverbal-card">
        <div class="distance-diagram distance-diagram--${escapeHtml(item.diagram)}" aria-hidden="true">
          <span class="person person--you"></span>
          <span class="person person--her"></span>
          <span class="exit-line"></span>
          <span class="movement-line"></span>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.body)}</p>
      </article>
    `;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_error) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_error) {
      // Preference persistence is optional; the viewer should still work.
    }
  }
})();
