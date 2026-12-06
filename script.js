/* =========================================================
   KRITIQUESTIONI 5.4 — O PEQUENO PRÍNCIPE
   Navegação, progresso e transição da viagem.
   Os textos ficam em content.js.
   ========================================================= */

(function () {
  "use strict";

  const REWARD_MESSAGE = "This reward must be delivered personally.";

  const content = window.KRITI_CONTENT;
  const pages = content && Array.isArray(content.pages) ? content.pages : [];
  const finalContent = content && content.final ? content.final : {};

  const story = document.getElementById("story");
  const progressCount = document.getElementById("progressCount");
  const progressTrack = document.getElementById("progressTrack");
  const progress = document.querySelector(".progress");
  const voyage = document.getElementById("voyage");
  const starField = document.getElementById("starField");
  const voyageStars = document.getElementById("voyageStars");
  const srStatus = document.getElementById("srStatus");

  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reduceMotion = reduceMotionQuery.matches;
  let currentRoute = -1;
  let isTraveling = false;
  let pendingRoute = null;
  let focusAfterTravel = false;

  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function wait(ms) {
    return new Promise(function (resolve) {
      window.setTimeout(resolve, ms);
    });
  }

  function nextFrame() {
    return new Promise(function (resolve) {
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(resolve);
      });
    });
  }

  function safeText(value, fallback) {
    return typeof value === "string" && value.trim() ? value : fallback;
  }

  function routeFor(index) {
    if (index >= pages.length) return finalContent.id || "recompensa";
    return pages[index].id;
  }

  function indexFromHash() {
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw) return 0;
    if (raw === (finalContent.id || "recompensa")) return pages.length;
    const found = pages.findIndex(function (page) {
      return page.id === raw;
    });
    return found >= 0 ? found : 0;
  }

  function setHistory(index, mode) {
    if (mode === "none" || !window.history || !window.history.pushState) return;
    const hash = "#" + routeFor(index);
    if (window.location.hash === hash) return;
    const state = { kritiquestioni: index };
    try {
      if (mode === "replace") {
        window.history.replaceState(state, "", hash);
      } else {
        window.history.pushState(state, "", hash);
      }
    } catch (_) {
      // O arquivo também pode ser aberto diretamente, sem um servidor local.
    }
  }

  function updateProgress(index) {
    const shown = Math.min(index + 1, pages.length);
    progressCount.textContent =
      String(shown).padStart(2, "0") + " / " + String(pages.length).padStart(2, "0");

    const steps = progressTrack ? Array.from(progressTrack.children) : [];
    steps.forEach(function (step, stepIndex) {
      const isDone = stepIndex < shown || index >= pages.length;
      const isCurrent = stepIndex === index && index < pages.length;
      step.classList.toggle("is-done", isDone);
      step.classList.toggle("is-current", isCurrent);
    });

    if (progress) {
      progress.setAttribute(
        "aria-label",
        index >= pages.length
          ? "História concluída"
          : "Parte " + (index + 1) + " de " + pages.length + ": " + (pages[index].theme || "")
      );
    }
  }

  function setDocumentTitle(index) {
    if (index >= pages.length) {
      document.title = "KritiquestionI 5.4 — A recompensa";
    } else {
      const theme = pages[index].theme || pages[index].title || "";
      document.title = "KritiquestionI 5.4 — " + theme;
    }
  }

  function createArt(page, index) {
    const figure = make("figure", "chapter__art");
    const mat = make("div", "art-mat");
    const img = document.createElement("img");

    img.src = page.art;
    img.alt = safeText(page.artAlt, "Ilustração da história.");
    img.width = 1000;
    img.height = 900;
    img.decoding = "async";
    img.loading = "eager";

    mat.appendChild(img);
    figure.appendChild(mat);

    if (page.artNote) {
      const caption = make("figcaption", "art-note");
      const star = make("span", "art-note__star", "✦");
      star.setAttribute("aria-hidden", "true");
      caption.appendChild(star);
      caption.appendChild(document.createTextNode(" " + page.artNote));
      figure.appendChild(caption);
    }

    if (index === 3) {
      figure.classList.add("chapter__art--fox");
    }

    return figure;
  }

  function createDivider() {
    const divider = make("div", "ornament");
    divider.setAttribute("aria-hidden", "true");
    divider.appendChild(make("span", "ornament__line"));
    divider.appendChild(make("span", "ornament__star", "✦"));
    divider.appendChild(make("span", "ornament__line"));
    return divider;
  }

  function createActions(page, index) {
    const actions = make("div", "chapter__actions");

    if (index > 0) {
      const back = make("button", "button button--quiet");
      back.type = "button";
      back.dataset.action = "back";
      const arrow = make("span", "button__arrow", "←");
      arrow.setAttribute("aria-hidden", "true");
      back.appendChild(arrow);
      back.appendChild(document.createTextNode("Voltar"));
      back.setAttribute("aria-label", "Voltar para a parte anterior");
      actions.appendChild(back);
    }

    const cta = make(
      "button",
      "button button--primary" + (page.surprise ? " button--surprise" : "")
    );
    cta.type = "button";
    cta.dataset.action = page.surprise ? "surprise" : "next";

    cta.appendChild(document.createTextNode(safeText(page.button, "Continuar")));

    if (!page.surprise) {
      const star = make("span", "button__star", "✦");
      star.setAttribute("aria-hidden", "true");
      cta.appendChild(star);
    }

    actions.appendChild(cta);
    return actions;
  }

  function createChapter(page, index) {
    const article = make("article", "chapter");
    if (page.mirror) article.classList.add("chapter--mirror");
    if (page.surprise) article.classList.add("chapter--surprise");
    if (page.quote) article.classList.add("chapter--quote-page");
    article.dataset.page = page.id;
    article.setAttribute("aria-labelledby", "chapter-title-" + page.id);

    const art = createArt(page, index);

    const copy = make("div", "chapter__copy");

    const eyebrow = make("p", "chapter__eyebrow");
    const chapterName = make("span", "chapter__chapter", safeText(page.chapter, ""));
    const dot = make("span", "chapter__dot", "·");
    dot.setAttribute("aria-hidden", "true");
    const themeName = make("span", "chapter__theme", safeText(page.theme, ""));
    eyebrow.appendChild(chapterName);
    eyebrow.appendChild(dot);
    eyebrow.appendChild(themeName);
    copy.appendChild(eyebrow);

    const title = make("h1", "chapter__title", safeText(page.title, "Uma pequena história"));
    title.id = "chapter-title-" + page.id;
    title.tabIndex = -1;
    copy.appendChild(title);

    copy.appendChild(createDivider());

    if (page.quote) {
      const quote = make("blockquote", "quote");
      const mark = make("span", "quote__mark", "“");
      mark.setAttribute("aria-hidden", "true");
      const quoteText = make("p", "quote__text", page.quote);
      quote.appendChild(mark);
      quote.appendChild(quoteText);

      if (page.quoteSource) {
        quote.appendChild(make("cite", "quote__source", page.quoteSource));
      }
      copy.appendChild(quote);
    }

    const text = make("p", "chapter__text", safeText(page.text, ""));
    copy.appendChild(text);

    copy.appendChild(createActions(page, index));

    article.appendChild(art);
    article.appendChild(copy);
    return article;
  }

  function createFinal() {
    const section = make("section", "final");
    section.setAttribute("aria-labelledby", "final-title");

    const art = make("figure", "final__art");
    const img = document.createElement("img");
    img.src = finalContent.illustration || "assets/cenas/final-a-recompensa.svg";
    img.alt = safeText(
      finalContent.illustrationAlt,
      "Uma tulipa protegida por uma redoma sobre um pequeno planeta."
    );
    img.width = 1000;
    img.height = 900;
    img.decoding = "async";
    art.appendChild(img);
    section.appendChild(art);

    const eyebrow = make(
      "p",
      "final__eyebrow",
      safeText(finalContent.eyebrow, "KritiquestionI · Little Prince Edition")
    );
    section.appendChild(eyebrow);

    const title = make("h1", "final__message", REWARD_MESSAGE);
    title.id = "final-title";
    title.tabIndex = -1;
    section.appendChild(title);

    const ornament = make("div", "final__ornament");
    ornament.setAttribute("aria-hidden", "true");
    ornament.appendChild(make("span", "ornament__line"));
    ornament.appendChild(make("span", "ornament__star", "✦"));
    ornament.appendChild(make("span", "ornament__line"));
    section.appendChild(ornament);

    if (finalContent.signature) {
      section.appendChild(make("p", "final__signature", finalContent.signature));
    }

    if (finalContent.restart) {
      const restart = make("button", "final__restart", finalContent.restart);
      restart.type = "button";
      restart.dataset.action = "restart";
      const backArrow = make("span", "final__restart-arrow", "↺");
      backArrow.setAttribute("aria-hidden", "true");
      restart.prepend(backArrow);
      section.appendChild(restart);
    }

    return section;
  }

  function render(index) {
    const fragment = document.createDocumentFragment();
    if (index >= pages.length) {
      fragment.appendChild(createFinal());
    } else {
      fragment.appendChild(createChapter(pages[index], index));
    }

    story.replaceChildren(fragment);
    story.dataset.view = index >= pages.length ? "final" : "chapter";
    story.classList.toggle("story--final", index >= pages.length);

    updateProgress(index);
    setDocumentTitle(index);

    if (srStatus) {
      srStatus.textContent =
        index >= pages.length
          ? "História concluída. A recompensa deve ser entregue pessoalmente."
          : "Parte " + (index + 1) + " de " + pages.length + ": " + (pages[index].theme || "");
    }

    currentRoute = index;
    window.scrollTo(0, 0);
  }

  function focusCurrentTitle() {
    const target = story.querySelector(".chapter__title, .final__message");
    if (target && typeof target.focus === "function") {
      target.focus({ preventScroll: true });
    }
  }

  function handleAction(action) {
    if (action === "next" && currentRoute < pages.length) {
      goTo(currentRoute + 1);
    } else if (action === "back" && currentRoute > 0) {
      goTo(currentRoute - 1);
    } else if (action === "surprise" && currentRoute === pages.length - 1) {
      goTo(pages.length);
    } else if (action === "restart") {
      goTo(0);
    }
  }

  story.addEventListener("click", function (event) {
    const target = event.target.closest("[data-action]");
    if (!target || !story.contains(target)) return;
    event.preventDefault();
    handleAction(target.dataset.action);
  });

  const brand = document.querySelector("[data-home]");
  if (brand) {
    brand.addEventListener("click", function (event) {
      event.preventDefault();
      if (currentRoute === 0) {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        return;
      }
      goTo(0);
    });
  }

  async function goTo(index, options) {
    const opts = options || {};
    const historyMode = opts.historyMode || "push";

    if (isTraveling || index < 0 || index > pages.length) return;
    if (index === currentRoute) return;

    isTraveling = true;
    focusAfterTravel = true;
    story.setAttribute("aria-busy", "true");
    story.classList.add("is-leaving");

    voyage.hidden = false;
    await nextFrame();
    voyage.classList.add("is-visible");

    await wait(reduceMotion ? 60 : 390);
    story.classList.add("is-concealed");

    await wait(reduceMotion ? 180 : 1100);

    render(index);
    setHistory(index, historyMode);

    story.classList.remove("is-leaving", "is-concealed");
    story.classList.add("is-arriving");
    await nextFrame();
    voyage.classList.remove("is-visible");

    await wait(reduceMotion ? 120 : 560);

    voyage.hidden = true;
    story.classList.remove("is-arriving");
    story.removeAttribute("aria-busy");
    isTraveling = false;

    if (focusAfterTravel) {
      focusAfterTravel = false;
      focusCurrentTitle();
    }

    if (pendingRoute !== null) {
      const nextPending = pendingRoute;
      pendingRoute = null;
      if (nextPending !== currentRoute) {
        window.setTimeout(function () {
          goTo(nextPending, { historyMode: "none" });
        }, 0);
      }
    }
  }

  function routeFromHistory() {
    const next = indexFromHash();
    if (isTraveling) {
      pendingRoute = next;
      return;
    }
    if (next === currentRoute) return;
    goTo(next, { historyMode: "none" });
  }

  window.addEventListener("popstate", routeFromHistory);
  window.addEventListener("hashchange", routeFromHistory);

  reduceMotionQuery.addEventListener?.("change", function (event) {
    reduceMotion = event.matches;
  });

  function makeStarField(container, count, className) {
    if (!container) return;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const star = document.createElement("span");
      star.className = className;
      star.style.setProperty("--x", (Math.random() * 100).toFixed(2) + "%");
      star.style.setProperty("--y", (Math.random() * 100).toFixed(2) + "%");
      star.style.setProperty("--size", (1 + Math.random() * 2.1).toFixed(2) + "px");
      star.style.setProperty("--delay", (-Math.random() * 8).toFixed(2) + "s");
      star.style.setProperty("--duration", (4 + Math.random() * 5).toFixed(2) + "s");
      fragment.appendChild(star);
    }
    container.appendChild(fragment);
  }

  function preloadArtwork() {
    const sources = pages.map(function (page) {
      return page.art;
    });
    if (finalContent.illustration) sources.push(finalContent.illustration);

    sources.forEach(function (src) {
      if (!src) return;
      const image = new Image();
      image.src = src;
    });
  }

  function boot() {
    if (!pages.length) {
      story.replaceChildren(
        make("p", "no-script", "Não foi possível carregar o conteúdo da história.")
      );
      return;
    }

    makeStarField(starField, 42, "star-field__star");
    makeStarField(voyageStars, 24, "voyage__star");

    const initial = indexFromHash();
    render(initial);
    setHistory(initial, "replace");

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(preloadArtwork, { timeout: 1600 });
    } else {
      window.setTimeout(preloadArtwork, 500);
    }
  }

  boot();
})();
