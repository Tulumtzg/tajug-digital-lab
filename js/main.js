/* ==========================================================================
   Tajug Digital Lab — js/main.js  (Redesign "Digital Editorial", Vol. 01)
   --------------------------------------------------------------------------
   Semua interaksi situs, ditulis dengan JavaScript murni tanpa library:
   01. Tahun berjalan di footer
   02. State header saat halaman digulir
   03. Navigasi mobile (buka/tutup, Escape, klik luar, resize)
   04. Scroll reveal ringan (IntersectionObserver)
   05. Filter jurnal proyek
   06. Accordion (entri belajar yang bisa dibuka-tutup)
   07. Timeline interaktif (tab + keyboard + tombol sebelumnya/berikutnya)
   08. Tautan kontak dari js/config.js
   09. Formulir minat: validasi inline, penghitung karakter, draf surel
   10. Code Playground (syntax highlighting, preview, Console; hanya di playground.html)

   Prinsip: progressive enhancement. Tanpa JavaScript, konten tetap tampil
   dan semua tautan antarhalaman tetap berfungsi. Semua panel yang bisa
   dibuka-tutup ditutup oleh JS saat inisialisasi (bukan lewat atribut hidden
   di HTML), sehingga pengguna tanpa JS tetap melihat seluruh isinya.
   ========================================================================== */

