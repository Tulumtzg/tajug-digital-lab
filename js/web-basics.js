/* ==========================================================================
   Tajug Digital Lab — js/web-basics.js
   Web Basics: pencarian, filter bahasa/tingkat, accordion, salin kode, TOC,
   navigasi prev/next, dan state URL.
   Dimuat hanya di web-basics.html; materi tetap terbaca tanpa JavaScript.
   ========================================================================== */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var highlight = window.TDLHighlight || {};

  function qsa(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  /* ------------------------------------------------------------------------
     11. Web Basics (pencarian, filter, accordion, salin, TOC, prev/next)
     Hanya aktif di web-basics.html. Materi tetap terbaca tanpa JavaScript
     karena semua topik memakai <details>/<summary> native.
     ------------------------------------------------------------------------ */
  function initWebBasics() {
    var page = document.querySelector("[data-wb-page]");
    var toolbar = document.querySelector("[data-wb-toolbar]");

    if (!page || !toolbar) {
      return;
    }

    var topics = qsa(".wb-topic", page);
    var groups = qsa(".wb-group", page);
    var list = page.querySelector("[data-wb-list]");
    var searchInput = page.querySelector("[data-wb-search]");
    var searchClear = page.querySelector("[data-wb-search-clear]");
    var status = page.querySelector("[data-wb-status]");
    var resetButton = page.querySelector("[data-wb-reset]");
    var emptyState = page.querySelector("[data-wb-empty]");
    var emptyReset = page.querySelector("[data-wb-empty-reset]");
    var languageButtons = qsa("[data-wb-language]", page);
    var levelButtons = qsa("[data-wb-level]", page);
    var liveRegion = page.querySelector("[data-wb-live]");
    var totalTopics = topics.length;

    var VALID_LANGUAGES = ["all", "html", "css", "js"];
    var VALID_LEVELS = ["all", "pemula", "menengah", "lanjutan"];

    var state = {
      query: "",
      language: "all",
      level: "all"
    };
    var searchTimer = null;

    function stripDiacritics(value) {
      var text = String(value == null ? "" : value).toLowerCase();
      if (typeof text.normalize === "function") {
        text = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      }
      return text;
    }

    function stripZeroWidth(value) {
      return String(value).replace(/\u200B/g, "");
    }

    function pad(value) {
      return value < 10 ? "0" + value : String(value);
    }

    function normalizeState(query, language, level) {
      var q = String(query == null ? "" : query).replace(/\s+/g, " ").trim();
      return {
        query: q,
        language: VALID_LANGUAGES.indexOf(language) > -1 ? language : "all",
        level: VALID_LEVELS.indexOf(level) > -1 ? level : "all"
      };
    }

    var entries = topics.map(function (topic) {
      return {
        element: topic,
        language: topic.getAttribute("data-language") || "",
        level: topic.getAttribute("data-level") || "",
        haystack: stripDiacritics(
          (topic.getAttribute("data-search") || "") + " " + (topic.id || "")
        )
      };
    });

    function announce(message) {
      if (liveRegion) {
        liveRegion.textContent = message;
      }
    }

    function isFiltered() {
      return state.query !== "" || state.language !== "all" || state.level !== "all";
    }

    function updateUrl() {
      var params = new URLSearchParams();

      if (state.query) {
        params.set("q", state.query);
      }
      if (state.language !== "all") {
        params.set("bahasa", state.language);
      }
      if (state.level !== "all") {
        params.set("level", state.level);
      }

      var query = params.toString();
      var url = window.location.pathname + (query ? "?" + query : "") + window.location.hash;

      try {
        window.history.replaceState(null, "", url);
      } catch (ignoreHistory) {}
    }

    function readUrlState() {
      var params = new URLSearchParams(window.location.search);
      state = normalizeState(
        params.get("q") || "",
        (params.get("bahasa") || "all").toLowerCase(),
        (params.get("level") || "all").toLowerCase()
      );
      if (searchInput) {
        searchInput.value = state.query;
      }
    }

    function updateChips() {
      languageButtons.forEach(function (button) {
        button.setAttribute(
          "aria-pressed",
          button.getAttribute("data-wb-language") === state.language ? "true" : "false"
        );
      });
      levelButtons.forEach(function (button) {
        button.setAttribute(
          "aria-pressed",
          button.getAttribute("data-wb-level") === state.level ? "true" : "false"
        );
      });
    }

    function setStepper(button, target) {
      if (!button) {
        return;
      }

      var title = button.querySelector("[data-wb-prev-title], [data-wb-next-title]");

      if (!target) {
        button.hidden = true;
        button.disabled = true;
        button.removeAttribute("data-wb-target");
        if (title) {
          title.textContent = "";
        }
        return;
      }

      button.hidden = false;
      button.disabled = false;
      button.setAttribute("data-wb-target", target.id);
      if (title) {
        title.textContent = target.getAttribute("data-wb-title") || target.id;
      }
    }

    function updateSteppers() {
      var visible = topics.filter(function (topic) {
        return !topic.hidden;
      });

      visible.forEach(function (topic, index) {
        setStepper(topic.querySelector("[data-wb-prev]"), visible[index - 1] || null);
        setStepper(topic.querySelector("[data-wb-next]"), visible[index + 1] || null);
      });
    }

    function applyFilters(options) {
      var settings = options || {};
      var terms = stripDiacritics(state.query).split(/\s+/).filter(Boolean);
      var visibleCount = 0;

      entries.forEach(function (entry) {
        var matchesQuery = terms.every(function (term) {
          return entry.haystack.indexOf(term) > -1;
        });
        var matchesLanguage =
          state.language === "all" || entry.language === state.language;
        var matchesLevel = state.level === "all" || entry.level === state.level;
        var isVisible = matchesQuery && matchesLanguage && matchesLevel;

        entry.element.hidden = !isVisible;
        if (isVisible) {
          visibleCount += 1;
        }
      });

      groups.forEach(function (group) {
        var hasVisible = qsa(".wb-topic", group).some(function (topic) {
          return !topic.hidden;
        });
        group.hidden = !hasVisible;
      });

      if (list) {
        list.hidden = visibleCount === 0;
      }
      if (emptyState) {
        emptyState.hidden = visibleCount !== 0;
      }
      if (status) {
        status.textContent =
          "Menampilkan " + pad(visibleCount) + " dari " + pad(totalTopics) + " topik";
      }
      if (searchClear) {
        searchClear.hidden = state.query === "";
      }
      if (resetButton) {
        resetButton.hidden = !isFiltered();
      }

      updateChips();
      updateSteppers();

      if (settings.announce) {
        announce(
          visibleCount === 0
            ? "Tidak ada topik yang cocok dengan pencarian atau filter."
            : "Menampilkan " + visibleCount + " dari " + totalTopics + " topik."
        );
      }
    }

    function commitSearch() {
      if (!searchInput) {
        return;
      }
      state.query = normalizeState(searchInput.value, state.language, state.level).query;
      applyFilters({ announce: true });
      updateUrl();
    }

    function resetFilters() {
      if (searchTimer) {
        window.clearTimeout(searchTimer);
        searchTimer = null;
      }
      state = normalizeState("", "all", "all");
      if (searchInput) {
        searchInput.value = "";
      }
      applyFilters({ announce: true });
      updateUrl();
      if (searchInput) {
        searchInput.focus();
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        if (searchTimer) {
          window.clearTimeout(searchTimer);
        }
        searchTimer = window.setTimeout(function () {
          searchTimer = null;
          commitSearch();
        }, 70);
      });

      searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && searchInput.value !== "") {
          event.preventDefault();
          resetFilters();
        }
      });
    }

    if (searchClear) {
      searchClear.addEventListener("click", function () {
        resetFilters();
      });
    }

    languageButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        state.language = button.getAttribute("data-wb-language") || "all";
        applyFilters({ announce: true });
        updateUrl();
      });
    });

    levelButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        state.level = button.getAttribute("data-wb-level") || "all";
        applyFilters({ announce: true });
        updateUrl();
      });
    });

    if (resetButton) {
      resetButton.addEventListener("click", resetFilters);
    }
    if (emptyReset) {
      emptyReset.addEventListener("click", resetFilters);
    }

    /* ---------- Syntax highlighting untuk blok kode materi ---------- */

    qsa("code[data-code-lang]", page).forEach(function (code) {
      var language = code.getAttribute("data-code-lang");
      if (language !== "html" && language !== "css" && language !== "js") {
        return;
      }
      var source = stripZeroWidth(code.textContent);
      if (typeof highlight.render === "function") {
        highlight.render(code, language, source);
      }
    });

    /* ---------- Salin kode + fallback ---------- */

    function legacyCopy(text) {
      return new Promise(function (resolve, reject) {
        var helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.setAttribute("aria-hidden", "true");
        helper.tabIndex = -1;
        helper.style.position = "fixed";
        helper.style.top = "0";
        helper.style.left = "-9999px";
        helper.style.opacity = "0";
        document.body.appendChild(helper);

        var selection = document.getSelection();
        var previousRange =
          selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

        helper.select();
        helper.setSelectionRange(0, helper.value.length);

        var copied = false;
        try {
          copied = document.execCommand("copy");
        } catch (ignoreCopy) {
          copied = false;
        }

        document.body.removeChild(helper);

        if (selection) {
          selection.removeAllRanges();
          if (previousRange) {
            selection.addRange(previousRange);
          }
        }

        if (copied) {
          resolve();
        } else {
          reject(new Error("copy command failed"));
        }
      });
    }

    function copyText(text) {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        return navigator.clipboard.writeText(text).catch(function () {
          return legacyCopy(text);
        });
      }
      return legacyCopy(text);
    }

    function setCopyFeedback(button, message, stateClass) {
      var originalLabel = button.getAttribute("data-wb-copy-label");
      var originalText = button.getAttribute("data-wb-copy-text") || "Salin kode";

      if (!originalLabel) {
        originalLabel = button.getAttribute("aria-label") || originalText;
        button.setAttribute("data-wb-copy-label", originalLabel);
        button.setAttribute("data-wb-copy-text", originalText);
      }

      if (button._wbCopyTimer) {
        window.clearTimeout(button._wbCopyTimer);
        button._wbCopyTimer = null;
      }

      button.textContent = message;
      button.setAttribute("aria-label", message);
      button.classList.toggle("is-copied", stateClass === "copied");
      button.classList.toggle("is-failed", stateClass === "failed");

      button._wbCopyTimer = window.setTimeout(function () {
        button.textContent = originalText;
        button.setAttribute("aria-label", originalLabel);
        button.classList.remove("is-copied", "is-failed");
        button._wbCopyTimer = null;
      }, 1800);
    }

    page.addEventListener("click", function (event) {
      var button = event.target.closest ? event.target.closest("[data-wb-copy]") : null;
      if (!button || !page.contains(button)) {
        return;
      }

      var block = button.closest(".wb-code");
      var code = block ? block.querySelector("code[data-code-lang]") : null;
      if (!code) {
        return;
      }

      var text = stripZeroWidth(code.textContent);
      copyText(text).then(
        function () {
          setCopyFeedback(button, "Tersalin", "copied");
          announce("Kode disalin ke papan klip.");
        },
        function () {
          setCopyFeedback(button, "Gagal menyalin", "failed");
          announce("Kode gagal disalin. Pilih teks kode lalu salin secara manual.");
        }
      );
    });

    /* ---------- Navigasi topik: hash, TOC, prev/next ---------- */

    function scrollToElement(element, smooth) {
      if (!element) {
        return;
      }
      var reduce = prefersReducedMotion && prefersReducedMotion.matches;
      try {
        element.scrollIntoView({
          behavior: smooth && !reduce ? "smooth" : "instant",
          block: "start"
        });
      } catch (ignoreScroll) {
        element.scrollIntoView();
      }
    }

    function openFromHash(smooth) {
      var raw = window.location.hash ? window.location.hash.slice(1) : "";
      if (!raw) {
        return false;
      }

      var id = raw;
      try {
        id = decodeURIComponent(raw);
      } catch (ignoreDecode) {}

      var target = document.getElementById(id);
      if (!target) {
        return false;
      }

      var topic = target.closest ? target.closest(".wb-topic") : null;
      if (!topic || !page.contains(topic) || topic.hidden) {
        return false;
      }

      topic.open = true;

      var scrollTarget = target === topic ? topic.querySelector(".wb-topic-trigger") : target;
      window.requestAnimationFrame(function () {
        scrollToElement(scrollTarget, smooth);
      });
      return true;
    }

    function focusTopic(id, pushHistory) {
      var topic = document.getElementById(id);
      if (!topic || !topic.classList.contains("wb-topic") || topic.hidden) {
        return;
      }

      topic.open = true;
      if (pushHistory) {
        try {
          window.history.pushState(
            null,
            "",
            window.location.pathname + window.location.search + "#" + id
          );
        } catch (ignorePush) {
          window.location.hash = id;
        }
      }
      window.requestAnimationFrame(function () {
        scrollToElement(topic.querySelector(".wb-topic-trigger"), true);
      });
    }

    qsa("[data-wb-prev], [data-wb-next]", page).forEach(function (button) {
      button.addEventListener("click", function () {
        var targetId = button.getAttribute("data-wb-target");
        if (targetId) {
          focusTopic(targetId, true);
        }
      });
    });

    topics.forEach(function (topic) {
      topic.addEventListener("toggle", function () {
        var hash = window.location.hash;
        if (topic.open) {
          if (hash.indexOf("#" + topic.id) !== 0) {
            try {
              window.history.replaceState(
                null,
                "",
                window.location.pathname + window.location.search + "#" + topic.id
              );
            } catch (ignoreOpenHash) {}
          }
        } else if (hash === "#" + topic.id || hash.indexOf("#" + topic.id + "-") === 0) {
          try {
            window.history.replaceState(
              null,
              "",
              window.location.pathname + window.location.search
            );
          } catch (ignoreCloseHash) {}
        }
      });
    });

    window.addEventListener("hashchange", function () {
      openFromHash(true);
    });

    window.addEventListener("popstate", function () {
      readUrlState();
      applyFilters();
      openFromHash(false);
    });

    /* ---------- Inisialisasi dari URL ---------- */

    readUrlState();
    applyFilters();
    updateUrl();
    openFromHash(false);
    window.setTimeout(function () {
      if (window.location.hash) {
        openFromHash(false);
      }
    }, 80);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWebBasics);
  } else {
    initWebBasics();
  }
})();
