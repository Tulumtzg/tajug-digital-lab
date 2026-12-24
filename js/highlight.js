/* ==========================================================================
   Tajug Digital Lab — js/highlight.js
   Syntax highlighter ringan untuk Code Playground dan blok kode Web Basics.
   Dipakai bersama oleh js/playground.js dan js/web-basics.js.
   ========================================================================== */

(function () {
  "use strict";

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

  window.TDLHighlight = {
    render: pgRenderHighlight
  };
})();
