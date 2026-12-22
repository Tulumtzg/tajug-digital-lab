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
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
