/* ==========================================================================
   Tajug Digital Lab — js/join.js
   Formulir minat "Join Us": validasi inline, penghitung karakter, draf surel.
   Dimuat hanya di join.html. Tidak ada data yang dikirim ke server.
   ========================================================================== */

(function () {
  "use strict";

  var config = window.TDL_CONFIG || {};
  var contact = config.contact || {};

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

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initJoinForm);
  } else {
    initJoinForm();
  }
})();
