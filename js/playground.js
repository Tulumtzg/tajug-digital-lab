/* ==========================================================================
   Tajug Digital Lab — js/playground.js
   Code Playground: tab editor, gutter, syntax highlighting ringan, pratinjau
   iframe sandbox, preset Web Basics, dan panel Console.
   Dimuat hanya di playground.html.
   ========================================================================== */

(function () {
  "use strict";

  function qsa(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function padTwo(number) {
    return number < 10 ? "0" + number : String(number);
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


  var renderHighlight = function (codeElement, language, source) {
    if (window.TDLHighlight && typeof window.TDLHighlight.render === "function") {
      window.TDLHighlight.render(codeElement, language, source);
    }
  };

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

    /* Preset dari Web Basics: hanya slug yang terdaftar di registry statis
       window.TDL_PLAYGROUND_EXAMPLES yang diterima. Query string tidak pernah
       dipakai sebagai sumber kode. Tanpa ?contoh yang valid, Playground
       berperilaku persis seperti semula. */
    var initialTab = "html";
    var preset = null;
    var requestedExample = "";

    try {
      requestedExample = new URLSearchParams(window.location.search).get("contoh") || "";
    } catch (ignorePresetQuery) {
      requestedExample = "";
    }

    if (/^[a-z0-9-]+$/.test(requestedExample)) {
      var registry = window.TDL_PLAYGROUND_EXAMPLES;
      if (registry && Object.prototype.hasOwnProperty.call(registry, requestedExample)) {
        var candidate = registry[requestedExample];
        if (
          candidate &&
          typeof candidate.html === "string" &&
          typeof candidate.css === "string" &&
          typeof candidate.js === "string" &&
          ["html", "css", "js"].indexOf(candidate.tab) > -1
        ) {
          preset = candidate;
          initialTab = candidate.tab;
          SAMPLE = {
            html: candidate.html,
            css: candidate.css,
            js: candidate.js
          };
        }
      }
    }

    /* Jembatan submit form untuk dokumen pratinjau. Karena iframe memakai
       sandbox="allow-scripts" tanpa allow-forms, browser memblokir pengiriman
       form sebelum event submit sempat muncul. Fungsi ini meniru alur yang
       aman: jalankan validasi bawaan bila perlu, lalu kirim event submit yang
       bisa dibatalkan tanpa pernah menavigasi iframe. Dipanggil hanya di
       dalam srcdoc, bukan di halaman induk. */
    function previewFormBridge() {
      function dispatchSubmit(form, submitter) {
        if (!form || typeof form.dispatchEvent !== "function") {
          return;
        }

        if (!form.noValidate && typeof form.checkValidity === "function") {
          var valid = true;
          try {
            valid = form.checkValidity();
          } catch (ignoreValidity) {}
          if (!valid) {
            try {
              if (typeof form.reportValidity === "function") {
                form.reportValidity();
              }
            } catch (ignoreReport) {}
            return;
          }
        }

        var event;
        try {
          event = new SubmitEvent("submit", {
            bubbles: true,
            cancelable: true,
            submitter: submitter || null
          });
        } catch (ignoreSubmitEvent) {
          event = document.createEvent("Event");
          event.initEvent("submit", true, true);
        }
        form.dispatchEvent(event);
      }

      function findSubmitControl(target) {
        if (!target || typeof target.closest !== "function") {
          return null;
        }
        var control = target.closest('button, input[type="submit"], input[type="image"]');
        if (!control) {
          return null;
        }
        if (control.tagName === "BUTTON" && control.type !== "submit") {
          return null;
        }
        if (
          control.tagName === "INPUT" &&
          control.type !== "submit" &&
          control.type !== "image"
        ) {
          return null;
        }
        return control.form ? control : null;
      }

      document.addEventListener(
        "click",
        function (event) {
          if (
            event.defaultPrevented ||
            (typeof event.button === "number" && event.button !== 0)
          ) {
            return;
          }
          var control = findSubmitControl(event.target);
          if (!control) {
            return;
          }
          event.preventDefault();
          dispatchSubmit(control.form, control);
        },
        false
      );

      document.addEventListener(
        "keydown",
        function (event) {
          if (event.defaultPrevented || event.key !== "Enter" || event.isComposing) {
            return;
          }
          var target = event.target;
          if (!target || !target.form) {
            return;
          }
          var tag = target.tagName;
          if (tag === "TEXTAREA" || tag === "BUTTON" || tag === "SELECT" || tag === "A") {
            return;
          }
          if (
            tag === "INPUT" &&
            /^(button|submit|reset|checkbox|radio|file|image|range|color)$/i.test(
              target.type || ""
            )
          ) {
            return;
          }

          var form = target.form;
          var submitter = form.querySelector(
            'button[type="submit"], button:not([type]), input[type="submit"], input[type="image"]'
          );
          if (!submitter) {
            var fields = form.querySelectorAll(
              'input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]), select, textarea'
            );
            if (fields.length > 1) {
              return;
            }
            submitter = null;
          }
          event.preventDefault();
          dispatchSubmit(form, submitter);
        },
        false
      );
    }

    /* Penjaga galat + console guard yang ditempel di <head> pratinjau. */
    var ERROR_GUARD = "<script>(" + previewErrorGuard.toString() + ")();</" + "script>";
    var FORM_BRIDGE = "<script>(" + previewFormBridge.toString() + ")();</" + "script>";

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
    var presetBanner = root.querySelector("[data-playground-preset]");
    var presetTitle = root.querySelector("[data-playground-preset-title]");
    var presetBack = root.querySelector("[data-playground-back]");

    if (preset && presetBanner) {
      presetBanner.hidden = false;
      if (presetTitle) {
        presetTitle.textContent = typeof preset.title === "string" ? preset.title : "Contoh Web Basics";
      }
      if (presetBack) {
        var safeBack =
          typeof preset.back === "string" && /^web-basics\.html#[a-z0-9-]+$/.test(preset.back)
            ? preset.back
            : "web-basics.html";
        presetBack.setAttribute("href", safeBack);
      }
    }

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
        FORM_BRIDGE,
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
      renderHighlight(highlights[key], key, editors[key].value);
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

      setActiveTab(initialTab, false);
      setExpanded(false);
      runPreview(
        preset
          ? "Contoh Web Basics dimuat ulang dan dijalankan."
          : "Contoh awal dipulihkan dan dijalankan."
      );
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

    // Tanpa preset, isi editor tetap berasal dari markup (perilaku lama).
    // Dengan preset, SAMPLE ditulis ke editor sebelum pratinjau pertama.
    if (preset) {
      editors.html.value = SAMPLE.html;
      editors.css.value = SAMPLE.css;
      editors.js.value = SAMPLE.js;
      ["html", "css", "js"].forEach(function (key) {
        updateGutter(key);
        syncGutterScroll(key);
      });
    }

    setActiveTab(initialTab, false);
    runPreview(
      preset
        ? "Contoh Web Basics dimuat dan dijalankan."
        : "Contoh awal dijalankan."
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPlayground);
  } else {
    initPlayground();
  }
})();