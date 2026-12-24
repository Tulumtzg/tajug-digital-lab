/* ==========================================================================
   Tajug Digital Lab — js/main.js  (Redesign "Digital Editorial", Vol. 01)
   --------------------------------------------------------------------------
   Interaksi inti situs, ditulis dengan JavaScript murni tanpa library:
   01. Tahun berjalan di footer
   02. State header saat halaman digulir
   03. Navigasi mobile (buka/tutup, Escape, klik luar, resize)
   04. Scroll reveal ringan (IntersectionObserver)
   05. Filter jurnal proyek (opsional sinkron dengan URL)
   06. Accordion (entri belajar yang bisa dibuka-tutup)
   07. Timeline interaktif (tab + keyboard + tombol sebelumnya/berikutnya)
   08. Tautan kontak dari js/config.js
   09. Panel Sinyal Lab interaktif di hero beranda
   10. Progres baca & indeks bagian

   Modul khusus halaman dimuat terpisah:
   js/join.js (formulir Join Us), js/playground.js (Code Playground),
   js/web-basics.js (Web Basics).

   Prinsip: progressive enhancement. Tanpa JavaScript, konten tetap tampil
   dan semua tautan antarhalaman tetap berfungsi. Semua panel yang bisa
   dibuka-tutup ditutup oleh JS saat inisialisasi (bukan lewat atribut hidden
   di HTML), sehingga pengguna tanpa JS tetap melihat seluruh isinya.
   ========================================================================== */