(function () {
  "use strict";

  /* Ambil konfigurasi dengan aman; jika config.js belum dimuat, pakai objek kosong. */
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

    function setMenuState(isOpen) {
      var toggleLabel = toggleButton.querySelector(".nav-toggle-label");

      toggleButton.setAttribute("aria-expanded", String(isOpen));
      toggleButton.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
      if (toggleLabel) {
        toggleLabel.textContent = isOpen ? "Tutup" : "Menu";
      }
      navigation.setAttribute("data-open", String(isOpen));
      document.documentElement.classList.toggle("nav-open", isOpen);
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
      setMenuState(!isCurrentlyOpen);
    });

    /* Menutup menu setelah pengguna memilih tautan. */
    navigation.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        closeMenu(false);
      }
    });

    /* Tombol Escape menutup menu dan mengembalikan fokus ke tombol menu. */
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu(true);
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
       <div data-filter-root>
         <button data-filter="all"> ... <span data-filter-count></span></button>
         <p data-filter-status></p>          (opsional, ringkasan yang terlihat)
         <article data-entry data-status="berjalan"> ... </article>
         <div data-filter-empty> ... </div>  (ditampilkan jika 0 hasil)
       </div>
     Semua daftar filter di halaman mana pun ditangani oleh fungsi yang sama.
     ------------------------------------------------------------------------ */
  function initProjectFilters() {
    qsa("[data-filter-root]").forEach(function (root) {
      var buttons = qsa("[data-filter]", root);
      var entries = qsa("[data-entry]", root);
      var statusText = root.querySelector("[data-filter-status]");
      var emptyState = root.querySelector("[data-filter-empty]");

      if (buttons.length === 0 || entries.length === 0) {
        return;
      }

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

      buttons.forEach(function (button) {
        button.addEventListener("click", function () {
          applyFilter(button.getAttribute("data-filter"));
        });
      });

      /* Kondisi awal: tampilkan semua entri. */
      applyFilter("all");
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
     09. Formulir minat "Join Us"
     Validasi dilakukan di JS agar pesan kesalahan bisa ditampilkan inline
     di bawah setiap kolom. Jika valid, draf surel (mailto:) dibuka di
     aplikasi surel pengguna. Tidak ada data yang dikirim ke server.
     ------------------------------------------------------------------------ */
  function initJoinForm() {
    var form = document.querySelector("[data-join-form]");

    if (!form) {
      return;
    }

    var messageBox = form.querySelector("[data-form-message]");
    var charCounter = form.querySelector("[data-char-count]");
    var messageField = form.elements["message"];
    var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var PHONE_PATTERN = /^\+?[\d\s().-]{8,18}$/;

    /* Daftar kolom yang divalidasi beserta pesan kesalahannya. */
    var validators = {
      name: function (value) {
        if (value.length === 0) {
          return "Tulis nama atau panggilanmu.";
        }
        if (value.length < 2) {
          return "Nama minimal 2 karakter.";
        }
        return "";
      },
      contact: function (value) {
        if (value.length === 0) {
          return "Isi email atau nomor WhatsApp agar kami bisa membalas.";
        }

        if (EMAIL_PATTERN.test(value)) {
          return "";
        }

        if (PHONE_PATTERN.test(value)) {
          var digitCount = value.replace(/\D/g, "").length;
          if (digitCount >= 9 && digitCount <= 15) {
            return "";
          }
        }

        return "Masukkan email yang valid (nama@contoh.com) atau nomor WhatsApp 9–15 angka.";
      },
      interest: function (value) {
        if (value.length === 0) {
          return "Pilih salah satu bidang yang paling menarik bagimu.";
        }
        return "";
      },
      message: function (value) {
        if (value.length > 600) {
          return "Pesan maksimal 600 karakter.";
        }
        return "";
      }
    };

    function getRecipientEmail() {
      var joinRecipient = (config.joinRecipientEmail || "").trim();
      var contactEmail = (contact.email || "").trim();
      return joinRecipient || contactEmail;
    }

    function showMessage(text, tone) {
      if (!messageBox) {
        return;
      }

      messageBox.textContent = text;

      if (tone) {
        messageBox.setAttribute("data-tone", tone);
      } else {
        messageBox.removeAttribute("data-tone");
      }
    }

    /* Terapkan hasil validasi ke satu kolom: pesan error, aria-invalid, dan class. */
    function setFieldUI(fieldName, errorText) {
      var field = form.elements[fieldName];
      var wrapper = field ? field.closest(".form-field") : null;
      var errorElement = form.querySelector('[data-error-for="' + fieldName + '"]');

      if (errorElement) {
        errorElement.textContent = errorText;
        errorElement.hidden = errorText === "";
      }

      if (field) {
        if (errorText) {
          field.setAttribute("aria-invalid", "true");
        } else {
          field.removeAttribute("aria-invalid");
        }
      }

      if (wrapper) {
        wrapper.classList.toggle("has-error", Boolean(errorText));
      }
    }

    function validateField(fieldName) {
      var field = form.elements[fieldName];
      var validator = validators[fieldName];

      if (!field || !validator) {
        return "";
      }

      var errorText = validator(field.value.trim());
      setFieldUI(fieldName, errorText);
      return errorText;
    }

    function updateCharCounter() {
      if (charCounter && messageField) {
        charCounter.textContent = messageField.value.length + " / 600";
      }
    }

    /* Validasi langsung saat pengguna memperbaiki kolom yang sebelumnya salah. */
    Object.keys(validators).forEach(function (fieldName) {
      var field = form.elements[fieldName];

      if (!field) {
        return;
      }

      var eventName = field.tagName === "SELECT" ? "change" : "input";

      field.addEventListener(eventName, function () {
        var wrapper = field.closest(".form-field");

        if (wrapper && wrapper.classList.contains("has-error")) {
          validateField(fieldName);
        }

        /* Ringkasan error lama dibersihkan begitu pengguna mulai memperbaiki isian. */
        if (messageBox && messageBox.getAttribute("data-tone") === "error") {
          showMessage("", null);
        }
      });

      field.addEventListener("blur", function () {
        if (field.value.trim() !== "") {
          validateField(fieldName);
        }
      });
    });

    if (messageField) {
      messageField.addEventListener("input", updateCharCounter);
      updateCharCounter();
    }

    /* Beri tahu sejak awal jika kanal kontak belum dikonfigurasi. */
    if (!getRecipientEmail()) {
      showMessage(
        "Kanal kontak resmi belum diatur, jadi formulir ini belum bisa mengirim pesan. " +
          "Silakan kembali lagi nanti atau hubungi pengelola Tajug Digital Lab secara langsung.",
        "warning"
      );
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var fieldNames = Object.keys(validators);
      var firstInvalidField = null;
      var errorCount = 0;

      fieldNames.forEach(function (fieldName) {
        var errorText = validateField(fieldName);

        if (errorText) {
          errorCount += 1;
          if (!firstInvalidField) {
            firstInvalidField = form.elements[fieldName];
          }
        }
      });

      if (errorCount > 0) {
        showMessage(
          "Masih ada " + errorCount + " kolom yang perlu diperiksa sebelum pesan bisa dibuat.",
          "error"
        );

        if (firstInvalidField) {
          firstInvalidField.focus();
        }
        return;
      }

      var recipient = getRecipientEmail();

      if (!recipient) {
        showMessage(
          "Kanal kontak resmi belum diatur, jadi pesan belum bisa dikirim. " +
            "Silakan hubungi pengelola Tajug Digital Lab secara langsung.",
          "warning"
        );
        return;
      }

      var name = form.elements["name"].value.trim();
      var contactInfo = form.elements["contact"].value.trim();
      var interest = form.elements["interest"].value;
      var message = form.elements["message"].value.trim();

      var subject = "Minat bergabung — Tajug Digital Lab (" + name + ")";
      var bodyLines = [
        "Halo Tajug Digital Lab,",
        "",
        "Saya tertarik untuk bergabung atau berkolaborasi.",
        "",
        "Nama: " + name,
        "Kontak: " + contactInfo,
        "Bidang minat: " + interest,
        "",
        "Pesan:",
        message || "(tidak ada pesan tambahan)",
        "",
        "Terima kasih."
      ];

      var mailtoLink =
        "mailto:" +
        recipient +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyLines.join("\r\n"));

      showMessage(
        "Aplikasi surel Anda akan dibuka dengan draf pesan. Periksa kembali lalu tekan kirim di aplikasi tersebut.",
        "success"
      );

      window.location.href = mailtoLink;
    });
  }

  /* ------------------------------------------------------------------------
     10. Code Playground
     Tiga textarea (HTML, CSS, JavaScript) dengan tab ARIA, gutter nomor
     baris, syntax highlighting ringan (lapisan pre/code di belakang textarea
     transparan), live preview iframe, dan panel Console. Kode pengguna TIDAK
     pernah dieksekusi di halaman utama: semuanya dirakit menjadi dokumen
     srcdoc di dalam iframe sandbox="allow-scripts" (tanpa allow-same-origin)
     dan tidak dikirim ke server. Penjaga di dalam iframe menangkap
     console.log/info/warn/error, error runtime, dan unhandledrejection lalu
     mengirimkannya ke halaman induk lewat window.postMessage; halaman induk
     hanya menerima pesan yang benar-benar berasal dari iframe pratinjau.
     ------------------------------------------------------------------------ */

  /* Peta kata kunci untuk syntax highlighting JavaScript. */
  function pgWordMap(words) {
    var map = {};
    words.split(" ").forEach(function (word) {
      map[word] = true;
    });
    return map;
  }

  var PG_JS_KEYWORDS = pgWordMap(
    "async await break case catch class const continue debugger default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch this throw try typeof var void while with yield"
  );
  var PG_JS_LITERALS = pgWordMap("true false null undefined NaN Infinity");
  var PG_JS_BUILTINS = pgWordMap(
    "console window document globalThis Math JSON Object Array String Number Boolean Symbol BigInt Function Date RegExp Map Set WeakMap WeakSet Promise Error TypeError RangeError SyntaxError ReferenceError EvalError URIError AggregateError parseInt parseFloat isNaN isFinite encodeURI decodeURI encodeURIComponent decodeURIComponent setTimeout clearTimeout setInterval clearInterval queueMicrotask requestAnimationFrame cancelAnimationFrame fetch alert confirm prompt localStorage sessionStorage navigator location history performance crypto structuredClone"
  );
  var PG_CSS_GROUP_ATRULES = pgWordMap(
    "media supports container layer scope keyframes -webkit-keyframes document starting-style"
  );

  /* Tambahkan token ke daftar; token bertipe sama yang bersebelahan digabung
     agar jumlah simpul DOM tetap sedikit. Nilai token selalu teks mentah. */
  function pgAddToken(tokens, type, value) {
    if (!value) {
      return;
    }
    var last = tokens[tokens.length - 1];
    if (last && last.type === type) {
      last.value += value;
    } else {
      tokens.push({ type: type, value: value });
    }
  }

  /* Tokenizer JavaScript: komentar, string/template, regex, angka, kata
     kunci, literal, built-in, fungsi, properti, dan operator. */
  function pgTokenizeJs(source) {
    var tokens = [];
    var len = source.length;
    var i = 0;
    var lastSig = null;

    function emit(type, value, significant) {
      if (!value) {
        return;
      }
      pgAddToken(tokens, type, value);
      if (significant !== false) {
        lastSig = { type: type, value: value };
      }
    }

    function canStartRegex() {
      if (!lastSig) {
        return true;
      }
      if (lastSig.type === "tok-keyword") {
        return (
          [
            "return", "typeof", "instanceof", "in", "of", "new", "delete",
            "void", "throw", "case", "do", "else", "yield", "await"
          ].indexOf(lastSig.value) !== -1
        );
      }
      if (lastSig.type === "tok-punct" || lastSig.type === "tok-operator") {
        return (
          [
            "(", "[", "{", ",", ";", ":", "=", "!", "?", "&", "|", "+", "-",
            "*", "%", "^", "~", "<", ">", "=>", "&&", "||", "??", "==", "===",
            "!=", "!==", "<=", ">=", "+=", "-=", "*=", "/=", "%=", "**=",
            "&=", "|=", "^=", "<<", ">>", ">>>", "<<=", ">>=", ">>>=", "&&=",
            "||=", "??="
          ].indexOf(lastSig.value) !== -1
        );
      }
      return false;
    }

    function scanString(start, quote) {
      var j = start + 1;
      while (j < len) {
        var c = source.charAt(j);
        if (c === "\\") {
          j += 2;
          continue;
        }
        if (c === quote) {
          return j - start + 1;
        }
        if (c === "\n" || c === "\r") {
          if (quote === "`") {
            j += 1;
            continue;
          }
          return j - start;
        }
        j += 1;
      }
      return len - start;
    }

    function scanRegex(start) {
      var j = start + 1;
      var inClass = false;
      if (j >= len || source.charAt(j) === "/" || source.charAt(j) === "*") {
        return 0;
      }
      while (j < len) {
        var c = source.charAt(j);
        if (c === "\\") {
          var escaped = source.charAt(j + 1);
          if (!escaped || escaped === "\n" || escaped === "\r") {
            return 0;
          }
          j += 2;
          continue;
        }
        if (c === "\n" || c === "\r") {
          return 0;
        }
        if (c === "[") {
          inClass = true;
          j += 1;
          continue;
        }
        if (c === "]") {
          inClass = false;
          j += 1;
          continue;
        }
        if (c === "/" && !inClass) {
          j += 1;
          while (j < len && /[a-z]/i.test(source.charAt(j))) {
            j += 1;
          }
          return j - start;
        }
        j += 1;
      }
      return 0;
    }

    function nextNonSpace(index) {
      var j = index;
      while (j < len && /\s/.test(source.charAt(j))) {
        j += 1;
      }
      return source.charAt(j);
    }

    while (i < len) {
      var ch = source.charAt(i);

      if (/\s/.test(ch)) {
        var wsStart = i;
        while (i < len && /\s/.test(source.charAt(i))) {
          i += 1;
        }
        emit(null, source.slice(wsStart, i), false);
        continue;
      }

      if (ch === "/" && source.charAt(i + 1) === "/") {
        var lineEnd = source.indexOf("\n", i + 2);
        var lineStop = lineEnd === -1 ? len : lineEnd;
        emit("tok-comment", source.slice(i, lineStop));
        i = lineStop;
        continue;
      }

      if (ch === "/" && source.charAt(i + 1) === "*") {
        var blockEnd = source.indexOf("*/", i + 2);
        var blockStop = blockEnd === -1 ? len : blockEnd + 2;
        emit("tok-comment", source.slice(i, blockStop));
        i = blockStop;
        continue;
      }

      if (ch === '"' || ch === "'" || ch === "`") {
        var strLength = scanString(i, ch);
        emit("tok-string", source.slice(i, i + strLength));
        i += strLength;
        continue;
      }

      if (
        ch === "/" &&
        canStartRegex() &&
        i + 1 < len &&
        source.charAt(i + 1) !== "/" &&
        source.charAt(i + 1) !== "*"
      ) {
        var regexLength = scanRegex(i);
        if (regexLength > 0) {
          emit("tok-regex", source.slice(i, i + regexLength));
          i += regexLength;
          continue;
        }
      }

      if (
        (ch >= "0" && ch <= "9") ||
        (ch === "." && source.charAt(i + 1) >= "0" && source.charAt(i + 1) <= "9")
      ) {
        var numMatch = /^(?:0[xX][0-9A-Fa-f_]+n?|0[bB][01_]+n?|0[oO][0-7_]+n?|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?n?)/.exec(
          source.slice(i)
        );
        if (numMatch) {
          emit("tok-number", numMatch[0]);
          i += numMatch[0].length;
          continue;
        }
      }

      if (/[A-Za-z_$\u00C0-\uFFFF]/.test(ch)) {
        var identMatch = /^[A-Za-z_$\u00C0-\uFFFF][A-Za-z0-9_$\u00C0-\uFFFF]*/.exec(
          source.slice(i)
        );
        var word = identMatch[0];
        var wordType = null;

        if (PG_JS_KEYWORDS[word]) {
          wordType = "tok-keyword";
        } else if (PG_JS_LITERALS[word]) {
          wordType = "tok-boolean";
        } else if (PG_JS_BUILTINS[word]) {
          wordType = "tok-builtin";
        } else if (lastSig && lastSig.type === "tok-punct" && lastSig.value === ".") {
          wordType = "tok-property";
        } else if (nextNonSpace(i + word.length) === "(") {
          wordType = "tok-function";
        }

        emit(wordType, word);
        i += word.length;
        continue;
      }

      if (source.substr(i, 3) === "...") {
        emit("tok-operator", "...");
        i += 3;
        continue;
      }

      if (source.substr(i, 2) === "?.") {
        emit("tok-operator", "?.");
        i += 2;
        continue;
      }

      if ("(){}[];,.:".indexOf(ch) !== -1) {
        emit("tok-punct", ch);
        i += 1;
        continue;
      }

      var opMatch = /^(?:>>>=|===|!==|>>>|<<=|>>=|&&=|\|\|=|\?\?=|\*\*=|=>|==|!=|<=|>=|&&|\|\||\?\?|\+\+|--|\+=|-=|\*=|\/=|%=|\*\*|<<|>>|&=|\|=|\^=|[+\-*/%=<>!&|^~?])/.exec(
        source.slice(i)
      );
      if (opMatch) {
        emit("tok-operator", opMatch[0]);
        i += opMatch[0].length;
        continue;
      }

      emit(null, ch);
      i += 1;
    }

    return tokens;
  }

  /* Tokenizer CSS: komentar, string, at-rule, selector, properti, nilai
     (angka/warna/unit), fungsi, variabel kustom, dan tanda baca. */
  function pgTokenizeCss(source) {
    var tokens = [];
    var len = source.length;
    var i = 0;
    var mode = "selector";
    var groupPrelude = false;

    while (i < len) {
      var ch = source.charAt(i);

      if (/\s/.test(ch)) {
        var wsStart = i;
        while (i < len && /\s/.test(source.charAt(i))) {
          i += 1;
        }
        pgAddToken(tokens, null, source.slice(wsStart, i));
        continue;
      }

      if (ch === "/" && source.charAt(i + 1) === "*") {
        var blockEnd = source.indexOf("*/", i + 2);
        var blockStop = blockEnd === -1 ? len : blockEnd + 2;
        pgAddToken(tokens, "tok-comment", source.slice(i, blockStop));
        i = blockStop;
        continue;
      }

      if (ch === '"' || ch === "'") {
        var j = i + 1;
        while (j < len) {
          var qc = source.charAt(j);
          if (qc === "\\") {
            j += 2;
            continue;
          }
          if (qc === ch) {
            j += 1;
            break;
          }
          if (qc === "\n" || qc === "\r") {
            break;
          }
          j += 1;
        }
        if (j > len) {
          j = len;
        }
        pgAddToken(tokens, "tok-string", source.slice(i, j));
        i = j;
        continue;
      }

      if (ch === "{") {
        pgAddToken(tokens, "tok-punct", ch);
        i += 1;
        if (!(mode === "selector" && groupPrelude)) {
          mode = "decl";
        }
        groupPrelude = false;
        continue;
      }

      if (ch === "}") {
        pgAddToken(tokens, "tok-punct", ch);
        i += 1;
        mode = "selector";
        groupPrelude = false;
        continue;
      }

      if (ch === ";") {
        pgAddToken(tokens, "tok-punct", ch);
        i += 1;
        if (mode === "selector") {
          groupPrelude = false;
        }
        continue;
      }

      if (ch === "@") {
        var atMatch = /^@[A-Za-z-]+/.exec(source.slice(i));
        if (atMatch) {
          pgAddToken(tokens, "tok-atrule", atMatch[0]);
          if (mode === "selector") {
            groupPrelude = !!PG_CSS_GROUP_ATRULES[atMatch[0].slice(1).toLowerCase()];
          }
          i += atMatch[0].length;
          continue;
        }
        pgAddToken(tokens, "tok-punct", ch);
        i += 1;
        continue;
      }

      if (mode === "decl") {
        var propMatch = /^(--[A-Za-z0-9_-]+|[A-Za-z-]+)(?=\s*:)/.exec(source.slice(i));
        if (propMatch) {
          pgAddToken(tokens, "tok-property", propMatch[0]);
          i += propMatch[0].length;
          continue;
        }

        if (ch === "#") {
          var hexMatch = /^#(?:[0-9A-Fa-f]{3,8})(?![0-9A-Za-z_-])/.exec(source.slice(i));
          if (hexMatch) {
            pgAddToken(tokens, "tok-number", hexMatch[0]);
            i += hexMatch[0].length;
            continue;
          }
        }

        if (
          (ch >= "0" && ch <= "9") ||
          (ch === "." && source.charAt(i + 1) >= "0" && source.charAt(i + 1) <= "9") ||
          ((ch === "-" || ch === "+") && /[0-9.]/.test(source.charAt(i + 1)))
        ) {
          var numMatch = /^[+-]?(?:\d*\.\d+|\d+\.?)(?:[eE][+-]?\d+)?(?:%|[A-Za-z]+)?/.exec(
            source.slice(i)
          );
          if (numMatch) {
            pgAddToken(tokens, "tok-number", numMatch[0]);
            i += numMatch[0].length;
            continue;
          }
        }

        if (ch === "!") {
          var importantMatch = /^!important\b/i.exec(source.slice(i));
          if (importantMatch) {
            pgAddToken(tokens, "tok-keyword", importantMatch[0]);
            i += importantMatch[0].length;
            continue;
          }
        }

        if (/[A-Za-z_-]/.test(ch)) {
          var valueIdent = /^(?:--)?[A-Za-z_-][A-Za-z0-9_-]*/.exec(source.slice(i));
          if (valueIdent) {
            var afterIdent = source.slice(i + valueIdent[0].length);
            var isVariable = valueIdent[0].indexOf("--") === 0;
            var valueType = isVariable ? "tok-variable" : null;
            if (/^\s*\(/.test(afterIdent)) {
              valueType = "tok-function";
            }
            pgAddToken(tokens, valueType, valueIdent[0]);
            i += valueIdent[0].length;
            continue;
          }
        }

        if (ch === ":") {
          pgAddToken(tokens, "tok-operator", ch);
          i += 1;
          continue;
        }

        if ("(),".indexOf(ch) !== -1) {
          pgAddToken(tokens, "tok-punct", ch);
          i += 1;
          continue;
        }

        pgAddToken(tokens, "tok-operator", ch);
        i += 1;
        continue;
      }

      /* Mode selector: kumpulkan teks selector sampai pembatas blok. */
      var selectorMatch = /^[^{}@;"'\/]+/.exec(source.slice(i));
      if (selectorMatch) {
        pgAddToken(tokens, "tok-selector", selectorMatch[0]);
        i += selectorMatch[0].length;
        continue;
      }

      pgAddToken(tokens, null, ch);
      i += 1;
    }

    return tokens;
  }

  /* Tokenizer HTML: komentar, doctype, tag, atribut, string atribut, entity,
     dan isi <script>/<style> yang ditokenisasi dengan tokenizer JS/CSS. */
  function pgTokenizeHtml(source) {
    var tokens = [];
    var len = source.length;
    var i = 0;
    var rawTag = null;

    while (i < len) {
      if (rawTag) {
        var closeRe = new RegExp("</" + rawTag + "\\s*>", "ig");
        closeRe.lastIndex = i;
        var closeMatch = closeRe.exec(source);

        if (closeMatch) {
          var inner = source.slice(i, closeMatch.index);
          if (inner) {
            var innerTokens =
              rawTag === "script" ? pgTokenizeJs(inner) : pgTokenizeCss(inner);
            innerTokens.forEach(function (token) {
              pgAddToken(tokens, token.type, token.value);
            });
          }
          i = closeMatch.index;
          rawTag = null;
          continue;
        }

        var rest = source.slice(i);
        var restTokens = rawTag === "script" ? pgTokenizeJs(rest) : pgTokenizeCss(rest);
        restTokens.forEach(function (token) {
          pgAddToken(tokens, token.type, token.value);
        });
        i = len;
        break;
      }

      var ch = source.charAt(i);

      if (ch === "<") {
        if (source.substr(i, 4) === "<!--") {
          var commentEnd = source.indexOf("-->", i + 4);
          var commentStop = commentEnd === -1 ? len : commentEnd + 3;
          pgAddToken(tokens, "tok-comment", source.slice(i, commentStop));
          i = commentStop;
          continue;
        }

        if (/^<!doctype/i.test(source.slice(i, i + 9))) {
          var doctypeEnd = source.indexOf(">", i + 2);
          var doctypeStop = doctypeEnd === -1 ? len : doctypeEnd + 1;
          pgAddToken(tokens, "tok-doctype", source.slice(i, doctypeStop));
          i = doctypeStop;
          continue;
        }

        if (source.substr(i, 2) === "<!" || source.substr(i, 2) === "<?") {
          var metaEnd = source.indexOf(">", i + 2);
          var metaStop = metaEnd === -1 ? len : metaEnd + 1;
          pgAddToken(tokens, "tok-meta", source.slice(i, metaStop));
          i = metaStop;
          continue;
        }

        var tagMatch = /^<(\/?)([A-Za-z][A-Za-z0-9:-]*)/.exec(source.slice(i));
        if (tagMatch) {
          pgAddToken(tokens, "tok-punct", "<" + tagMatch[1]);
          pgAddToken(tokens, "tok-tag", tagMatch[2]);
          i += tagMatch[0].length;

          var tagName = tagMatch[2].toLowerCase();
          var isClosing = tagMatch[1] === "/";
          var selfClosing = false;

          while (i < len) {
            var attrChar = source.charAt(i);

            if (attrChar === ">") {
              pgAddToken(tokens, "tok-punct", ">");
              i += 1;
              break;
            }

            if (attrChar === "/" && source.charAt(i + 1) === ">") {
              pgAddToken(tokens, "tok-punct", "/>");
              selfClosing = true;
              i += 2;
              break;
            }

            if (/\s/.test(attrChar)) {
              var attrWsStart = i;
              while (i < len && /\s/.test(source.charAt(i))) {
                i += 1;
              }
              pgAddToken(tokens, null, source.slice(attrWsStart, i));
              continue;
            }

            if (attrChar === "=") {
              pgAddToken(tokens, "tok-operator", "=");
              i += 1;
              continue;
            }

            if (attrChar === '"' || attrChar === "'") {
              var aq = i + 1;
              while (aq < len && source.charAt(aq) !== attrChar) {
                if (source.charAt(aq) === "\\") {
                  aq += 1;
                }
                aq += 1;
              }
              var aqStop = Math.min(len, aq + 1);
              pgAddToken(tokens, "tok-string", source.slice(i, aqStop));
              i = aqStop;
              continue;
            }

            var attrMatch = /^[^\s=\/>"']+/.exec(source.slice(i));
            if (attrMatch) {
              pgAddToken(tokens, "tok-attr", attrMatch[0]);
              i += attrMatch[0].length;
              continue;
            }

            pgAddToken(tokens, null, attrChar);
            i += 1;
          }

          if (!isClosing && !selfClosing && (tagName === "script" || tagName === "style")) {
            rawTag = tagName;
          }
          continue;
        }

        pgAddToken(tokens, null, "<");
        i += 1;
        continue;
      }

      if (ch === "&") {
        var entityMatch = /^&(?:[A-Za-z][A-Za-z0-9]{1,31}|#\d{1,7}|#x[0-9A-Fa-f]{1,6});/.exec(
          source.slice(i)
        );
        if (entityMatch) {
          pgAddToken(tokens, "tok-meta", entityMatch[0]);
          i += entityMatch[0].length;
          continue;
        }
        pgAddToken(tokens, null, "&");
        i += 1;
        continue;
      }

      var textStart = i;
      i += 1;
      while (i < len && source.charAt(i) !== "<" && source.charAt(i) !== "&") {
        i += 1;
      }
      pgAddToken(tokens, null, source.slice(textStart, i));
    }

    return tokens;
  }

  /* Render token ke elemen <code> memakai textContent/DOM node, bukan
     innerHTML, sehingga karakter <, >, kutip, dan & selalu aman. */
  function pgRenderHighlight(codeElement, language, source) {
    if (!codeElement) {
      return;
    }

    var text = String(source);
    var tokens =
      language === "html"
        ? pgTokenizeHtml(text)
        : language === "css"
          ? pgTokenizeCss(text)
          : pgTokenizeJs(text);

    var fragment = document.createDocumentFragment();

    tokens.forEach(function (token) {
      if (!token.value) {
        return;
      }
      if (token.type) {
        var span = document.createElement("span");
        span.className = token.type;
        span.textContent = token.value;
        fragment.appendChild(span);
      } else {
        fragment.appendChild(document.createTextNode(token.value));
      }
    });

    /* Zero-width space menjaga baris kosong terakhir (setelah newline)
       tetap punya tinggi sehingga scroll mirror setara textarea. */
    fragment.appendChild(document.createTextNode("\u200B"));

    while (codeElement.firstChild) {
      codeElement.removeChild(codeElement.firstChild);
    }
    codeElement.appendChild(fragment);
  }

  /* Penjaga yang ditanam di <head> dokumen pratinjau. Fungsi ini tidak
     pernah dipanggil di halaman induk; sumbernya disisipkan ke srcdoc. */
  function previewErrorGuard() {
    var MAX_LENGTH = 6000;
    var MAX_DEPTH = 3;
    var MAX_ITEMS = 40;
    var LEVELS = ["log", "info", "warn", "error"];

    function truncate(text) {
      var value = String(text);
      return value.length > MAX_LENGTH ? value.slice(0, MAX_LENGTH) + "\u2026" : value;
    }

    function send(level, text) {
      try {
        parent.postMessage(
          {
            type: "tdl-playground-console",
            level: level,
            text: truncate(text),
            time: Date.now()
          },
          "*"
        );
      } catch (ignore) {}
    }

    function describe(value, depth, seen) {
      try {
        if (value === null) {
          return "null";
        }
        if (value === undefined) {
          return "undefined";
        }

        var type = typeof value;

        if (type === "string") {
          return depth === 0 ? value : JSON.stringify(value);
        }
        if (type === "number") {
          return value === 0 && 1 / value === -Infinity ? "-0" : String(value);
        }
        if (type === "boolean") {
          return String(value);
        }
        if (type === "bigint") {
          return String(value) + "n";
        }
        if (type === "symbol") {
          return String(value);
        }
        if (type === "function") {
          return "[Function " + (value.name || "anonymous") + "]";
        }

        var tag = Object.prototype.toString.call(value);

        if (tag === "[object Error]" || value instanceof Error) {
          var errName = value.name ? String(value.name) : "Error";
          var errMessage = value.message ? String(value.message) : "";
          return errMessage ? errName + ": " + errMessage : errName;
        }
        if (tag === "[object Date]") {
          var time = value.getTime();
          return isNaN(time) ? "Invalid Date" : value.toISOString();
        }
        if (tag === "[object RegExp]") {
          return String(value);
        }
        if (tag === "[object Promise]") {
          return "[Promise]";
        }
        if (typeof value.nodeType === "number" && typeof value.nodeName === "string") {
          if (value.nodeType === 1) {
            return "<" + value.nodeName.toLowerCase() + ">";
          }
          return "[" + value.nodeName + "]";
        }

        if (seen.indexOf(value) !== -1) {
          return "[Circular]";
        }
        if (depth >= MAX_DEPTH) {
          return Array.isArray(value) ? "[Array]" : "[Object]";
        }

        seen.push(value);

        try {
          if (Array.isArray(value)) {
            var items = [];
            var itemCount = Math.min(value.length, MAX_ITEMS);
            for (var a = 0; a < itemCount; a += 1) {
              items.push(describe(value[a], depth + 1, seen));
            }
            if (value.length > MAX_ITEMS) {
              items.push("\u2026 +" + (value.length - MAX_ITEMS) + " item");
            }
            return "[" + items.join(", ") + "]";
          }

          if (typeof Map !== "undefined" && value instanceof Map) {
            var mapParts = [];
            var mapMore = 0;
            value.forEach(function (mapValue, mapKey) {
              if (mapParts.length < MAX_ITEMS) {
                mapParts.push(
                  describe(mapKey, depth + 1, seen) +
                    " => " +
                    describe(mapValue, depth + 1, seen)
                );
              } else {
                mapMore += 1;
              }
            });
            if (mapMore > 0) {
              mapParts.push("\u2026 +" + mapMore + " item");
            }
            return "Map(" + value.size + ") {" + mapParts.join(", ") + "}";
          }

          if (typeof Set !== "undefined" && value instanceof Set) {
            var setParts = [];
            var setMore = 0;
            value.forEach(function (setValue) {
              if (setParts.length < MAX_ITEMS) {
                setParts.push(describe(setValue, depth + 1, seen));
              } else {
                setMore += 1;
              }
            });
            if (setMore > 0) {
              setParts.push("\u2026 +" + setMore + " item");
            }
            return "Set(" + value.size + ") {" + setParts.join(", ") + "}";
          }

          if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView && ArrayBuffer.isView(value)) {
            var viewParts = [];
            var viewLength = Math.min(value.length || 0, MAX_ITEMS);
            for (var v = 0; v < viewLength; v += 1) {
              viewParts.push(String(value[v]));
            }
            if ((value.length || 0) > MAX_ITEMS) {
              viewParts.push("\u2026");
            }
            return (value.constructor && value.constructor.name ? value.constructor.name : "TypedArray") + "[" + viewParts.join(", ") + "]";
          }

          var keys = Object.keys(value);
          var parts = [];
          var count = Math.min(keys.length, MAX_ITEMS);

          for (var k = 0; k < count; k += 1) {
            var key = keys[k];
            var keyLabel = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key)
              ? key
              : JSON.stringify(key);
            var propValue;
            try {
              propValue = describe(value[key], depth + 1, seen);
            } catch (propError) {
              propValue = "[Nilai tidak dapat dibaca]";
            }
            parts.push(keyLabel + ": " + propValue);
          }

          if (keys.length > MAX_ITEMS) {
            parts.push("\u2026 +" + (keys.length - MAX_ITEMS) + " properti");
          }

          return "{" + parts.join(", ") + "}";
        } finally {
          seen.pop();
        }
      } catch (error) {
        return "[Nilai tidak dapat ditampilkan]";
      }
    }

    function formatArgs(args) {
      try {
        if (!args.length) {
          return "(tanpa argumen)";
        }
        var parts = [];
        for (var i = 0; i < args.length; i += 1) {
          parts.push(describe(args[i], 0, []));
        }
        return parts.join(" ");
      } catch (error) {
        return "[Nilai tidak dapat ditampilkan]";
      }
    }

    /* Bungkus console.log/info/warn/error tanpa menghilangkan fungsi asli. */
    var nativeConsole = window.console;
    if (!nativeConsole) {
      try {
        nativeConsole = {};
        window.console = nativeConsole;
      } catch (ignoreConsole) {}
    }

    if (nativeConsole) {
      LEVELS.forEach(function (level) {
        var original = nativeConsole[level];
        var wrapped = function () {
          send(level, formatArgs(arguments));
          if (typeof original === "function") {
            try {
              original.apply(nativeConsole, arguments);
            } catch (ignoreNative) {}
          }
        };
        try {
          nativeConsole[level] = wrapped;
        } catch (ignoreAssign) {}
      });
    }

    var overlay = null;

    function showOverlay(message) {
      try {
        if (!overlay) {
          overlay = document.createElement("pre");
          overlay.setAttribute("role", "alert");
          overlay.style.cssText =
            "position:fixed;left:0;right:0;bottom:0;z-index:2147483647;margin:0;padding:10px 12px;max-height:50%;overflow:auto;background:#8a2e1c;color:#ffffff;font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;white-space:pre-wrap;word-break:break-word;text-align:left;";
          (document.body || document.documentElement).appendChild(overlay);
        }
        overlay.textContent = "Kesalahan JavaScript: " + message;
      } catch (ignoreOverlay) {}
    }

    window.addEventListener("error", function (event) {
      var message = "";

      try {
        var error = event ? event.error : null;

        if (error) {
          if (Object.prototype.toString.call(error) === "[object Error]" || error instanceof Error) {
            message =
              (error.name || "Error") + (error.message ? ": " + error.message : "");
          } else {
            message = describe(error, 0, []);
          }
        }

        if (!message && event && event.message) {
          message = String(event.message);
        }
        if (!message) {
          message = "Terjadi kesalahan saat menjalankan kode.";
        }

        if (event && typeof event.lineno === "number" && event.lineno > 0) {
          message +=
            " (baris " +
            event.lineno +
            (typeof event.colno === "number" && event.colno > 0
              ? ", kolom " + event.colno
              : "") +
            ")";
        }
      } catch (ignoreError) {
        message = "Terjadi kesalahan saat menjalankan kode.";
      }

      send("error", message);
      showOverlay(message);
    });

    window.addEventListener("unhandledrejection", function (event) {
      var message = "Promise ditolak.";

      try {
        var reason = event ? event.reason : undefined;
        message = "Promise ditolak: " + describe(reason, 0, []);
      } catch (ignoreRejection) {}

      send("error", message);
      showOverlay(message);
    });

    window.addEventListener("keydown", function (event) {
      if (event.key === "Escape" || event.key === "Esc") {
        try {
          parent.postMessage("tdl-playground-escape", "*");
        } catch (ignoreEscape) {}
      }
    });
  }

  function initPlayground() {
    var root = document.querySelector("[data-playground]");

    if (!root) {
      return;
    }

    var SAMPLE = {
      html: "<h1>Halo Dunia</h1><p>Aku sedang belajar membuat website.</p>",
      css: "h1 { color: teal; }",
      js: "document.querySelector('h1').textContent = 'Aku berhasil menjalankan JavaScript!';"
    };

    /* Penjaga galat + console guard yang ditempel di <head> pratinjau. */
    var ERROR_GUARD = "<script>(" + previewErrorGuard.toString() + ")();</" + "script>";

    var CONSOLE_LEVEL_LABELS = {
      log: "LOG",
      info: "INFO",
      warn: "WARN",
      error: "ERROR"
    };
    var CONSOLE_EMPTY_TEXT =
      "Belum ada keluaran. Tulis console.log() di tab JavaScript lalu tekan Run.";
    var MAX_CONSOLE_ENTRIES = 200;
    var MAX_CONSOLE_TEXT = 8000;

    var workbench = root.querySelector(".playground-workbench");
    var previewPane = root.querySelector(".playground-preview-pane");
    var previewFrame = root.querySelector("[data-playground-preview]");
    var statusElement = root.querySelector("[data-preview-status]");
    var positionElement = root.querySelector("[data-editor-position]");
    var runButton = root.querySelector("[data-playground-run]");
    var resetButton = root.querySelector("[data-playground-reset]");
    var expandButton = root.querySelector("[data-playground-expand]");
    var expandLabel = root.querySelector("[data-playground-expand-label]");
    var consoleOutput = root.querySelector("[data-console-output]");
    var consoleEmpty = root.querySelector("[data-console-empty]");
    var consoleIndicator = root.querySelector("[data-console-indicator]");
    var consoleIndicatorLabel = root.querySelector("[data-console-indicator-label]");
    var consoleClearButton = root.querySelector("[data-console-clear]");

    var tabs = qsa("[data-editor-tab]", root);
    var panels = qsa("[data-editor-panel]", root);
    var editors = {};
    var gutters = {};
    var highlights = {};

    qsa("[data-editor]", root).forEach(function (editor) {
      var key = editor.getAttribute("data-editor");
      editors[key] = editor;
      var gutter = root.querySelector('[data-editor-gutter="' + key + '"]');
      if (gutter) {
        gutters[key] = gutter;
      }
      var highlight = root.querySelector('[data-editor-highlight="' + key + '"]');
      if (highlight) {
        highlights[key] = highlight;
      }
    });

    if (!editors.html || !editors.css || !editors.js || !previewFrame) {
      return;
    }

    var activeKey = "html";
    var isExpanded = false;
    var lastRunValues = null;
    var consoleState = {
      total: 0,
      warnings: 0,
      errors: 0,
      loaded: false
    };

    function escapeClosingTag(source, tagName) {
      return String(source).replace(new RegExp("</" + tagName, "gi"), "<\\/" + tagName);
    }

    function buildPreviewDocument(html, css, js) {
      var safeCss = escapeClosingTag(css, "style");
      var safeJs = escapeClosingTag(js, "script");

      return [
        "<!DOCTYPE html>",
        '<html lang="id">',
        "<head>",
        '<meta charset="utf-8">',
        '<meta name="viewport" content="width=device-width, initial-scale=1">',
        ERROR_GUARD,
        "<style>",
        safeCss,
        "</style>",
        "</head>",
        "<body>",
        html,
        "<script>",
        safeJs,
        "</scr" + "ipt>",
        "</body>",
        "</html>"
      ].join("\n");
    }

    function setStatus(message, state) {
      if (!statusElement) {
        return;
      }
      if (statusElement.textContent !== message) {
        statusElement.textContent = message;
      }
      statusElement.setAttribute("data-state", state || "ready");
    }

    /* ---------- Console panel ---------- */

    function setConsoleIndicator(state, label) {
      if (consoleIndicator) {
        consoleIndicator.setAttribute("data-state", state || "idle");
      }
      if (consoleIndicatorLabel && consoleIndicatorLabel.textContent !== label) {
        consoleIndicatorLabel.textContent = label;
      }
    }

    function clearConsole(emptyMessage, indicatorState, indicatorLabel) {
      consoleState.total = 0;
      consoleState.warnings = 0;
      consoleState.errors = 0;

      if (consoleOutput) {
        while (consoleOutput.firstChild) {
          consoleOutput.removeChild(consoleOutput.firstChild);
        }
        if (consoleEmpty) {
          consoleEmpty.textContent = emptyMessage || CONSOLE_EMPTY_TEXT;
          consoleOutput.appendChild(consoleEmpty);
        }
      }

      setConsoleIndicator(indicatorState, indicatorLabel);
    }

    function normalizeConsoleDate(time) {
      var date =
        typeof time === "number" && isFinite(time) ? new Date(time) : new Date();
      if (isNaN(date.getTime())) {
        date = new Date();
      }
      return date;
    }

    function formatConsoleTime(date) {
      return (
        padTwo(date.getHours()) +
        ":" +
        padTwo(date.getMinutes()) +
        ":" +
        padTwo(date.getSeconds())
      );
    }

    function appendConsoleEntry(level, text, time) {
      if (!consoleOutput) {
        return;
      }

      var date = normalizeConsoleDate(time);

      if (consoleEmpty && consoleEmpty.parentNode === consoleOutput) {
        consoleOutput.removeChild(consoleEmpty);
      }

      var entry = document.createElement("div");
      entry.className = "console-entry console-entry--" + level;
      entry.setAttribute("data-level", level);

      var meta = document.createElement("span");
      meta.className = "console-entry-meta";

      var type = document.createElement("span");
      type.className = "console-entry-type";
      type.textContent = CONSOLE_LEVEL_LABELS[level] || "LOG";

      var stamp = document.createElement("time");
      stamp.className = "console-entry-time";
      stamp.dateTime = date.toISOString();
      stamp.textContent = formatConsoleTime(date);

      meta.appendChild(type);
      meta.appendChild(stamp);

      var body = document.createElement("span");
      body.className = "console-entry-text";
      body.textContent = text === "" ? '""' : text;

      entry.appendChild(meta);
      entry.appendChild(body);
      consoleOutput.appendChild(entry);

      while (consoleOutput.children.length > MAX_CONSOLE_ENTRIES) {
        consoleOutput.removeChild(consoleOutput.firstElementChild);
      }

      consoleState.total += 1;
      if (level === "warn") {
        consoleState.warnings += 1;
      }
      if (level === "error") {
        consoleState.errors += 1;
      }

      var indicatorState = "active";
      var indicatorLabel = consoleState.total + " pesan";

      if (consoleState.errors > 0) {
        indicatorState = "error";
        indicatorLabel =
          consoleState.errors +
          " galat \u00B7 " +
          consoleState.total +
          " pesan";
      } else if (consoleState.warnings > 0) {
        indicatorState = "warn";
        indicatorLabel =
          consoleState.warnings +
          " peringatan \u00B7 " +
          consoleState.total +
          " pesan";
      }

      setConsoleIndicator(indicatorState, indicatorLabel);

      try {
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
      } catch (ignoreScroll) {}
    }

    if (consoleClearButton) {
      consoleClearButton.addEventListener("click", function () {
        consoleState.loaded = true;
        clearConsole(
          "Console dibersihkan. Tekan Run untuk menjalankan kode lagi.",
          "idle",
          "Console dibersihkan"
        );
      });
    }

    previewFrame.addEventListener("load", function () {
      if (!consoleState.loaded && consoleState.total === 0) {
        consoleState.loaded = true;
        if (consoleEmpty && consoleEmpty.parentNode === consoleOutput) {
          consoleEmpty.textContent = "Kode berjalan, tetapi belum ada keluaran console.";
        }
        setConsoleIndicator("idle", "Berjalan \u2014 belum ada keluaran");
      }
    });

    /* ---------- Gutter, highlight, dan kursor ---------- */

    function countLines(value) {
      return String(value).split(/\r\n|\r|\n/).length;
    }

    function updateHighlight(key) {
      if (!highlights[key] || !editors[key]) {
        return;
      }
      pgRenderHighlight(highlights[key], key, editors[key].value);
    }

    function syncHighlightScroll(key) {
      var editor = editors[key];
      var code = highlights[key];
      var highlight = code && code.parentElement;
      if (!editor || !highlight) {
        return;
      }
      highlight.scrollTop = editor.scrollTop;
      highlight.scrollLeft = editor.scrollLeft;
    }

    function syncGutterScroll(key) {
      if (gutters[key] && editors[key]) {
        gutters[key].scrollTop = editors[key].scrollTop;
      }
      syncHighlightScroll(key);
    }

    function updateGutter(key) {
      var editor = editors[key];
      var gutter = gutters[key];

      if (!editor) {
        return;
      }

      updateHighlight(key);

      if (!gutter) {
        return;
      }

      var total = countLines(editor.value);
      var numbers = [];

      for (var line = 1; line <= total; line += 1) {
        numbers.push(line);
      }

      gutter.textContent = numbers.join("\n");
      gutter.scrollTop = editor.scrollTop;
    }

    function updateCursorPosition(key) {
      var editor = editors[key];

      if (!editor || !positionElement) {
        return;
      }

      var beforeCursor = editor.value.slice(0, editor.selectionStart || 0);
      var lines = beforeCursor.split("\n");
      var line = lines.length;
      var column = lines[lines.length - 1].length + 1;

      positionElement.textContent = "Baris " + line + ", Kolom " + column;
    }

    function isDirty() {
      return (
        !!lastRunValues &&
        (editors.html.value !== lastRunValues.html ||
          editors.css.value !== lastRunValues.css ||
          editors.js.value !== lastRunValues.js)
      );
    }

    function markDirty() {
      if (isDirty()) {
        setStatus("Kode berubah \u2014 tekan Run untuk memperbarui pratinjau.", "dirty");
      }
    }

    function runPreview(message) {
      var values = {
        html: editors.html.value,
        css: editors.css.value,
        js: editors.js.value
      };

      lastRunValues = values;
      consoleState.loaded = false;
      clearConsole(
        "Menjalankan kode\u2026",
        "running",
        "Menjalankan kode\u2026"
      );
      previewFrame.srcdoc = buildPreviewDocument(values.html, values.css, values.js);
      setStatus(message || "Kode dijalankan di pratinjau.", "ready");
    }

    function setActiveTab(key, shouldFocus) {
      if (!editors[key]) {
        return;
      }

      activeKey = key;

      tabs.forEach(function (tab) {
        var isSelected = tab.getAttribute("data-editor-tab") === key;
        tab.setAttribute("aria-selected", isSelected ? "true" : "false");
        tab.setAttribute("tabindex", isSelected ? "0" : "-1");
        tab.classList.toggle("is-active", isSelected);
        if (isSelected && shouldFocus) {
          tab.focus();
        }
      });

      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-editor-panel") !== key;
      });

      updateGutter(key);
      syncGutterScroll(key);
      updateCursorPosition(key);
    }

    function resetPlayground() {
      editors.html.value = SAMPLE.html;
      editors.css.value = SAMPLE.css;
      editors.js.value = SAMPLE.js;

      ["html", "css", "js"].forEach(function (key) {
        var editor = editors[key];
        editor.scrollTop = 0;
        editor.scrollLeft = 0;

        if (typeof editor.setSelectionRange === "function") {
          try {
            editor.setSelectionRange(0, 0);
          } catch (ignore) {}
        }

        updateGutter(key);
        syncGutterScroll(key);
      });

      setActiveTab("html", false);
      setExpanded(false);
      runPreview("Contoh awal dipulihkan dan dijalankan.");
    }

    function setExpanded(nextState) {
      if (!expandButton || !workbench) {
        return;
      }

      isExpanded = !!nextState;
      workbench.classList.toggle("is-preview-expanded", isExpanded);
      document.documentElement.classList.toggle("playground-preview-open", isExpanded);
      expandButton.setAttribute("aria-pressed", isExpanded ? "true" : "false");
      expandButton.setAttribute(
        "aria-label",
        isExpanded ? "Perkecil panel pratinjau" : "Perbesar panel pratinjau"
      );

      if (expandLabel) {
        expandLabel.textContent = isExpanded ? "Perkecil" : "Perbesar";
      }
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        setActiveTab(tab.getAttribute("data-editor-tab"), false);
      });

      tab.addEventListener("keydown", function (event) {
        var nextIndex = null;

        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          setActiveTab(tabs[nextIndex].getAttribute("data-editor-tab"), true);
        }
      });
    });

    Object.keys(editors).forEach(function (key) {
      var editor = editors[key];

      updateGutter(key);
      syncGutterScroll(key);

      editor.addEventListener("input", function () {
        updateGutter(key);
        syncGutterScroll(key);
        if (key === activeKey) {
          updateCursorPosition(key);
        }
        markDirty();
      });

      editor.addEventListener(
        "scroll",
        function () {
          syncGutterScroll(key);
        },
        { passive: true }
      );

      ["click", "keyup", "select", "focus"].forEach(function (eventName) {
        editor.addEventListener(eventName, function () {
          if (key === activeKey) {
            updateCursorPosition(key);
          }
        });
      });

      editor.addEventListener("keydown", function (event) {
        if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
          event.preventDefault();
          runPreview();
        }
      });
    });

    if (runButton) {
      runButton.addEventListener("click", function () {
        runPreview();
      });
    }

    if (resetButton) {
      resetButton.addEventListener("click", resetPlayground);
    }

    /* Pesan dari iframe pratinjau: Escape (saat diperbesar) dan keluaran
       Console. Sumber wajib persis previewFrame.contentWindow; data divalidasi
       sebelum disentuh dan tidak pernah dieksekusi sebagai kode/HTML. */
    window.addEventListener("message", function (event) {
      if (!previewFrame || event.source !== previewFrame.contentWindow) {
        return;
      }

      var data = event.data;

      if (data === "tdl-playground-escape") {
        if (isExpanded && expandButton) {
          setExpanded(false);
          expandButton.focus();
        }
        return;
      }

      if (!data || typeof data !== "object" || Array.isArray(data)) {
        return;
      }
      if (data.type !== "tdl-playground-console") {
        return;
      }
      if (
        typeof data.level !== "string" ||
        !Object.prototype.hasOwnProperty.call(CONSOLE_LEVEL_LABELS, data.level)
      ) {
        return;
      }
      if (typeof data.text !== "string") {
        return;
      }
      if (data.time !== undefined && (typeof data.time !== "number" || !isFinite(data.time))) {
        return;
      }

      var text = data.text.slice(0, MAX_CONSOLE_TEXT);
      var time = typeof data.time === "number" ? data.time : Date.now();

      appendConsoleEntry(data.level, text, time);
    });

    if (expandButton) {
      expandButton.addEventListener("click", function () {
        setExpanded(!isExpanded);
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && isExpanded) {
          setExpanded(false);
          expandButton.focus();
        }
      });

      /* Saat pratinjau layar penuh, fokus dijaga di dalam panel pratinjau;
         jika fokus mencoba keluar (Tab/Shift+Tab), kembalikan ke tombol. */
      document.addEventListener("focusin", function (event) {
        if (!isExpanded || !previewPane) {
          return;
        }
        if (!previewPane.contains(event.target)) {
          expandButton.focus();
        }
      });
    }

    setActiveTab("html", false);
    runPreview("Contoh awal dijalankan.");
  }

  /* ------------------------------------------------------------------------
     Jalankan seluruh inisialisasi setelah DOM siap.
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
    initJoinForm();
    initPlayground();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
