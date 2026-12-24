/* ==========================================================================
   Tajug Digital Lab — js/playground-examples.js
   --------------------------------------------------------------------------
   Contoh kode bawaan untuk integrasi Web Basics → Code Playground.
   Dimuat oleh playground.html dan web-basics.html SEBELUM js/highlight.js,
   js/main.js, dan modul halaman (playground.js / web-basics.js).

   Setiap kunci adalah id topik di web-basics.html. Playground hanya menerima
   parameter ?contoh=<kunci> yang cocok dengan daftar ini; kode pengguna dan
   URL bebas tidak pernah dimuat dari query string. Semua nilai di sini adalah
   data statis tepercaya yang ditulis tangan, bukan masukan pengunjung.

   Kunci: 33 contoh.
   ========================================================================== */

window.TDL_PLAYGROUND_EXAMPLES = {
  "html-struktur-dasar": {
    "title": "Struktur Dasar HTML",
    "language": "html",
    "level": "Pemula",
    "tab": "html",
    "html": "<h1>Halo, dunia!</h1>\n<p>Saya sedang belajar menyusun halaman web.</p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  padding: 2rem;\n  color: #10283d;\n}\n\nh1 {\n  margin-bottom: 0.5rem;\n}",
    "js": "",
    "back": "web-basics.html#html-struktur-dasar"
  },
  "html-elemen-html-head-body": {
    "title": "Elemen html, head, dan body",
    "language": "html",
    "level": "Pemula",
    "tab": "html",
    "html": "<h1>Halaman yang rapi dimulai dari struktur.</h1>\n<p>Isi yang dibaca pengunjung berada di dalam body.</p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 38rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #10283d;\n  line-height: 1.6;\n}\n\nh1 {\n  font-size: clamp(1.7rem, 5vw, 2.4rem);\n  line-height: 1.1;\n}",
    "js": "",
    "back": "web-basics.html#html-elemen-html-head-body"
  },
  "html-heading-paragraf": {
    "title": "Heading dan Paragraf",
    "language": "html",
    "level": "Pemula",
    "tab": "html",
    "html": "<h1>Belajar HTML</h1>\n<h2>Mengapa judul penting?</h2>\n<p>Judul membantu pembaca memindai halaman dan memahami topik utama.</p>\n<h3>Paragraf dan penekanan</h3>\n<p>Gunakan <strong>teks tebal</strong> untuk hal penting dan <em>teks miring</em> untuk istilah asing.</p>\n<p>Alamat:<br>Blok Tajug, Balongan, Indramayu.</p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 40rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.65;\n}\n\nh1, h2, h3 {\n  color: #10283d;\n  line-height: 1.15;\n}\n\nh1 { font-size: 2rem; }\nh2 { margin-top: 1.5rem; font-size: 1.4rem; }\nh3 { margin-top: 1.25rem; font-size: 1.1rem; }\n\nstrong { color: #10283d; }",
    "js": "",
    "back": "web-basics.html#html-heading-paragraf"
  },
  "html-link-gambar": {
    "title": "Link dan Gambar",
    "language": "html",
    "level": "Pemula",
    "tab": "html",
    "html": "<h1>Link dan Gambar</h1>\n<p>Kunjungi <a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">situs contoh</a> untuk melihat tautan eksternal.</p>\n<p><a href=\"#galeri\">Lompat ke bagian galeri</a></p>\n<h2 id=\"galeri\">Galeri</h2>\n<figure>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 120'%3E%3Crect width='200' height='120' fill='%2310283D'/%3E%3Ccircle cx='60' cy='60' r='32' fill='%23D7E8E9'/%3E%3Ctext x='105' y='66' fill='%23F4F5F2' font-family='sans-serif' font-size='18'%3ETajug%3C/text%3E%3C/svg%3E\" alt=\"Lingkaran teal dengan tulisan Tajug di atas latar navy\" width=\"200\" height=\"120\">\n  <figcaption>Gambar contoh memakai data URI agar tidak bergantung pada internet.</figcaption>\n</figure>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 40rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.65;\n}\n\nh1, h2 { color: #10283d; line-height: 1.15; }\na { color: #0b5f6b; text-underline-offset: 0.18em; }\n\nfigure {\n  margin: 0;\n  padding: 1rem;\n  border: 1px solid #10283d;\n  background: #ffffff;\n}\n\nimg { display: block; max-width: 100%; height: auto; }\nfigcaption {\n  margin-top: 0.65rem;\n  font-family: ui-monospace, monospace;\n  font-size: 0.75rem;\n  color: #4c5e6a;\n}",
    "js": "",
    "back": "web-basics.html#html-link-gambar"
  },
  "html-list-tabel": {
    "title": "List dan Tabel",
    "language": "html",
    "level": "Pemula",
    "tab": "html",
    "html": "<h2>Daftar Belanja</h2>\n<ul>\n  <li>Beras</li>\n  <li>Telur</li>\n</ul>\n\n<h2>Langkah Memasak</h2>\n<ol>\n  <li>Cuci beras.</li>\n  <li>Didihkan air.</li>\n  <li>Masak hingga matang.</li>\n</ol>\n\n<h2>Jadwal Belajar</h2>\n<table>\n  <caption>Jadwal belajar minggu ini</caption>\n  <thead>\n    <tr>\n      <th scope=\"col\">Hari</th>\n      <th scope=\"col\">Materi</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope=\"row\">Senin</th>\n      <td>HTML dasar</td>\n    </tr>\n    <tr>\n      <th scope=\"row\">Rabu</th>\n      <td>CSS dasar</td>\n    </tr>\n  </tbody>\n</table>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 42rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\nh2 { margin-top: 1.75rem; color: #10283d; line-height: 1.2; }\nh2:first-child { margin-top: 0; }\nul, ol { padding-left: 1.35rem; }\n\ntable {\n  width: 100%;\n  border-collapse: collapse;\n  margin-top: 0.75rem;\n  background: #ffffff;\n}\n\ncaption {\n  padding-bottom: 0.6rem;\n  text-align: left;\n  font-family: ui-monospace, monospace;\n  font-size: 0.78rem;\n  color: #4c5e6a;\n}\n\nth, td {\n  padding: 0.65rem 0.75rem;\n  border: 1px solid #10283d;\n  text-align: left;\n}\n\nthead th { background: #10283d; color: #f4f5f2; }\ntbody th { background: #d7e8e9; color: #10283d; }",
    "js": "",
    "back": "web-basics.html#html-list-tabel"
  },
  "html-form-input": {
    "title": "Form dan Input",
    "language": "html",
    "level": "Menengah",
    "tab": "html",
    "html": "<form action=\"#\" method=\"post\">\n  <fieldset>\n    <legend>Pendaftaran Kelas</legend>\n\n    <label for=\"nama\">Nama lengkap</label>\n    <input id=\"nama\" name=\"nama\" type=\"text\" placeholder=\"Mis. Ayu Lestari\" required>\n\n    <label for=\"email\">Email</label>\n    <input id=\"email\" name=\"email\" type=\"email\" required>\n\n    <label for=\"minat\">Minat</label>\n    <select id=\"minat\" name=\"minat\">\n      <option value=\"web\">Web</option>\n      <option value=\"desain\">Desain</option>\n    </select>\n\n    <label for=\"catatan\">Catatan</label>\n    <textarea id=\"catatan\" name=\"catatan\" rows=\"3\"></textarea>\n\n    <button type=\"submit\">Kirim pendaftaran</button>\n  </fieldset>\n</form>\n<p id=\"pesan\" class=\"pesan\" role=\"status\"></p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 34rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.55;\n}\n\nfieldset {\n  display: grid;\n  gap: 0.45rem;\n  padding: 1.25rem;\n  border: 1px solid #10283d;\n  background: #ffffff;\n}\n\nlegend {\n  padding: 0 0.4rem;\n  font-weight: 700;\n  color: #10283d;\n}\n\nlabel { margin-top: 0.5rem; font-weight: 600; color: #10283d; }\n\ninput, select, textarea {\n  width: 100%;\n  padding: 0.65rem 0.75rem;\n  border: 1px solid #7a8b97;\n  border-radius: 0;\n  font: inherit;\n  background: #f4f5f2;\n}\n\ninput:focus, select:focus, textarea:focus {\n  outline: 2px solid #10283d;\n  outline-offset: 1px;\n  border-color: #10283d;\n}\n\nbutton {\n  justify-self: start;\n  margin-top: 0.85rem;\n  padding: 0.7rem 1.1rem;\n  border: 1px solid #10283d;\n  background: #10283d;\n  color: #f4f5f2;\n  font: inherit;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.pesan { min-height: 1.5em; color: #0b5f6b; font-weight: 600; }",
    "js": "document.querySelector(\"form\").addEventListener(\"submit\", function (event) {\n  event.preventDefault();\n  const nama = document.getElementById(\"nama\").value.trim();\n  const pesan = document.getElementById(\"pesan\");\n  pesan.textContent = nama\n    ? \"Terima kasih, \" + nama + \"! Data belum dikirim ke server.\"\n    : \"Isi nama terlebih dahulu.\";\n});",
    "back": "web-basics.html#html-form-input"
  },
  "html-semantic": {
    "title": "Semantic HTML",
    "language": "html",
    "level": "Menengah",
    "tab": "html",
    "html": "<header>\n  <h1>Catatan Belajar Tajug</h1>\n  <nav aria-label=\"Navigasi utama\">\n    <a href=\"#artikel\">Artikel</a>\n    <a href=\"#kontak\">Kontak</a>\n  </nav>\n</header>\n\n<main>\n  <article id=\"artikel\">\n    <h2>Belajar HTML itu membangun kebiasaan.</h2>\n    <p>Semantic HTML memberi makna pada setiap bagian halaman.</p>\n    <section aria-labelledby=\"sub-judul\">\n      <h3 id=\"sub-judul\">Mengapa bukan div semua?</h3>\n      <p>Elemen semantik membantu mesin pencari dan pembaca layar.</p>\n    </section>\n  </article>\n\n  <aside>\n    <h2>Catatan samping</h2>\n    <p>Latihan ini dibuat untuk pemula.</p>\n  </aside>\n</main>\n\n<footer id=\"kontak\">\n  <p>Hubungi kami lewat halaman Join Us.</p>\n</footer>",
    "css": "* { box-sizing: border-box; }\n\nbody {\n  margin: 0;\n  font-family: system-ui, sans-serif;\n  color: #263746;\n  line-height: 1.6;\n  background: #f4f5f2;\n}\n\nheader, footer { padding: 1.1rem 1.5rem; }\nheader { background: #10283d; color: #f4f5f2; }\nheader h1 { margin: 0 0 0.4rem; font-size: 1.5rem; line-height: 1.15; }\nnav { display: flex; gap: 1rem; flex-wrap: wrap; }\nnav a { color: #d7e8e9; font-family: ui-monospace, monospace; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.08em; }\n\nmain {\n  display: grid;\n  grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);\n  gap: 1.25rem;\n  padding: 1.5rem;\n}\n\narticle, aside {\n  padding: 1.25rem;\n  border: 1px solid #10283d;\n  background: #ffffff;\n}\n\nh2 { margin: 0 0 0.6rem; color: #10283d; font-size: 1.25rem; line-height: 1.2; }\nh3 { margin: 1.1rem 0 0.4rem; color: #10283d; font-size: 1rem; }\naside { background: #d7e8e9; }\nfooter { background: #d7e8e9; border-top: 2px solid #10283d; font-size: 0.9rem; }\n\n@media (max-width: 36rem) {\n  main { grid-template-columns: 1fr; }\n}",
    "js": "",
    "back": "web-basics.html#html-semantic"
  },
  "html-attributes": {
    "title": "Attributes",
    "language": "html",
    "level": "Pemula",
    "tab": "html",
    "html": "<article class=\"kartu\" id=\"kartu-utama\" data-level=\"pemula\" lang=\"id\">\n  <h2 class=\"kartu-judul\" title=\"Judul utama kartu\">Belajar Attributes</h2>\n  <p class=\"kartu-teks\" data-info=\"Atribut data-* menyimpan nilai tambahan.\">\n    Arahkan kursor ke judul untuk melihat atribut <code>title</code>.\n  </p>\n  <button type=\"button\" class=\"tombol\" data-aksi=\"tampilkan\" aria-controls=\"pesan\" aria-expanded=\"false\">\n    Tampilkan pesan\n  </button>\n  <p id=\"pesan\" class=\"pesan\" hidden>Atribut <code>hidden</code> disembunyikan sampai diubah.</p>\n  <input type=\"text\" value=\"Tidak bisa diubah\" disabled aria-label=\"Contoh input nonaktif\">\n</article>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  max-width: 34rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\n.kartu {\n  padding: 1.4rem;\n  border: 1px solid #10283d;\n  background: #ffffff;\n}\n\n.kartu-judul { margin: 0 0 0.5rem; color: #10283d; font-size: 1.45rem; line-height: 1.15; }\n.kartu-teks { margin: 0 0 1rem; }\ncode { font-family: ui-monospace, monospace; font-size: 0.88em; background: #d7e8e9; padding: 0.08em 0.28em; }\n\n.tombol {\n  padding: 0.65rem 1rem;\n  border: 1px solid #10283d;\n  background: #10283d;\n  color: #f4f5f2;\n  font: inherit;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.pesan {\n  margin: 1rem 0;\n  padding: 0.75rem 0.9rem;\n  border-left: 3px solid #10283d;\n  background: #d7e8e9;\n  color: #10283d;\n}\n\ninput {\n  display: block;\n  width: 100%;\n  margin-top: 0.75rem;\n  padding: 0.55rem 0.7rem;\n  border: 1px solid #7a8b97;\n  background: #f4f5f2;\n  font: inherit;\n}\n\ninput:disabled { opacity: 0.55; cursor: not-allowed; }",
    "js": "const tombol = document.querySelector(\".tombol\");\nconst pesan = document.getElementById(\"pesan\");\n\ntombol.addEventListener(\"click\", function () {\n  const sedangTampil = !pesan.hidden;\n  pesan.hidden = sedangTampil;\n  tombol.setAttribute(\"aria-expanded\", String(!pesan.hidden));\n  tombol.textContent = pesan.hidden ? \"Tampilkan pesan\" : \"Sembunyikan pesan\";\n});",
    "back": "web-basics.html#html-attributes"
  },
  "css-syntax": {
    "title": "Syntax CSS",
    "language": "css",
    "level": "Pemula",
    "tab": "css",
    "html": "<h1>Syntax CSS</h1>\n<p>CSS mengatur tampilan elemen HTML.</p>\n<p class=\"kutipan\">Class memilih elemen tertentu saja.</p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 38rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n}\n\nh1 {\n  color: #10283d;\n  font-size: 2rem;\n}\n\np {\n  color: #263746;\n  line-height: 1.6;\n}\n\n.kutipan {\n  padding: 0.75rem 1rem;\n  border-left: 3px solid #10283d;\n  background: #d7e8e9;\n}",
    "js": "",
    "back": "web-basics.html#css-syntax"
  },
  "css-selector": {
    "title": "Selector CSS",
    "language": "css",
    "level": "Pemula",
    "tab": "css",
    "html": "<h1>Selector CSS</h1>\n<p class=\"label\">Panduan singkat</p>\n<p><a href=\"https://example.com\">Tautan eksternal</a></p>\n<ul>\n  <li>Item pertama</li>\n  <li>Item kedua</li>\n</ul>\n<p id=\"catatan\">Paragraf dengan id.</p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 36rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\nh1 {\n  color: #10283d;\n}\n\n.label {\n  font-family: ui-monospace, monospace;\n  font-size: 0.75rem;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #0b5f6b;\n}\n\na[href^=\"https\"] {\n  color: #0b5f6b;\n  font-weight: 700;\n}\n\nli:first-child {\n  color: #10283d;\n  font-weight: 700;\n}\n\n#catatan {\n  border-left: 3px solid #10283d;\n  padding-left: 0.9rem;\n}",
    "js": "",
    "back": "web-basics.html#css-selector"
  },
  "css-property-value": {
    "title": "Property dan Value",
    "language": "css",
    "level": "Pemula",
    "tab": "css",
    "html": "<article class=\"kartu\">\n  <h2>Catatan Belajar</h2>\n  <p>Properti menentukan apa yang diatur, nilai menentukan seberapa atau bagaimana.</p>\n</article>",
    "css": ":root {\n  --navy: #10283d;\n  --teal: #d7e8e9;\n  --kertas: #f4f5f2;\n  --jarak: 1rem;\n}\n\nbody {\n  font-family: system-ui, sans-serif;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  max-width: 34rem;\n  background: #ffffff;\n}\n\n.kartu {\n  --navy: #0b5f6b;\n  max-width: 28rem;\n  padding: var(--jarak) calc(var(--jarak) * 1.5);\n  border: 1px solid var(--navy);\n  border-radius: 0.4rem;\n  background: var(--kertas);\n  color: var(--navy);\n}\n\n.kartu h2 {\n  margin: 0 0 0.5rem;\n  font-size: 1.35rem;\n  line-height: 1.2;\n}\n\n.kartu p {\n  margin: 0;\n  font-size: 0.95rem;\n  line-height: 1.6;\n}",
    "js": "",
    "back": "web-basics.html#css-property-value"
  },
  "css-color-background": {
    "title": "Color dan Background",
    "language": "css",
    "level": "Pemula",
    "tab": "css",
    "html": "<main class=\"kartu\">\n  <header class=\"kepala\">\n    <h1>Warna dan Latar</h1>\n  </header>\n  <section class=\"isi\">\n    <p>Warna yang baik membuat hierarki terlihat tanpa perlu garis berlebih.</p>\n    <blockquote class=\"kutipan\">Kontras yang cukup adalah bagian dari aksesibilitas.</blockquote>\n  </section>\n</main>",
    "css": "body {\n  margin: 0;\n  font-family: system-ui, sans-serif;\n  background-color: #f4f5f2;\n  color: #263746;\n}\n\n.kartu {\n  max-width: 36rem;\n  margin: 2rem auto;\n  box-shadow: 0 1px 0 #10283d;\n}\n\n.kepala {\n  padding: 1.5rem;\n  color: #f4f5f2;\n  background: linear-gradient(135deg, #10283d 0%, #0b5f6b 100%);\n}\n\n.kepala h1 {\n  margin: 0;\n  font-size: 1.7rem;\n}\n\n.isi {\n  padding: 1.5rem;\n  background: #ffffff;\n}\n\n.kutipan {\n  margin: 1rem 0 0;\n  padding: 0.9rem 1rem;\n  color: #10283d;\n  background-color: rgb(215 232 233 / 70%);\n  border-left: 3px solid #0b5f6b;\n}",
    "js": "",
    "back": "web-basics.html#css-color-background"
  },
  "css-margin-padding": {
    "title": "Margin dan Padding",
    "language": "css",
    "level": "Pemula",
    "tab": "css",
    "html": "<article class=\"kartu\">\n  <h1>Margin dan Padding</h1>\n  <p>Padding mengatur ruang di dalam kotak; margin mengatur ruang di luar kotak.</p>\n  <p><a class=\"tombol\" href=\"#kartu\">Tombol contoh</a></p>\n</article>",
    "css": "body {\n  margin: 0;\n  font-family: system-ui, sans-serif;\n  background: #ffffff;\n  color: #263746;\n}\n\n.kartu {\n  max-width: 32rem;\n  margin: 2rem auto;\n  padding: 1.25rem 1.5rem;\n  background: #f4f5f2;\n  border: 1px solid #10283d;\n}\n\n.kartu h1 {\n  margin: 0 0 0.5rem;\n  font-size: 1.5rem;\n  color: #10283d;\n}\n\n.kartu p {\n  margin: 0 0 1rem;\n  line-height: 1.6;\n}\n\n.tombol {\n  display: inline-block;\n  padding: 0.65rem 1.1rem;\n  background: #10283d;\n  color: #f4f5f2;\n  text-decoration: none;\n}\n\n.kartu p:last-child {\n  margin-bottom: 0;\n}",
    "js": "",
    "back": "web-basics.html#css-margin-padding"
  },
  "css-border-box-model": {
    "title": "Border dan Box Model",
    "language": "css",
    "level": "Pemula",
    "tab": "css",
    "html": "<section class=\"kartu content-box\">\n  <h2>content-box</h2>\n  <p>Lebar 18rem belum termasuk padding dan border.</p>\n</section>\n<section class=\"kartu border-box\">\n  <h2>border-box</h2>\n  <p>Lebar 18rem sudah mencakup padding dan border.</p>\n</section>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  margin: 2rem 1.25rem;\n  color: #263746;\n  background: #ffffff;\n}\n\n.kartu {\n  width: 18rem;\n  padding: 1.5rem;\n  border: 4px solid #10283d;\n  margin-bottom: 1rem;\n  background: #f4f5f2;\n}\n\n.content-box {\n  box-sizing: content-box;\n  border-color: #b4532a;\n}\n\n.border-box {\n  box-sizing: border-box;\n}\n\n.kartu h2 {\n  margin: 0 0 0.4rem;\n  font-size: 1.15rem;\n  color: #10283d;\n}\n\n.kartu p {\n  margin: 0;\n  font-size: 0.9rem;\n  line-height: 1.5;\n}",
    "js": "",
    "back": "web-basics.html#css-border-box-model"
  },
  "css-width-height": {
    "title": "Width dan Height",
    "language": "css",
    "level": "Pemula",
    "tab": "css",
    "html": "<article class=\"kartu\">\n  <div class=\"sampul\" role=\"img\" aria-label=\"Sampul artikel bergradasi navy ke teal\"></div>\n  <div class=\"isi\">\n    <h2>Ukuran yang Menyesuaikan Layar</h2>\n    <p>Lebar fleksibel dengan batas maksimum membuat kartu tetap nyaman di ponsel maupun desktop.</p>\n  </div>\n</article>",
    "css": "body {\n  margin: 0;\n  padding: 2rem 1.25rem;\n  font-family: system-ui, sans-serif;\n  background: #f4f5f2;\n  color: #263746;\n}\n\n.kartu {\n  width: 100%;\n  max-width: 34rem;\n  margin-inline: auto;\n  border: 1px solid #10283d;\n  background: #ffffff;\n}\n\n.sampul {\n  display: block;\n  width: 100%;\n  aspect-ratio: 16 / 9;\n  background: linear-gradient(135deg, #10283d, #0b5f6b);\n}\n\n.isi {\n  padding: clamp(1rem, 3vw, 1.75rem);\n}\n\n.isi h2 {\n  margin: 0 0 0.5rem;\n  font-size: clamp(1.25rem, 3.5vw, 1.75rem);\n  line-height: 1.15;\n  color: #10283d;\n}\n\n.isi p {\n  margin: 0;\n  max-width: 62ch;\n  line-height: 1.6;\n}",
    "js": "",
    "back": "web-basics.html#css-width-height"
  },
  "css-display": {
    "title": "Display",
    "language": "css",
    "level": "Pemula",
    "tab": "css",
    "html": "<nav aria-label=\"Contoh menu\">\n  <ul class=\"menu\">\n    <li><a href=\"#html\">HTML</a></li>\n    <li><a href=\"#css\">CSS</a></li>\n    <li><a href=\"#js\">JavaScript</a></li>\n  </ul>\n</nav>\n<p class=\"catatan-lama\">Catatan ini disembunyikan dengan display: none.</p>\n<p class=\"terlihat-pada-layar-besar\">Paragraf ini hanya tampil pada layar minimal 48rem.</p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 38rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\n.menu {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  padding: 0;\n  list-style: none;\n}\n\n.menu a {\n  display: inline-block;\n  padding: 0.55rem 0.9rem;\n  border: 1px solid #10283d;\n  color: #10283d;\n  text-decoration: none;\n  font-weight: 600;\n}\n\n.menu a:hover,\n.menu a:focus-visible {\n  background: #10283d;\n  color: #f4f5f2;\n}\n\n.catatan-lama {\n  display: none;\n}\n\n.terlihat-pada-layar-besar {\n  display: none;\n}\n\n@media (min-width: 48rem) {\n  .terlihat-pada-layar-besar {\n    display: block;\n  }\n}",
    "js": "",
    "back": "web-basics.html#css-display"
  },
  "css-flexbox-grid": {
    "title": "Flexbox dan Grid",
    "language": "css",
    "level": "Menengah",
    "tab": "css",
    "html": "<header class=\"bilah\">\n  <span class=\"merek\">TAJUG.DL</span>\n  <nav aria-label=\"Contoh navigasi\">\n    <a href=\"#materi\">Materi</a>\n    <a href=\"#galeri\">Galeri</a>\n  </nav>\n</header>\n<main>\n  <section class=\"galeri\" id=\"galeri\" aria-label=\"Galeri kartu\">\n    <article class=\"kartu\"><h2>HTML</h2><p>Menyusun struktur dan makna halaman.</p></article>\n    <article class=\"kartu\"><h2>CSS</h2><p>Mengatur tampilan, jarak, warna, dan tata letak.</p></article>\n    <article class=\"kartu\"><h2>JavaScript</h2><p>Memberi perilaku dan logika pada halaman.</p></article>\n  </section>\n</main>",
    "css": "* { box-sizing: border-box; }\n\nbody {\n  margin: 0;\n  font-family: system-ui, sans-serif;\n  background: #f4f5f2;\n  color: #263746;\n}\n\n.bilah {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 1rem 1.25rem;\n  background: #10283d;\n  color: #f4f5f2;\n}\n\n.bilah .merek {\n  font-weight: 700;\n  letter-spacing: 0.04em;\n}\n\n.bilah nav {\n  display: flex;\n  gap: 1rem;\n}\n\n.bilah a {\n  color: #d7e8e9;\n}\n\n.galeri {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));\n  gap: 1rem;\n  padding: 1.25rem;\n}\n\n.kartu {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  padding: 1rem;\n  border: 1px solid #10283d;\n  background: #ffffff;\n}\n\n.kartu h2 {\n  margin: 0;\n  font-size: 1.1rem;\n  color: #10283d;\n}\n\n.kartu p {\n  margin: 0;\n  line-height: 1.55;\n}",
    "js": "",
    "back": "web-basics.html#css-flexbox-grid"
  },
  "css-position": {
    "title": "Position",
    "language": "css",
    "level": "Menengah",
    "tab": "css",
    "html": "<header class=\"bilah\">\n  <strong>Panduan Position</strong>\n  <span>Gulir halaman ini</span>\n</header>\n<main>\n  <article class=\"kartu\">\n    <span class=\"lencana\">Baru</span>\n    <h1>Kartu dengan lencana</h1>\n    <p>Lencana di sudut memakai absolute di dalam kartu relative.</p>\n    <p>Gulir ke bawah untuk melihat bilah sticky menempel di atas. Paragraf berikut hanya agar halaman cukup panjang.</p>\n    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.</p>\n    <p>Cras mattis consectetur purus sit amet fermentum. Donec ullamcorper nulla non metus auctor fringilla.</p>\n    <p>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Maecenas sed diam eget risus varius blandit sit amet non magna.</p>\n    <p>Etiam porta sem malesuada magna mollis euismod. Nullam quis risus eget urna mollis ornare vel eu leo.</p>\n    <p>Aenean lacinia bibendum nulla sed consectetur. Curabitur blandit tempus porttitor.</p>\n  </article>\n</main>\n<a class=\"atas\" href=\"#top\">Ke atas</a>",
    "css": "* { box-sizing: border-box; }\n\nbody {\n  margin: 0;\n  font-family: system-ui, sans-serif;\n  background: #f4f5f2;\n  color: #263746;\n  line-height: 1.6;\n}\n\n.bilah {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  display: flex;\n  justify-content: space-between;\n  padding: 0.85rem 1.25rem;\n  background: #10283d;\n  color: #f4f5f2;\n}\n\n.kartu {\n  position: relative;\n  margin: 2.5rem 1.25rem;\n  padding: 1.25rem;\n  border: 1px solid #10283d;\n  background: #ffffff;\n}\n\n.lencana {\n  position: absolute;\n  top: -0.65rem;\n  right: 1rem;\n  padding: 0.15rem 0.55rem;\n  background: #0b5f6b;\n  color: #f4f5f2;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n\n.atas {\n  position: fixed;\n  right: 1rem;\n  bottom: 1rem;\n  padding: 0.55rem 0.9rem;\n  background: #10283d;\n  color: #f4f5f2;\n  text-decoration: none;\n  font-size: 0.85rem;\n}",
    "js": "",
    "back": "web-basics.html#css-position"
  },
  "css-responsive": {
    "title": "Responsive Design",
    "language": "css",
    "level": "Menengah",
    "tab": "css",
    "html": "<div class=\"tata\">\n  <article class=\"artikel\">\n    <h1>Responsive Design</h1>\n    <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 300'%3E%3Crect width='640' height='300' fill='%2310283D'/%3E%3Ccircle cx='120' cy='150' r='64' fill='%23D7E8E9'/%3E%3Ctext x='220' y='164' fill='%23F4F5F2' font-family='sans-serif' font-size='38'%3ESatu Halaman%3C/text%3E%3C/svg%3E\" alt=\"Ilustrasi navy dengan lingkaran teal dan tulisan Satu Halaman\" width=\"640\" height=\"300\">\n    <p>Ubah ukuran jendela Playground: tata letak menyesuaikan dari satu kolom menjadi dua kolom.</p>\n  </article>\n  <aside class=\"samping\">\n    <strong>Catatan samping</strong>\n    <p>Bilah ini baru tampil pada layar 640px ke atas.</p>\n  </aside>\n</div>",
    "css": "* { box-sizing: border-box; }\n\nbody {\n  margin: 0;\n  font-family: system-ui, sans-serif;\n  color: #263746;\n  line-height: 1.6;\n  background: #f4f5f2;\n}\n\n.tata {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 1.25rem;\n  max-width: 64rem;\n  margin-inline: auto;\n  padding: 1.25rem;\n}\n\n.artikel {\n  padding: 1.25rem;\n  background: #ffffff;\n  border: 1px solid #10283d;\n}\n\n.artikel h1 {\n  margin: 0 0 0.5rem;\n  font-size: clamp(1.5rem, 4vw, 2.25rem);\n  line-height: 1.15;\n  color: #10283d;\n}\n\n.artikel img {\n  display: block;\n  width: 100%;\n  height: auto;\n}\n\n.samping {\n  display: none;\n  padding: 1rem;\n  background: #d7e8e9;\n}\n\n@media (min-width: 40rem) {\n  .tata {\n    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);\n  }\n\n  .samping {\n    display: block;\n  }\n}\n\n@media (min-width: 56.25rem) {\n  .tata {\n    grid-template-columns: minmax(0, 2.2fr) minmax(0, 1fr);\n    gap: 2rem;\n    padding: 2rem;\n  }\n}",
    "js": "",
    "back": "web-basics.html#css-responsive"
  },
  "css-pseudo": {
    "title": "Pseudo-class dan Pseudo-element",
    "language": "css",
    "level": "Menengah",
    "tab": "css",
    "html": "<h1>Langkah Belajar CSS</h1>\n<ol class=\"daftar\">\n  <li>Pelajari syntax dan selector.</li>\n  <li>Pahami box model dan jarak.</li>\n  <li>Atur tata letak dengan flexbox dan grid.</li>\n  <li>Tambahkan keadaan interaksi.</li>\n</ol>\n<p><a class=\"tautan\" href=\"#langkah\">Tautan biasa</a> · <a class=\"tautan\" href=\"#aktif\" aria-current=\"page\">Halaman aktif</a></p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 36rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\nh1 {\n  color: #10283d;\n  font-size: 1.5rem;\n}\n\n.daftar {\n  list-style: none;\n  padding: 0;\n  margin: 0 0 1.5rem;\n  counter-reset: langkah;\n  border-top: 1px solid #d7e8e9;\n}\n\n.daftar li {\n  position: relative;\n  padding: 0.6rem 0.75rem 0.6rem 2.5rem;\n  border-bottom: 1px solid #d7e8e9;\n}\n\n.daftar li::before {\n  counter-increment: langkah;\n  content: counter(langkah);\n  position: absolute;\n  left: 0.6rem;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 1.4rem;\n  height: 1.4rem;\n  display: grid;\n  place-items: center;\n  background: #10283d;\n  color: #f4f5f2;\n  font-size: 0.72rem;\n  font-weight: 700;\n}\n\n.daftar li:nth-child(even) {\n  background: #f4f5f2;\n}\n\n.tautan {\n  color: #10283d;\n  text-decoration-thickness: 1px;\n  text-underline-offset: 0.2em;\n}\n\n.tautan:hover {\n  color: #0b5f6b;\n}\n\n.tautan:focus-visible {\n  outline: 2px solid #0b5f6b;\n  outline-offset: 2px;\n}\n\n.tautan[aria-current=\"page\"]::after {\n  content: \" (kamu di sini)\";\n  font-size: 0.8em;\n  color: #0b5f6b;\n}",
    "js": "",
    "back": "web-basics.html#css-pseudo"
  },
  "css-transition-animation": {
    "title": "Transition dan Animation",
    "language": "css",
    "level": "Lanjutan",
    "tab": "css",
    "html": "<article class=\"kartu\">\n  <h1>Gerakan yang Halus</h1>\n  <p><span class=\"status\" aria-hidden=\"true\"></span>Status: sedang belajar animasi CSS</p>\n  <p><a class=\"tombol\" href=\"#coba\">Arahkan kursor ke sini</a></p>\n</article>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  max-width: 36rem;\n  background: #f4f5f2;\n  color: #263746;\n  line-height: 1.6;\n}\n\n@keyframes muncul {\n  from { opacity: 0; transform: translateY(12px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n@keyframes denyut {\n  0%, 100% { box-shadow: 0 0 0 0 rgba(11, 95, 107, 0.55); }\n  50% { box-shadow: 0 0 0 8px rgba(11, 95, 107, 0); }\n}\n\n.kartu {\n  animation: muncul 450ms ease-out both;\n  padding: 1.25rem;\n  border: 1px solid #10283d;\n  background: #ffffff;\n}\n\n.kartu h1 {\n  margin-top: 0;\n  font-size: 1.5rem;\n  color: #10283d;\n}\n\n.status {\n  display: inline-block;\n  width: 0.65rem;\n  height: 0.65rem;\n  margin-right: 0.4rem;\n  border-radius: 50%;\n  background: #0b5f6b;\n  animation: denyut 1.8s ease-out infinite;\n}\n\n.tombol {\n  display: inline-block;\n  padding: 0.65rem 1.1rem;\n  border: 1px solid #10283d;\n  background: #10283d;\n  color: #f4f5f2;\n  font-weight: 600;\n  text-decoration: none;\n  transition: background-color 200ms ease, transform 200ms ease;\n}\n\n.tombol:hover {\n  background-color: #0b5f6b;\n  transform: translateY(-2px);\n}\n\n.tombol:active {\n  transform: translateY(0);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .kartu, .status { animation: none; }\n  .tombol { transition: none; }\n}",
    "js": "",
    "back": "web-basics.html#css-transition-animation"
  },
  "js-variabel": {
    "title": "Variabel",
    "language": "js",
    "level": "Pemula",
    "tab": "js",
    "html": "<h1>Nilai Peserta</h1>\n<p id=\"hasil\">Hasil akan muncul di sini.</p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 34rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\nh1 { color: #10283d; font-size: 1.6rem; }\n#hasil { font-weight: 700; color: #0b5f6b; }",
    "js": "const namaPeserta = \"Ayu\";\nlet nilaiTugas = 80;\nlet nilaiUjian = 90;\n\nconst total = nilaiTugas + nilaiUjian;\nconst rataRata = total / 2;\n\nnilaiTugas = 85;\n\ndocument.getElementById(\"hasil\").textContent =\n  namaPeserta + \" mendapat rata-rata \" + rataRata;\n\nconsole.log(\"Total:\", total, \"Rata-rata:\", rataRata);",
    "back": "web-basics.html#js-variabel"
  },
  "js-tipe-data": {
    "title": "Tipe Data",
    "language": "js",
    "level": "Pemula",
    "tab": "js",
    "html": "<h1>Profil Tipe Data</h1>\n<p id=\"profil\"></p>\n<p id=\"tipe\" class=\"kecil\"></p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 38rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\nh1 { color: #10283d; font-size: 1.6rem; }\n.kecil { font-family: ui-monospace, monospace; font-size: 0.8rem; color: #0b5f6b; }",
    "js": "const nama = \"Ayu Lestari\";\nconst umur = 17;\nconst sukaCoding = true;\nconst hobi = [\"membaca\", \"mendesain\", \"ngoding\"];\nconst alamat = { kota: \"Indramayu\", blok: \"Tajug\" };\nlet catatan;\n\nconst status = sukaCoding ? \"suka coding\" : \"baru mencoba\";\nconst kalimat =\n  nama + \" (\" + umur + \" tahun) \" + status +\n  \". Kota: \" + alamat.kota + \". Hobi: \" + hobi.join(\", \");\n\ndocument.getElementById(\"profil\").textContent = kalimat;\n\ndocument.getElementById(\"tipe\").textContent =\n  \"Tipe umur: \" + typeof umur +\n  \", tipe hobi: \" + typeof hobi +\n  \", array? \" + Array.isArray(hobi) +\n  \", catatan: \" + catatan;\n\nconsole.log(\"Profil:\", alamat);\nconsole.log(\"Tipe null:\", typeof null);",
    "back": "web-basics.html#js-tipe-data"
  },
  "js-operator": {
    "title": "Operator",
    "language": "js",
    "level": "Pemula",
    "tab": "js",
    "html": "<h1>Kasir Sederhana</h1>\n<p id=\"total\"></p>\n<p id=\"ongkir\" class=\"sorot\"></p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 36rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\nh1 { color: #10283d; font-size: 1.5rem; }\n.sorot { font-weight: 700; color: #0b5f6b; }",
    "js": "const hargaBarang = 25000;\nconst jumlah = 4;\nconst subtotal = hargaBarang * jumlah;\n\nconst pelangganSetia = true;\nconst diskon = pelangganSetia ? 0.1 : 0;\nconst potongan = subtotal * diskon;\nconst totalBayar = subtotal - potongan;\n\nconst gratisOngkir = totalBayar > 80000 && pelangganSetia;\n\ndocument.getElementById(\"total\").textContent =\n  \"Subtotal: Rp\" + subtotal +\n  \" | Potongan: Rp\" + potongan +\n  \" | Total: Rp\" + totalBayar;\n\ndocument.getElementById(\"ongkir\").textContent = gratisOngkir\n  ? \"Selamat, kamu mendapat gratis ongkir!\"\n  : \"Ongkir masih dihitung.\";\n\nconsole.log(\"Bandingkan longgar:\", \"5\" == 5);\nconsole.log(\"Bandingkan ketat:\", \"5\" === 5);",
    "back": "web-basics.html#js-operator"
  },
  "js-conditional": {
    "title": "Conditional",
    "language": "js",
    "level": "Pemula",
    "tab": "js",
    "html": "<h1>Predikat Nilai</h1>\n<p id=\"hasil\">Menghitung...</p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 36rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\nh1 { color: #10283d; font-size: 1.5rem; }\n#hasil { padding: 1rem; border-left: 3px solid #0b5f6b; background: #d7e8e9; color: #10283d; }",
    "js": "const nama = \"Ayu\";\nconst nilai = 82;\nconst hadir = true;\n\nlet predikat;\nlet pesan;\n\nif (nilai >= 90) {\n  predikat = \"A\";\n} else if (nilai >= 80) {\n  predikat = \"B\";\n} else if (nilai >= 70) {\n  predikat = \"C\";\n} else {\n  predikat = \"D\";\n}\n\nif (nilai >= 80 && hadir) {\n  pesan = \"Selamat, \" + nama + \"! Kamu mendapat pengayaan.\";\n} else if (nilai >= 70) {\n  pesan = nama + \" lulus dengan catatan.\";\n} else {\n  pesan = nama + \" perlu mengikuti remedial.\";\n}\n\ndocument.getElementById(\"hasil\").textContent =\n  nama + \" mendapat predikat \" + predikat + \". \" + pesan;",
    "back": "web-basics.html#js-conditional"
  },
  "js-loop": {
    "title": "Loop",
    "language": "js",
    "level": "Pemula",
    "tab": "js",
    "html": "<h1>Rekap Nilai</h1>\n<ul id=\"daftar\"></ul>\n<p id=\"rekap\" class=\"rekap\"></p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 36rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\nh1 { color: #10283d; font-size: 1.5rem; }\nul { padding-left: 1.2rem; }\nli { margin-bottom: 0.3rem; }\n.rekap { padding: 0.8rem 1rem; background: #d7e8e9; color: #10283d; font-weight: 600; }",
    "js": "const nilai = [80, 85, 70, 95, 88];\nconst namaSiswa = [\"Ayu\", \"Budi\", \"Citra\", \"Dewi\", \"Eka\"];\n\nlet total = 0;\nlet jumlahLulus = 0;\nlet daftar = \"\";\n\nfor (let i = 0; i < nilai.length; i++) {\n  total += nilai[i];\n\n  const status = nilai[i] >= 80 ? \"Baik\" : \"Perlu latihan\";\n  if (nilai[i] >= 80) {\n    jumlahLulus++;\n  }\n\n  daftar += \"<li>\" + namaSiswa[i] + \": \" + nilai[i] +\n    \" (\" + status + \")</li>\";\n}\n\nconst rataRata = total / nilai.length;\n\ndocument.getElementById(\"daftar\").innerHTML = daftar;\ndocument.getElementById(\"rekap\").textContent =\n  \"Total \" + total + \", rata-rata \" + rataRata.toFixed(1) +\n  \", lulus target: \" + jumlahLulus + \" dari \" + nilai.length;",
    "back": "web-basics.html#js-loop"
  },
  "js-function": {
    "title": "Function",
    "language": "js",
    "level": "Pemula",
    "tab": "js",
    "html": "<h1>Kasir dengan Fungsi</h1>\n<p id=\"rincian\"></p>\n<p id=\"hemat\" class=\"hemat\"></p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 38rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\nh1 { color: #10283d; font-size: 1.5rem; }\n.hemat { padding: 0.75rem 1rem; background: #d7e8e9; font-weight: 600; color: #10283d; }",
    "js": "function hitungTotal(harga, jumlah, persenDiskon = 0) {\n  const subtotal = harga * jumlah;\n  const potongan = subtotal * (persenDiskon / 100);\n  return subtotal - potongan;\n}\n\nfunction formatRupiah(angka) {\n  return \"Rp\" + angka.toLocaleString(\"id-ID\");\n}\n\nconst totalBuku = hitungTotal(45000, 3, 10);\nconst totalPena = hitungTotal(8000, 5);\nconst totalSemua = totalBuku + totalPena;\n\ndocument.getElementById(\"rincian\").textContent =\n  \"Buku: \" + formatRupiah(totalBuku) +\n  \" | Pena: \" + formatRupiah(totalPena) +\n  \" | Total: \" + formatRupiah(totalSemua);\n\ndocument.getElementById(\"hemat\").textContent =\n  \"Kamu menghemat \" +\n  formatRupiah(45000 * 3 * 0.1) + \" dari pembelian buku.\";",
    "back": "web-basics.html#js-function"
  },
  "js-array-object": {
    "title": "Array dan Object",
    "language": "js",
    "level": "Menengah",
    "tab": "js",
    "html": "<h1>Rekap Siswa</h1>\n<ul id=\"daftar\"></ul>\n<p id=\"ringkasan\" class=\"ringkasan\"></p>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 36rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\nh1 { color: #10283d; font-size: 1.5rem; }\nul { padding-left: 1.2rem; }\nli { margin-bottom: 0.3rem; }\n.ringkasan { padding: 0.8rem 1rem; background: #d7e8e9; color: #10283d; font-weight: 600; }",
    "js": "const siswa = [\n  { nama: \"Ayu\", nilai: 88 },\n  { nama: \"Budi\", nilai: 72 },\n  { nama: \"Citra\", nilai: 91 },\n  { nama: \"Dewi\", nilai: 65 }\n];\n\nconst lulus = siswa.filter((item) => item.nilai >= 80);\nconst total = siswa.reduce((jumlah, item) => jumlah + item.nilai, 0);\nconst rataRata = total / siswa.length;\n\nlet terbaik = siswa[0];\nfor (const item of siswa) {\n  if (item.nilai > terbaik.nilai) {\n    terbaik = item;\n  }\n}\n\nconst daftarHtml = siswa\n  .map((item) => {\n    const status = item.nilai >= 80 ? \"Lulus\" : \"Remedial\";\n    return \"<li>\" + item.nama + \" — \" + item.nilai + \" (\" + status + \")</li>\";\n  })\n  .join(\"\");\n\ndocument.getElementById(\"daftar\").innerHTML = daftarHtml;\ndocument.getElementById(\"ringkasan\").textContent =\n  \"Rata-rata: \" + rataRata.toFixed(1) +\n  \" | Lulus: \" + lulus.length + \" siswa\" +\n  \" | Terbaik: \" + terbaik.nama + \" (\" + terbaik.nilai + \")\";",
    "back": "web-basics.html#js-array-object"
  },
  "js-dom": {
    "title": "DOM",
    "language": "js",
    "level": "Menengah",
    "tab": "js",
    "html": "<section class=\"kartu\" id=\"kartu\">\n  <h1 data-nama>Nama siswa</h1>\n  <p data-kelas class=\"kelas\">Kelas</p>\n  <p data-nilai class=\"nilai\">Nilai</p>\n  <h2>Hobi</h2>\n  <ul id=\"hobi\"></ul>\n  <p id=\"jumlah\" class=\"jumlah\"></p>\n</section>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 34rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  background: #f4f5f2;\n  color: #263746;\n  line-height: 1.6;\n}\n\n.kartu {\n  padding: 1.25rem;\n  border: 1px solid #10283d;\n  background: #ffffff;\n}\n\n.kartu.berprestasi {\n  border-color: #0b5f6b;\n  box-shadow: inset 0 0 0 2px #0b5f6b;\n}\n\n.kartu h1 { margin: 0 0 0.4rem; font-size: 1.4rem; color: #10283d; }\n.kartu h2 { margin: 1rem 0 0.35rem; font-size: 0.95rem; color: #10283d; }\n.kelas, .nilai { margin: 0; font-family: ui-monospace, monospace; font-size: 0.82rem; }\n.jumlah { margin: 0.75rem 0 0; font-weight: 600; color: #0b5f6b; }",
    "js": "const siswa = {\n  nama: \"Ayu Lestari\",\n  kelas: \"10A\",\n  nilai: 92,\n  hobi: [\"membaca\", \"mendesain\"]\n};\n\nconst kartu = document.getElementById(\"kartu\");\nconst namaEl = kartu.querySelector(\"[data-nama]\");\nconst kelasEl = kartu.querySelector(\"[data-kelas]\");\nconst nilaiEl = kartu.querySelector(\"[data-nilai]\");\nconst daftarHobi = document.getElementById(\"hobi\");\n\nnamaEl.textContent = siswa.nama;\nkelasEl.textContent = \"Kelas \" + siswa.kelas;\nnilaiEl.textContent = \"Nilai \" + siswa.nilai;\n\nif (siswa.nilai >= 90) {\n  kartu.classList.add(\"berprestasi\");\n}\n\nsiswa.hobi.forEach((item) => {\n  const li = document.createElement(\"li\");\n  li.textContent = item;\n  daftarHobi.appendChild(li);\n});\n\ndocument.getElementById(\"jumlah\").textContent =\n  \"Total \" + daftarHobi.children.length + \" hobi tercatat.\";",
    "back": "web-basics.html#js-dom"
  },
  "js-event-listener": {
    "title": "Event Listener",
    "language": "js",
    "level": "Menengah",
    "tab": "js",
    "html": "<section class=\"kotak\">\n  <h1>Sapaan Interaktif</h1>\n  <p><label for=\"nama\">Nama kamu</label><br><input id=\"nama\" type=\"text\" placeholder=\"Ketik nama\"></p>\n  <button id=\"sapa\" type=\"button\">Sapa saya</button>\n  <p id=\"pratinjau\" class=\"pratinjau\">Belum ada nama yang diketik.</p>\n  <p id=\"hasil\" class=\"hasil\" role=\"status\">Hasil sapaan muncul di sini.</p>\n</section>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 34rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\n.kotak { padding: 1.25rem; border: 1px solid #10283d; background: #ffffff; }\nh1 { margin-top: 0; font-size: 1.4rem; color: #10283d; }\nlabel { font-weight: 600; color: #10283d; }\ninput { width: 100%; margin-top: 0.3rem; padding: 0.6rem 0.7rem; border: 1px solid #7a8b97; font: inherit; background: #f4f5f2; }\nbutton { margin-top: 0.6rem; padding: 0.55rem 1rem; border: 1px solid #10283d; background: #10283d; color: #f4f5f2; font: inherit; font-weight: 600; cursor: pointer; }\n.pratinjau { font-family: ui-monospace, monospace; font-size: 0.78rem; color: #4c5e6a; }\n.hasil { padding: 0.8rem 1rem; background: #d7e8e9; color: #10283d; font-weight: 600; }",
    "js": "const inputNama = document.getElementById(\"nama\");\nconst tombolSapa = document.getElementById(\"sapa\");\nconst hasil = document.getElementById(\"hasil\");\nconst pratinjau = document.getElementById(\"pratinjau\");\nlet jumlahKlik = 0;\n\ninputNama.addEventListener(\"input\", function () {\n  const isi = inputNama.value.trim();\n  pratinjau.textContent = isi\n    ? \"Kamu mengetik: \" + isi\n    : \"Belum ada nama yang diketik.\";\n});\n\nfunction sapa() {\n  const nama = inputNama.value.trim();\n  jumlahKlik += 1;\n  hasil.textContent = nama\n    ? \"Halo, \" + nama + \"! Tombol sudah diklik \" + jumlahKlik + \" kali.\"\n    : \"Isi namamu dulu, ya.\";\n}\n\ntombolSapa.addEventListener(\"click\", sapa);\n\ninputNama.addEventListener(\"keydown\", function (event) {\n  if (event.key === \"Enter\") {\n    sapa();\n  }\n});",
    "back": "web-basics.html#js-event-listener"
  },
  "js-manipulasi-html": {
    "title": "Manipulasi HTML",
    "language": "js",
    "level": "Menengah",
    "tab": "js",
    "html": "<section class=\"kotak\">\n  <h1>Daftar Bacaan</h1>\n  <form id=\"form-buku\">\n    <label for=\"judul\">Judul buku</label>\n    <div class=\"baris\">\n      <input id=\"judul\" type=\"text\" placeholder=\"Mis. Belajar HTML\" autocomplete=\"off\">\n      <button type=\"submit\">Tambah</button>\n    </div>\n  </form>\n  <p id=\"kosong\" class=\"kosong\">Belum ada buku.</p>\n  <ul id=\"daftar\" class=\"daftar\"></ul>\n  <p id=\"jumlah\" class=\"jumlah\"></p>\n</section>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 36rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\n.kotak { padding: 1.25rem; border: 1px solid #10283d; background: #ffffff; }\nh1 { margin-top: 0; font-size: 1.4rem; color: #10283d; }\nlabel { font-weight: 600; color: #10283d; }\n.baris { display: flex; gap: 0.5rem; margin-top: 0.3rem; }\ninput { flex: 1; min-width: 0; padding: 0.55rem 0.7rem; border: 1px solid #7a8b97; font: inherit; background: #f4f5f2; }\nbutton { padding: 0.55rem 0.9rem; border: 1px solid #10283d; background: #10283d; color: #f4f5f2; font: inherit; font-weight: 600; cursor: pointer; }\n.kosong { font-size: 0.9rem; color: #4c5e6a; }\n.daftar { list-style: none; padding: 0; margin: 1rem 0 0; }\n.buku { display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; padding: 0.6rem 0.75rem; border: 1px solid #d7e8e9; margin-bottom: 0.4rem; background: #f4f5f2; }\n.buku .hapus { padding: 0.3rem 0.6rem; background: #ffffff; color: #10283d; font-size: 0.78rem; }\n.jumlah { margin: 0.75rem 0 0; font-weight: 600; color: #0b5f6b; }",
    "js": "const form = document.getElementById(\"form-buku\");\nconst input = document.getElementById(\"judul\");\nconst daftar = document.getElementById(\"daftar\");\nconst kosong = document.getElementById(\"kosong\");\nconst jumlah = document.getElementById(\"jumlah\");\nlet nomor = 0;\n\nfunction perbaruiRingkasan() {\n  const banyak = daftar.children.length;\n  jumlah.textContent = banyak + \" buku dalam daftar\";\n  kosong.hidden = banyak > 0;\n}\n\nform.addEventListener(\"submit\", function (event) {\n  event.preventDefault();\n  const judul = input.value.trim();\n  if (!judul) {\n    input.focus();\n    return;\n  }\n\n  nomor += 1;\n  const item = document.createElement(\"li\");\n  item.className = \"buku\";\n  item.dataset.id = nomor;\n\n  const teks = document.createElement(\"span\");\n  teks.textContent = judul;\n\n  const hapus = document.createElement(\"button\");\n  hapus.type = \"button\";\n  hapus.className = \"hapus\";\n  hapus.textContent = \"Hapus\";\n  hapus.setAttribute(\"aria-label\", \"Hapus buku \" + judul);\n\n  hapus.addEventListener(\"click\", function () {\n    item.remove();\n    perbaruiRingkasan();\n  });\n\n  item.append(teks, hapus);\n  daftar.append(item);\n\n  input.value = \"\";\n  input.focus();\n  perbaruiRingkasan();\n});\n\nperbaruiRingkasan();",
    "back": "web-basics.html#js-manipulasi-html"
  },
  "js-validasi-form": {
    "title": "Validasi Form",
    "language": "js",
    "level": "Menengah",
    "tab": "js",
    "html": "<section class=\"kotak\">\n  <h1>Pendaftaran Komunitas</h1>\n  <form id=\"daftar\" novalidate>\n    <label for=\"nama\">Nama lengkap</label>\n    <input id=\"nama\" name=\"nama\" type=\"text\" autocomplete=\"name\" placeholder=\"Minimal 3 karakter\">\n\n    <label for=\"email\">Email</label>\n    <input id=\"email\" name=\"email\" type=\"email\" autocomplete=\"email\" placeholder=\"nama@contoh.com\">\n\n    <label for=\"usia\">Usia</label>\n    <input id=\"usia\" name=\"usia\" type=\"number\" min=\"1\" max=\"120\" placeholder=\"Mis. 17\">\n\n    <button type=\"submit\">Daftar</button>\n  </form>\n  <p id=\"pesan\" class=\"pesan\" role=\"status\" aria-live=\"polite\">Lengkapi data di atas.</p>\n</section>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 34rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\n.kotak { padding: 1.25rem; border: 1px solid #10283d; background: #ffffff; }\nh1 { margin-top: 0; font-size: 1.4rem; color: #10283d; }\nlabel { display: block; margin-top: 0.7rem; font-weight: 600; color: #10283d; }\ninput { display: block; width: 100%; margin-top: 0.25rem; padding: 0.6rem 0.7rem; border: 1px solid #7a8b97; background: #f4f5f2; font: inherit; }\nbutton { margin-top: 1rem; padding: 0.6rem 1rem; border: 1px solid #10283d; background: #10283d; color: #f4f5f2; font: inherit; font-weight: 600; cursor: pointer; }\n.pesan { margin: 1rem 0 0; padding: 0.75rem 0.9rem; background: #f4f5f2; border-left: 3px solid #7a8b97; font-size: 0.92rem; }\n.pesan.salah { background: #fbe9e2; border-left-color: #b4532a; color: #7a2e12; }\n.pesan.benar { background: #d7e8e9; border-left-color: #0b5f6b; color: #10283d; }",
    "js": "const form = document.getElementById(\"daftar\");\nconst nama = document.getElementById(\"nama\");\nconst email = document.getElementById(\"email\");\nconst usia = document.getElementById(\"usia\");\nconst pesan = document.getElementById(\"pesan\");\n\nfunction cariPesan() {\n  const namaBersih = nama.value.trim();\n  if (namaBersih.length < 3) {\n    return \"Nama minimal 3 karakter.\";\n  }\n\n  const polaEmail = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n  if (!polaEmail.test(email.value.trim())) {\n    return \"Format email belum benar.\";\n  }\n\n  if (Number(usia.value) < 17) {\n    return \"Usia minimal 17 tahun.\";\n  }\n\n  return \"\";\n}\n\nform.addEventListener(\"submit\", function (event) {\n  event.preventDefault();\n  const kesalahan = cariPesan();\n\n  if (kesalahan) {\n    pesan.textContent = kesalahan;\n    pesan.className = \"pesan salah\";\n    form.setAttribute(\"aria-invalid\", \"true\");\n    return;\n  }\n\n  pesan.textContent = \"Pendaftaran \" + nama.value.trim() +\n    \" berhasil divalidasi. Data siap dikirim ke server.\";\n  pesan.className = \"pesan benar\";\n  form.removeAttribute(\"aria-invalid\");\n  form.reset();\n});",
    "back": "web-basics.html#js-validasi-form"
  },
  "js-async": {
    "title": "Asynchronous JavaScript",
    "language": "js",
    "level": "Lanjutan",
    "tab": "js",
    "html": "<section class=\"kotak\">\n  <h1>Data Asinkron</h1>\n  <p>Data tidak tersedia langsung; tombol di bawah mensimulasikan proses memuat.</p>\n  <button id=\"muat\" type=\"button\">Muat data</button>\n  <p id=\"status\" class=\"status\" role=\"status\" aria-live=\"polite\">Belum ada data dimuat.</p>\n</section>",
    "css": "body {\n  font-family: system-ui, sans-serif;\n  max-width: 36rem;\n  margin: 2rem auto;\n  padding: 0 1.25rem;\n  color: #263746;\n  line-height: 1.6;\n}\n\n.kotak { padding: 1.25rem; border: 1px solid #10283d; background: #ffffff; }\nh1 { margin-top: 0; font-size: 1.4rem; color: #10283d; }\nbutton { padding: 0.6rem 1rem; border: 1px solid #10283d; background: #10283d; color: #f4f5f2; font: inherit; font-weight: 600; cursor: pointer; }\nbutton:disabled { opacity: 0.6; cursor: wait; }\n.status { margin: 1rem 0 0; padding: 0.8rem 0.9rem; background: #f4f5f2; border-left: 3px solid #7a8b97; }\n.status.memuat { border-left-color: #10283d; color: #10283d; }\n.status.berhasil { background: #d7e8e9; border-left-color: #0b5f6b; color: #10283d; font-weight: 600; }\n.status.gagal { background: #fbe9e2; border-left-color: #b4532a; color: #7a2e12; font-weight: 600; }",
    "js": "function ambilDataBerhasil() {\n  return new Promise((resolve) => {\n    setTimeout(() => {\n      resolve({ nama: \"Ayu\", peran: \"Peserta\" });\n    }, 900);\n  });\n}\n\nfunction ambilDataGagal() {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      reject(new Error(\"Koneksi terputus\"));\n    }, 900);\n  });\n}\n\nconst status = document.getElementById(\"status\");\nconst tombol = document.getElementById(\"muat\");\n\ntombol.addEventListener(\"click\", async function () {\n  tombol.disabled = true;\n  status.className = \"status memuat\";\n  status.textContent = \"Memuat data...\";\n\n  try {\n    const data = await ambilDataBerhasil();\n    status.className = \"status berhasil\";\n    status.textContent =\n      \"Berhasil: \" + data.nama + \" (\" + data.peran + \")\";\n  } catch (error) {\n    status.className = \"status gagal\";\n    status.textContent = \"Gagal: \" + error.message;\n  } finally {\n    tombol.disabled = false;\n  }\n});",
    "back": "web-basics.html#js-async"
  }
};
