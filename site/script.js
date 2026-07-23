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
    });

    render();
  }

  function getInitialLanguage() {
    const savedLanguage = localStorage.getItem(storageKey);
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
    localStorage.setItem(storageKey, language);
    render();
  }

  function setTab(tab) {
    state.tab = tab;
    renderTabs();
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
    });

    elements.views.forEach((view) => {
      const isActive = view.dataset.view === state.tab;
      view.classList.toggle("is-active", isActive);
      view.hidden = !isActive;
    });
  }

  function renderQuick() {
    const copy = currentCopy();
    elements.quick.innerHTML = renderEmptyState(copy.empty.quick);
  }

  function renderFlow() {
    const copy = currentCopy();
    elements.flow.innerHTML = renderEmptyState(copy.empty.flow);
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
    elements.examples.innerHTML = renderEmptyState(copy.empty.examples);
  }

  function renderRecovery() {
    const copy = currentCopy();
    elements.recovery.innerHTML = renderEmptyState(copy.empty.recovery);
  }

  function renderEmptyState(text) {
    return `
      <div class="empty-state">
        <div class="empty-state__marker" aria-hidden="true"></div>
        <p>${escapeHtml(text)}</p>
      </div>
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
})();