(function () {
  "use strict";

  var config = window.TDL_CONFIG || {};
  var contact = config.contact || {};
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------------
     Helper kecil
     ------------------------------------------------------------------------ */
  function qsa(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  /* Ubah angka menjadi dua digit, mis. 3 -> "03" untuk metadata editorial. */
  function padTwo(number) {
    return number < 10 ? "0" + number : String(number);
  }

  /* ------------------------------------------------------------------------
     01. Tahun berjalan di footer
     ------------------------------------------------------------------------ */
  function initCurrentYear() {
    var currentYear = String(new Date().getFullYear());

    qsa("[data-current-year]").forEach(function (element) {
      element.textContent = currentYear;
    });
  }

  /* ------------------------------------------------------------------------
     02. State header saat digulir
     Class .is-scrolled memunculkan garis bawah tipis pada header.
     ------------------------------------------------------------------------ */
  function initHeaderScrollState() {
    var header = document.querySelector("[data-header]");

    if (!header) {
      return;
    }

    function updateHeaderState() {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
  }

  /* ------------------------------------------------------------------------
     03. Navigasi mobile
     Tombol menu mengubah aria-expanded dan data-open. CSS membaca
     [data-open="true"] untuk menampilkan overlay navigasi. Class .nav-open
     di <html> mengunci scroll halaman selama menu terbuka.
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    var toggleButton = document.querySelector("[data-nav-toggle]");
    var navigation = document.querySelector("[data-nav]");

    if (!toggleButton || !navigation) {
      return;
    }

    /* Konten di belakang overlay dibuat inert agar fokus & pembaca layar
       tidak bisa masuk ke halaman selama menu mobile terbuka. */
    var backgroundRegions = [
      document.getElementById("main"),
      document.querySelector(".site-footer")
    ].filter(Boolean);

    function setBackgroundInert(isInert) {
      backgroundRegions.forEach(function (region) {
        if (isInert) {
          region.setAttribute("inert", "");
          region.setAttribute("aria-hidden", "true");
        } else {
          region.removeAttribute("inert");
          region.removeAttribute("aria-hidden");
        }
      });
    }

    function setMenuState(isOpen) {
      var toggleLabel = toggleButton.querySelector(".nav-toggle-label");

      toggleButton.setAttribute("aria-expanded", String(isOpen));
      toggleButton.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
      if (toggleLabel) {
        toggleLabel.textContent = isOpen ? "Tutup" : "Menu";
      }
      navigation.setAttribute("data-open", String(isOpen));
      document.documentElement.classList.toggle("nav-open", isOpen);
      setBackgroundInert(isOpen);
    }

    function focusFirstMenuLink() {
      var firstLink = navigation.querySelector(".nav-list a[href]");

      if (!firstLink) {
        return;
      }

      firstLink.focus();

      /* Sebagian browser baru menganggap tautan fokusable setelah overlay
         terlihat; coba sekali lagi pada frame berikutnya. */
      if (document.activeElement !== firstLink) {
        window.requestAnimationFrame(function () {
          firstLink.focus();
        });
      }
    }

    function getMenuFocusables() {
      var navFocusables = qsa("a[href], button:not([disabled])", navigation).filter(function (element) {
        return element.getClientRects().length > 0;
      });

      return [toggleButton].concat(navFocusables);
    }

    function closeMenu(returnFocus) {
      if (toggleButton.getAttribute("aria-expanded") !== "true") {
        return;
      }

      setMenuState(false);

      if (returnFocus) {
        toggleButton.focus();
      }
    }

    toggleButton.addEventListener("click", function () {
      var isCurrentlyOpen = toggleButton.getAttribute("aria-expanded") === "true";

      if (isCurrentlyOpen) {
        closeMenu(false);
      } else {
        setMenuState(true);
        focusFirstMenuLink();
      }
    });

    /* Menutup menu setelah pengguna memilih tautan. */
    navigation.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        closeMenu(false);
      }
    });

    /* Escape menutup menu dan mengembalikan fokus ke tombol menu;
       Tab/Shift+Tab berputar di dalam tombol menu + isi overlay. */
    document.addEventListener("keydown", function (event) {
      if (toggleButton.getAttribute("aria-expanded") !== "true") {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      var focusable = getMenuFocusables();

      if (focusable.length === 0) {
        return;
      }

      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      var active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || focusable.indexOf(active) === -1) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || focusable.indexOf(active) === -1) {
        event.preventDefault();
        first.focus();
      }
    });

    /* Klik di luar header (yaitu di area overlay yang tidak berisi tautan) menutup menu. */
    document.addEventListener("click", function (event) {
      if (
        toggleButton.getAttribute("aria-expanded") === "true" &&
        !event.target.closest(".site-header") &&
        !event.target.closest(".site-nav")
      ) {
        closeMenu(false);
      }
    });

    /* Saat layar melebar ke desktop, reset menu mobile agar tidak terkunci. */
    var desktopBreakpoint = window.matchMedia("(min-width: 56.25em)");
    desktopBreakpoint.addEventListener("change", function (event) {
      if (event.matches) {
        closeMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     04. Scroll reveal ringan
     Elemen [data-reveal] mendapat class .is-visible saat memasuki layar.
     Elemen hanya diamati sekali agar animasi tidak berulang saat digulir
     naik-turun.
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    var revealElements = qsa("[data-reveal]");

    /* Beri nomor urut pada anak grup stagger; dipakai CSS untuk jeda masuk. */
    qsa("[data-stagger]").forEach(function (group) {
      Array.prototype.forEach.call(group.children, function (child, index) {
        child.style.setProperty("--stagger-index", String(Math.min(index, 8)));
      });
    });

    if (revealElements.length === 0) {
      return;
    }

    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      revealElements.forEach(function (element) {
        element.classList.add("is-visible");
      });
      return;
    }

    var remaining = revealElements.slice();
    var observer = new IntersectionObserver(
      function (entries, activeObserver) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            revealElement(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    function revealElement(element) {
      element.classList.add("is-visible");
      observer.unobserve(element);

      var index = remaining.indexOf(element);

      if (index !== -1) {
        remaining.splice(index, 1);
      }

      if (remaining.length === 0) {
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleScroll);
      }
    }

    /*
     * Sapuan pengaman saat menggulir: IntersectionObserver saja bisa melewatkan
     * elemen bila pengguna melompat jauh dalam sekali gulir (tombol End atau
     * menarik scrollbar ke bawah). Elemen yang sudah terlewati (bagian atasnya
     * berada di atas 94% tinggi layar) langsung ditandai terlihat.
     */
    var sweepQueued = false;

    function sweep() {
      sweepQueued = false;
      var triggerLine = window.innerHeight * 0.94;

      for (var i = remaining.length - 1; i >= 0; i -= 1) {
        if (remaining[i].getBoundingClientRect().top < triggerLine) {
          revealElement(remaining[i]);
        }
      }
    }

    function handleScroll() {
      if (!sweepQueued) {
        sweepQueued = true;
        window.requestAnimationFrame(sweep);
      }
    }

    revealElements.forEach(function (element) {
      observer.observe(element);
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    sweep();
  }

  /* ------------------------------------------------------------------------
     05. Filter jurnal proyek
     Struktur yang diharapkan:
       <div data-filter-root data-filter-sync="status">
         <button data-filter="all"> ... <span data-filter-count></span></button>
         <p data-filter-status></p>          (opsional, ringkasan yang terlihat)
         <article data-entry data-status="berjalan"> ... </article>
         <div data-filter-empty> ... </div>  (ditampilkan jika 0 hasil)
       </div>
     Semua daftar filter di halaman mana pun ditangani oleh fungsi yang sama.
     Jika data-filter-sync berisi nama parameter (mis. "status"), pilihan filter
     disimpan di URL agar bisa dibagikan, bertahan saat muat ulang, dan
     mendukung tombol Back/Forward browser.
     ------------------------------------------------------------------------ */
  function initProjectFilters() {
    qsa("[data-filter-root]").forEach(function (root) {
      var buttons = qsa("[data-filter]", root);
      var entries = qsa("[data-entry]", root);
      var statusText = root.querySelector("[data-filter-status]");
      var emptyState = root.querySelector("[data-filter-empty]");
      var syncParam = root.getAttribute("data-filter-sync");

      if (buttons.length === 0 || entries.length === 0) {
        return;
      }

      var validFilterKeys = buttons.map(function (button) {
        return button.getAttribute("data-filter");
      });

      /* Hitung jumlah entri per filter dan tulis ke tombol masing-masing. */
      buttons.forEach(function (button) {
        var filterKey = button.getAttribute("data-filter");
        var countElement = button.querySelector("[data-filter-count]");

        if (!countElement) {
          return;
        }

        if (filterKey === "all") {
          countElement.textContent = padTwo(entries.length);
          return;
        }

        var matches = entries.filter(function (entry) {
          return entry.getAttribute("data-status") === filterKey;
        });

        countElement.textContent = padTwo(matches.length);
      });

      function applyFilter(filterKey) {
        var visibleCount = 0;

        entries.forEach(function (entry) {
          var status = entry.getAttribute("data-status") || "";
          var statusList = status.split(/\s+/);
          var isMatch = filterKey === "all" || statusList.indexOf(filterKey) !== -1;

          entry.hidden = !isMatch;

          if (isMatch) {
            entry.style.setProperty("--entry-order", String(Math.min(visibleCount, 5)));
            visibleCount += 1;
          }
        });

        buttons.forEach(function (button) {
          button.setAttribute("aria-pressed", String(button.getAttribute("data-filter") === filterKey));
        });

        if (statusText) {
          statusText.textContent =
            "Menampilkan " + padTwo(visibleCount) + " dari " + padTwo(entries.length) + " entri";
        }

        if (emptyState) {
          emptyState.hidden = visibleCount !== 0;
        }
      }

      function getUrlFilter() {
        if (!syncParam || !("URLSearchParams" in window)) {
          return null;
        }

        var requested = new URLSearchParams(window.location.search).get(syncParam);

        return requested && validFilterKeys.indexOf(requested) !== -1 ? requested : null;
      }

      function writeUrlFilter(filterKey, mode) {
        if (!syncParam || !window.history || typeof window.URL !== "function") {
          return;
        }

        try {
          var url = new URL(window.location.href);

          if (filterKey === "all") {
            url.searchParams.delete(syncParam);
          } else {
            url.searchParams.set(syncParam, filterKey);
          }

          var nextUrl = url.pathname + url.search + url.hash;
          var currentUrl = window.location.pathname + window.location.search + window.location.hash;

          if (nextUrl === currentUrl) {
            return;
          }

          if (mode === "push" && typeof window.history.pushState === "function") {
            window.history.pushState({ filter: filterKey }, "", nextUrl);
          } else if (typeof window.history.replaceState === "function") {
            window.history.replaceState({ filter: filterKey }, "", nextUrl);
          }
        } catch (error) {
          /* Riwayat URL opsional; filter tetap bekerja jika history dibatasi. */
        }
      }

      buttons.forEach(function (button) {
        button.addEventListener("click", function () {
          var filterKey = button.getAttribute("data-filter");
          applyFilter(filterKey);
          writeUrlFilter(filterKey, "push");
        });
      });

      /* Kondisi awal: baca URL bila ada; selain itu tampilkan semua entri. */
      var urlFilter = getUrlFilter();

      if (urlFilter) {
        applyFilter(urlFilter);
      } else {
        applyFilter("all");

        if (
          syncParam &&
          "URLSearchParams" in window &&
          new URLSearchParams(window.location.search).has(syncParam)
        ) {
          writeUrlFilter("all", "replace");
        }
      }

      if (syncParam) {
        window.addEventListener("popstate", function () {
          applyFilter(getUrlFilter() || "all");
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     06. Accordion
     Setiap item punya tombol [data-accordion-trigger] dengan aria-controls
     yang menunjuk id panel. Klik mengubah aria-expanded dan atribut hidden
     pada panel. Beberapa panel boleh terbuka bersamaan.

     Jika URL memiliki hash yang cocok dengan id sebuah item (mis.
     learning.html#web dari kartu bidang di beranda), item itu otomatis
     dibuka.
     ------------------------------------------------------------------------ */
  function initAccordions() {
    var accordions = qsa("[data-accordion]");

    if (accordions.length === 0) {
      return;
    }

    function setItemState(item, isOpen) {
      var trigger = item.querySelector("[data-accordion-trigger]");
      var panelId = trigger.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;

      trigger.setAttribute("aria-expanded", String(isOpen));
      item.classList.toggle("is-open", isOpen);

      if (panel) {
        panel.hidden = !isOpen;
      }
    }

    accordions.forEach(function (accordion) {
      var items = qsa(".accordion-item", accordion);

      items.forEach(function (item) {
        var trigger = item.querySelector("[data-accordion-trigger]");

        if (!trigger) {
          return;
        }

        /* Tutup semua panel saat inisialisasi; tanpa JS panel tetap terlihat. */
        setItemState(item, false);

        trigger.addEventListener("click", function () {
          var isOpen = trigger.getAttribute("aria-expanded") === "true";
          setItemState(item, !isOpen);
        });
      });
    });

    /* Buka item yang dituju hash URL. */
    function openHashTarget() {
      var targetId = "";

      try {
        targetId = decodeURIComponent(window.location.hash.slice(1));
      } catch (error) {
        targetId = "";
      }

      if (!targetId) {
        return;
      }

      qsa(".accordion-item").forEach(function (item) {
        if (item.id === targetId) {
          setItemState(item, true);
        }
      });
    }

    openHashTarget();
    window.addEventListener("hashchange", openHashTarget);
  }

  /* ------------------------------------------------------------------------
     07. Timeline interaktif
     Struktur: [data-timeline] berisi elemen role="tab" (tahap) dan
     role="tabpanel" (detail). Mendukung klik, tombol panah kiri/kanan,
     Home/End, serta tombol sebelumnya/berikutnya. Panel nonaktif memakai
     atribut hidden.
     ------------------------------------------------------------------------ */
  function initTimelines() {
    qsa("[data-timeline]").forEach(function (timeline) {
      var tabs = qsa('[role="tab"]', timeline);
      var panels = qsa('[role="tabpanel"]', timeline);
      /* Tombol navigasi & penghitung ada di setiap panel (hanya panel aktif yang terlihat),
         jadi semua elemennya diambil lalu diperbarui bersamaan. */
      var previousButtons = qsa("[data-timeline-prev]", timeline);
      var nextButtons = qsa("[data-timeline-next]", timeline);
      var counters = qsa("[data-timeline-counter]", timeline);
      var total = tabs.length;

      if (total === 0 || panels.length === 0) {
        return;
      }

      var activeIndex = 0;

      function selectTimeline(nextIndex, options) {
        var settings = options || {};
        var targetIndex = ((nextIndex % total) + total) % total; /* selalu berputar 0..total-1 */

        activeIndex = targetIndex;

        tabs.forEach(function (tab, index) {
          var isSelected = index === targetIndex;
          tab.setAttribute("aria-selected", String(isSelected));
          tab.tabIndex = isSelected ? 0 : -1;
        });

        panels.forEach(function (panel, index) {
          panel.hidden = index !== targetIndex;
        });

        var counterText = padTwo(targetIndex + 1) + " / " + padTwo(total);
        counters.forEach(function (counter) {
          counter.textContent = counterText;
        });

        if (settings.focusTab) {
          tabs[targetIndex].focus();
        }

        /* Di layar kecil tab bisa bergeser horizontal; pastikan tab aktif terlihat. */
        if (settings.scrollTab) {
          tabs[targetIndex].scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: prefersReducedMotion.matches ? "auto" : "smooth"
          });
        }
      }

      tabs.forEach(function (tab, index) {
        tab.addEventListener("click", function () {
          selectTimeline(index, { scrollTab: true });
        });

        tab.addEventListener("keydown", function (event) {
          var nextIndex = null;

          if (event.key === "ArrowRight" || event.key === "ArrowDown") {
            nextIndex = index + 1;
          } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
            nextIndex = index - 1;
          } else if (event.key === "Home") {
            nextIndex = 0;
          } else if (event.key === "End") {
            nextIndex = total - 1;
          }

          if (nextIndex !== null) {
            event.preventDefault();
            selectTimeline(nextIndex, { focusTab: true, scrollTab: true });
          }
        });
      });

      previousButtons.forEach(function (button) {
        button.addEventListener("click", function () {
          selectTimeline(activeIndex - 1, { scrollTab: true });
        });
      });

      nextButtons.forEach(function (button) {
        button.addEventListener("click", function () {
          selectTimeline(activeIndex + 1, { scrollTab: true });
        });
      });

      /* Kondisi awal: tahap pertama aktif, tanpa menggulir halaman. */
      selectTimeline(0);
    });
  }

  /* ------------------------------------------------------------------------
     08. Tautan kontak dari js/config.js
     [data-contact-link] diisi href sesuai kanal (email/instagram/whatsapp).
     Kanal kosong disembunyikan, dan pesan cadangan ditampilkan hanya jika
     belum ada satu pun kanal yang terisi.
     ------------------------------------------------------------------------ */
  function initContactLinks() {
    var availableChannels = 0;

    qsa("[data-contact-link]").forEach(function (link) {
      var channel = link.getAttribute("data-contact");
      var value = (contact[channel] || "").trim();
      var item = link.closest("[data-contact-item]");

      if (!value) {
        if (item) {
          item.hidden = true;
        }
        return;
      }

      availableChannels += 1;

      if (channel === "email") {
        link.href = "mailto:" + value;
        link.textContent = value;
      } else if (channel === "whatsapp") {
        link.href = value;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else if (channel === "instagram") {
        var handle = value.replace(/\/+$/, "").split("/").pop();
        link.href = value;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = handle ? "@" + handle.replace(/^@/, "") : "Instagram";
      } else {
        link.href = value;
      }
    });

    if (availableChannels > 0) {
      qsa("[data-contact-fallback]").forEach(function (fallback) {
        fallback.hidden = true;
      });
    }
  }


  /* ------------------------------------------------------------------------
     09. Panel Sinyal Lab di hero beranda
     Node adalah tautan nyata ke materi/Playground. Hover atau fokus
     menyorot jalur SVG dan mengganti keterangan singkat.
     ------------------------------------------------------------------------ */
  function initLabPulse() {
    var pulse = document.querySelector("[data-lab-pulse]");

    if (!pulse) {
      return;
    }

    var nodes = qsa("[data-lab-node]", pulse);
    var copyLabel = pulse.querySelector("[data-lab-copy-label]");
    var copyText = pulse.querySelector("[data-lab-copy-text]");

    if (nodes.length === 0) {
      return;
    }

    function activateNode(node) {
      var key = node.getAttribute("data-lab-node") || "";
      var label = node.getAttribute("data-lab-label") || node.textContent.trim();
      var copy = node.getAttribute("data-lab-copy") || "";

      pulse.setAttribute("data-active", key);

      nodes.forEach(function (item) {
        item.classList.toggle("is-active", item === node);
      });

      if (copyLabel) {
        copyLabel.textContent = label;
      }
      if (copyText) {
        copyText.textContent = copy;
      }
    }

    nodes.forEach(function (node) {
      node.addEventListener("pointerenter", function () {
        activateNode(node);
      });
      node.addEventListener("focus", function () {
        activateNode(node);
      });
      node.addEventListener("pointerdown", function () {
        activateNode(node);
      });
    });

    activateNode(pulse.querySelector("[data-lab-node].is-active") || nodes[0]);
  }


  /* ------------------------------------------------------------------------
     10. Progres baca & indeks bagian
     Garis progres memakai transform scaleX; rail kanan menyorot section
     yang sedang dibaca. Keduanya hanya aktif jika elemennya ada di halaman.
     ------------------------------------------------------------------------ */
  function initReadingProgress() {
    var bar = document.querySelector("[data-read-progress]");
    var rail = document.querySelector("[data-section-rail]");

    if (!bar && !rail) {
      return;
    }

    var beats = 0;
    var railLinks = rail ? qsa('a[href^="#"]', rail) : [];
    var sections = railLinks
      .map(function (link) {
        return document.getElementById(link.getAttribute("href").slice(1));
      })
      .filter(Boolean);
    var header = document.querySelector("[data-header]");

    function updateReadingUi() {
      var doc = document.documentElement;
      var body = document.body;
      var scrollTop = window.pageYOffset || doc.scrollTop || 0;
      var scrollHeight = Math.max(doc.scrollHeight, body ? body.scrollHeight : 0);
      var maxScroll = Math.max(0, scrollHeight - window.innerHeight);
      var progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

      if (bar) {
        bar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
      }

      if (!rail || sections.length === 0) {
        return;
      }

      var headerHeight = header ? header.offsetHeight : 0;
      var probeLine = scrollTop + headerHeight + window.innerHeight * 0.32;
      var activeId = "";

      sections.forEach(function (section) {
        var top = section.getBoundingClientRect().top + scrollTop;

        if (top <= probeLine) {
          activeId = section.id;
        }
      });

      if (maxScroll > 0 && scrollTop >= maxScroll - 2) {
        activeId = sections[sections.length - 1].id;
      }

      railLinks.forEach(function (link) {
        if (link.getAttribute("href") === "#" + activeId) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function requestReadingUpdate() {
      if (beats) {
        return;
      }

      beats = window.requestAnimationFrame(function () {
        beats = 0;
        updateReadingUi();
      });
    }

    updateReadingUi();
    window.addEventListener("scroll", requestReadingUpdate, { passive: true });
    window.addEventListener("resize", requestReadingUpdate);
    window.addEventListener("hashchange", requestReadingUpdate);
  }


  /* ------------------------------------------------------------------------
     Jalankan inisialisasi inti setelah DOM siap.
     ------------------------------------------------------------------------ */
  function init() {
    initCurrentYear();
    initHeaderScrollState();
    initMobileNav();
    initScrollReveal();
    initProjectFilters();
    initAccordions();
    initTimelines();
    initContactLinks();
    initLabPulse();
    initReadingProgress();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
