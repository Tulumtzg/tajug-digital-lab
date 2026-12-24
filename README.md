# Tajug Digital Lab — Website

Website resmi (tahap awal) **Tajug Digital Lab (TDL / TAJUG.DL)** — inisiatif komunitas teknologi independen dari Blok Tajug, Desa Sudimampir, Kecamatan Balongan, Indramayu.

> **Learn. Experiment. Create.**

Situs ini dibangun dengan **HTML, CSS, dan JavaScript murni**: tanpa framework, tanpa proses build, tanpa backend, dan tanpa layanan eksternal. Cukup buka filenya di browser.

---

## Identitas desain — "Digital Editorial, Vol. 01"

- **Suasana:** jurnal/editorial digital yang tegas dan jujur, bukan landing page SaaS. Sudut tajam, garis tipis (hairline), banyak ruang kosong, tipografi besar dengan aksen serif miring.
- **Palet:**
  - Navy `#10283D` (tinta utama & latar gelap)
  - Soft Teal `#D7E8E9` (penanda, panel, CTA)
  - Off-White `#F4F5F2` (kertas)
  - Charcoal `#263746` (teks isi)
- **Tipografi:** tanpa font eksternal — memakai tumpukan font sistem. Sans tegas untuk display, serif untuk aksen/editorial, monospace untuk metadata dan label uppercase.
- **Penanda identitas:** logo baru Tajug Digital Lab dipakai di seluruh delapan halaman dari aset terpusat `assets/` — `tajug-logo-header.png` (transparan, latar terang: teks/atap navy dengan aksen biru, turquoise, dan bulan emas) dan `tajug-logo-footer.png` (transparan, latar gelap: teks putih, simbol turquoise/biru, bulan emas). Keduanya diturunkan dari gambar sumber `assets/file_0000000003ac9211acd9d410fc6bc021.png`. Komponen CSS bersama `.brand-logo` dan `.footer-logo` mengatur ukuran/posisi sehingga identitas cukup diubah dari satu tempat; favicon senada tetap `assets/favicon.svg`, didampingi kicker monospace bernomor (`■ 01 / Filosofi`) dan indeks kartu hero.
- **Logo header & footer:** seluruh halaman memakai markup yang sama di header (`<img class="brand-logo">`, tinggi 58px di ponsel, 60px di tablet, dan `clamp(68px, 5.7vw, 76px)` di desktop) dan footer (`<div class="footer-logo"><img ...></div>`, lebar `clamp(230px, 34vw, 360px)`). Footer tidak lagi memakai kotak putih atau wordmark teks raksasa; logo gelap menyatu langsung dengan latar navy `#10283D`. Tinggi header mengikuti token `--header-h` (4.5rem ponsel/tablet, 5.25rem desktop).
- **Mobile-first:** gaya dasar untuk ponsel, lalu `@media (min-width: 40em)` (tablet) dan `@media (min-width: 56.25em)` (desktop).

---

## Struktur file

```
tajug-digital-lab/
├── index.html        # Beranda: hero editorial, tagline band, filosofi, bidang (bento), jurnal proyek (filter), learning journal (akordeon), timeline, CTA
├── about.html        # Tentang: cerita + dropcap, fakta, visi & misi, prinsip (baris hover-invert), timeline
├── learning.html     # Learning: enam bidang belajar yang bisa dibuka-tutup (akordeon) + pendekatan
├── web-basics.html   # Web Basics: pusat materi HTML, CSS, JavaScript (33 topik × 9 bagian) dengan pencarian, filter, salin kode, dan tautan Playground
├── projects.html     # Proyek: legenda status, jurnal yang bisa difilter (termasuk empty state jujur)
├── knowledge.html    # Knowledge: jurnal belajar (akordeon), empat kategori dokumentasi, prinsip penulisan
├── join.html         # Join Us: siapa yang bisa bergabung, kanal kontak, formulir dengan validasi inline
├── playground.html   # Code Playground: editor HTML/CSS/JavaScript, live preview iframe, preset materi Web Basics
├── css/
│   └── styles.css    # Seluruh tampilan, dikelompokkan per bagian bernomor
├── js/
│   ├── config.js     # Konfigurasi kontak & tujuan formulir (tempat edit utama)
│   ├── main.js       # Interaksi inti bersama: tahun, header, menu, reveal, filter, akordeon, timeline, kontak, Sinyal Lab, progres baca
│   ├── join.js       # Formulir Join Us (hanya join.html)
│   ├── highlight.js  # Syntax highlighter bersama Playground & Web Basics
│   ├── playground.js # Code Playground (hanya playground.html)
│   ├── web-basics.js # Pencarian/filter/salin/TOC Web Basics (hanya web-basics.html)
│   └── playground-examples.js # Registry 33 preset contoh Playground untuk tautan ?contoh=
├── assets/
│   ├── tajug-logo-header.png # Logo Tajug Digital Lab varian terang untuk header (transparan)
│   ├── tajug-logo-footer.png # Logo Tajug Digital Lab varian gelap untuk footer (transparan)
│   ├── file_0000000003ac9211acd9d410fc6bc021.png # Gambar sumber logo baru
│   └── favicon.svg   # Favicon bulan sabit, atap tajug, dan simbol kode
└── README.md
```

---

## Cara menjalankan secara lokal

Karena situs hanya berisi file statis, kamu bisa:

**1. Membuka langsung `index.html` di browser** — cukup klik dua kali. Semua fitur tetap bekerja.

**2. Menjalankan server lokal sederhana** (disarankan):

```bash
# di dalam folder tajug-digital-lab
python3 -m http.server 8080
```

Lalu buka `http://localhost:8080` di browser. Di ponsel, pastikan ponsel dan komputer berada di jaringan yang sama, lalu akses `http://IP-KOMPUTER:8080`.

Alternatif: ekstensi **Live Server** di VS Code.

---

## Mengatur kontak dan formulir

Semua pengaturan yang bisa berubah ada di **`js/config.js`**:

```js
window.TDL_CONFIG = {
  contact: {
    email: "",
    instagram: "",
    whatsapp: ""
  },
  joinRecipientEmail: ""
};
```

- Isi `contact.email`, `contact.instagram`, dan `contact.whatsapp` dengan kanal resmi komunitas.
  Tautan di footer dan halaman Join Us otomatis terisi. Kanal yang dikosongkan disembunyikan; jika semuanya kosong, tampil keterangan jujur *"Kanal kontak resmi belum diumumkan."*
  - `email` cukup alamat surel (`nama@domain.com`).
  - `instagram` berupa URL profil (`https://instagram.com/namakalian`); teks tautan otomatis menjadi `@namakalian`.
  - `whatsapp` berupa URL lengkap (`https://wa.me/62812xxxxxxx`).
- Tanpa JavaScript, tautan kontak bawaan mengarah ke `join.html` (tidak pernah berupa tautan `#` yang mati).
- Formulir Join Us **belum memakai backend**. Saat valid dan tujuan tersedia, JavaScript menyusun draf surel lalu membuka aplikasi surel di perangkat pengunjung (`mailto:`). Tidak ada data yang dikirim atau disimpan oleh situs.
- Jika `joinRecipientEmail` dan `contact.email` masih kosong, formulir menampilkan peringatan bahwa kanal kontak belum diatur dan tidak mengirim apa pun. Ini sengaja, agar situs tidak berpura-pura memiliki kanal yang belum ada.

---

## Beranda interaktif (Fase 1)

Fase 1 menghidupkan beranda tanpa mengubah identitas editorial dan tanpa dependensi baru:

- **Panel "Sinyal Lab" di hero** (`[data-lab-pulse]`): empat node berupa tautan nyata — HTML → `web-basics.html#html-struktur-dasar`, CSS → `web-basics.html#css-syntax`, JS → `web-basics.html#js-variabel`, Eksperimen → `playground.html`. Saat hover, fokus keyboard, atau sentuh/tahan, `data-active` pada panel berubah sehingga jalur SVG yang sesuai menyala, node aktif terisi teal, dan teks `[data-lab-copy-label]`/`[data-lab-copy-text]` berganti. SVG dekoratif memakai `aria-hidden="true"`; node terhubung ke keterangan lewat `aria-describedby`. Di desktop panel mengisi kolom kanan-atas di atas kartu indeks nilai; di mobile panel diletakkan ringkas setelah tombol CTA. `initLabPulse()` hanya berjalan bila `[data-lab-pulse]` ada.
- **Animasi masuk yang aman untuk LCP:** judul hero hanya bergeser (tidak pernah `opacity: 0`), sementara metadata, paragraf, CTA, panel, dan kartu indeks menyusul halus. `[data-reveal]` tetap memakai `IntersectionObserver` + sapuan pengaman; grup `[data-stagger]` (bidang, akordeon jurnal, timeline) mendapat nomor `--stagger-index` dari `initScrollReveal()` agar anak-anaknya muncul berurutan.
- **Progres baca & indeks bagian:** garis tipis `[data-read-progress]` di bawah header memakai `transform: scaleX()` (tanpa reflow); rail `[data-section-rail]` tampil mulai `75em` (1200px) di gutter kanan berisi enam anchor nyata ke section beranda. Rail menyorot bagian yang sedang dibaca lewat `aria-current="location"` dan menampilkan label saat hover/fokus. Logikanya di `initReadingProgress()` (rAF-throttled, hanya aktif jika elemennya ada). Sejak Fase 2, garis progres juga tampil di halaman editorial panjang (Tentang, Learning, Proyek, Knowledge, Web Basics); rail tetap khusus beranda dan di bawah 1200px disembunyikan (`display: none`) serta tidak masuk urutan fokus.
- **Micro-interaction tombol, kartu, & tautan:** `:hover`, `:focus-visible`, dan `:active` pada tombol (`.btn`), kartu bidang (`.discipline`), filter, akordeon, timeline, tautan teks, dan footer — memakai transisi warna/transform dan tirai teal khas TDL, tanpa efek berlebihan.
- **Menu mobile lebih nyaman:** saat dibuka fokus pindah ke tautan pertama; `Tab`/`Shift+Tab` berputar di dalam tombol menu + isi overlay; `main` dan footer diberi `inert` + `aria-hidden="true"` selama menu terbuka; `Escape` menutup dan mengembalikan fokus ke tombol; tautan aktif mendapat penanda teks "Sekarang"; overlay memakai `env(safe-area-inset-bottom)` dan tata letak lebih rapat di layar pendek/landscape. Transisi `visibility` diatur agar overlay langsung dapat difokuskan saat dibuka dan baru tersembunyi setelah animasi tutup selesai.
- **Reduced motion & tanpa JavaScript:** pada `prefers-reduced-motion: reduce`, seluruh animasi dan jeda stagger dimatikan sehingga konten langsung tampil. Tanpa JavaScript, class `.js` tidak dipasang sehingga `[data-reveal]` dan panel tidak tersembunyi; aturan `html:not(.js)` membuat header tidak menempel, tautan navigasi fallback berwarna gelap dan terbaca, serta menghilangkan teks "Sekarang" khusus menu overlay. Panel Sinyal Lab tetap menampilkan salinan HTML bawaan dan keempat tautannya tetap bisa diklik.

---

## Optimasi halaman & navigasi (Fase 2)

Fase 2 memecah JavaScript per kebutuhan halaman, memperluas progres baca, dan menautkan filter proyek ke URL tanpa menambah dependensi:

- **JavaScript per halaman:** `js/main.js` kini hanya memuat interaksi inti yang dipakai bersama (10 modul, ±28 KB raw / ±7 KB gzip, turun dari ±103 KB raw / ±25 KB gzip). Formulir Join dipisah ke `js/join.js` (hanya `join.html`), Code Playground ke `js/playground.js` (`playground.html`), Web Basics ke `js/web-basics.js` (`web-basics.html`), sedangkan syntax highlighter yang dipakai Playground dan Web Basics berbagi `js/highlight.js`. Beranda tetap memuat `config.js` + `main.js` saja (4 request lokal bersama CSS dan logo, tanpa tambahan request).
- **Progres baca lebih luas:** garis `[data-read-progress]` kini tampil di beranda dan halaman editorial panjang — Tentang, Learning, Proyek, Knowledge, Web Basics. Rail indeks tetap khusus beranda. Logikanya dipindah ke `initReadingProgress()` di `js/main.js` dan hanya aktif bila elemennya ada.
- **Filter proyek sinkron URL:** `projects.html` memakai `data-filter-sync="status"`; pilihan filter tersimpan sebagai `?status=berjalan|direncanakan|selesai` (atau dibersihkan untuk "Semua"), bertahan saat dimuat ulang, mempertahankan parameter/hash lain, dan mendukung tombol Back/Forward lewat `popstate`. Filter jurnal di beranda tetap bekerja tanpa mengubah URL. Nilai status tak dikenal dikembalikan ke "Semua" dan parameter dibersihkan.

---

## Web Basics (`web-basics.html`)

Halaman ke-04 di navigasi: pusat pembelajaran **HTML, CSS, dan JavaScript** untuk pemula, terhubung ke semua halaman lain dan ke Playground. Seluruh materi berupa **HTML statis** di `web-basics.html` (tidak dirakit JavaScript saat halaman dibuka), sehingga tetap terbaca tanpa JavaScript.

### Materi

- **33 topik** dalam tiga bahasa: **8 HTML** (struktur dasar; `html`/`head`/`body`; heading & paragraf; link & gambar; list & tabel; form & input; semantic HTML; attributes), **13 CSS** (syntax; selector; property & value; color & background; margin & padding; border & box model; width & height; display; flexbox & grid; position; responsive design; pseudo-class & pseudo-element; transition & animation), dan **12 JavaScript** (variabel; tipe data; operator; conditional; loop; function; array & object; DOM; event listener; manipulasi HTML; validasi form; asynchronous JavaScript).
- **Tingkat kesulitan:** Pemula (20), Menengah (11), Lanjutan (2).
- Setiap topik dibungkus `<details class="wb-topic">` dan memuat **9 bagian berurutan** dengan id stabil `<slug>-01` … `<slug>-09`: nama elemen/konsep; pengertian sederhana; fungsi & kegunaan; syntax dasar; contoh kode; penjelasan kode baris demi baris; gambaran hasil saat dijalankan; kesalahan umum; latihan sederhana.
- Setiap topik punya **dua tautan ke Playground** (`playground.html?contoh=<slug>`) — satu di bagian contoh, satu di bagian latihan — sehingga pengunjung bisa langsung mencoba kode yang sedang dipelajari.

### Fitur interaktif

- **Pencarian materi** (`[data-wb-search]`): beberapa kata dipisah spasi harus cocok semua; tombol bersih dan `Escape` mengosongkan pencarian; fokus kembali ke kolom.
- **Filter bahasa** (HTML/CSS/JavaScript) dan **filter tingkat** (Pemula/Menengah/Lanjutan) memakai tombol `aria-pressed`; penghitung dan label status diperbarui. Bila tidak ada topik yang cocok, muncul **empty state** dengan tombol reset.
- **State filter di URL:** `?q=…&bahasa=…&level=…` bisa dibagikan; parameter tidak dikenal diabaikan dan URL dinormalisasi saat halaman dimuat. `hashchange` dan tombol Back/Forward tetap bekerja.
- **Deep link topik & bagian:** `#<slug>` membuka topiknya, `#<slug>-07` membuka topik lalu menggulir ke bagian 7 dengan offset header sticky. Menutup topik yang sedang menjadi hash akan membersihkan hash; membuka topik lain memperbarui hash tanpa menumpuk riwayat.
- **Daftar isi 9 bagian** di setiap topik (sticky di desktop, grid ringkas di ponsel) dengan tautan ke tiap bagian.
- **Tombol salin** di setiap blok kode: memakai `navigator.clipboard.writeText` bila tersedia, lalu fallback `document.execCommand("copy")`; teks yang disalin bersih dari penanda zero-width (`\u200B`) milik lapisan highlight. Tombol berubah menjadi **Tersalin** / **Gagal menyalin** dan mengumumkan hasilnya lewat `[data-wb-live]` (`aria-live="polite"`).
- **Navigasi sebelumnya/berikutnya** di bagian bawah tiap topik; hanya melompati topik yang sedang terlihat oleh filter, dan selalu fokus ke topik tujuan.
- **Aksesibilitas:** topik memakai `<details>/<summary>` native (bisa dibuka dengan keyboard), kontrol pencarian berlabel, tombol salin punya `aria-label`, dan panel hasil memakai `role="status"`.

### Integrasi Playground

`web-basics.html` memuat `js/playground-examples.js`, `js/highlight.js`, `js/main.js`, lalu `js/web-basics.js` (semuanya `defer`). Registry `window.TDL_PLAYGROUND_EXAMPLES` berisi 33 preset kurasi; tautan `playground.html?contoh=<slug>` memuat preset ke editor, memilih tab sesuai bahasa contoh, dan menjalankannya (lihat bagian berikut). Tombol **Kembali ke materi** di Playground membawa pengunjung ke `web-basics.html#<slug>`.

### Mengubah materi

`web-basics.html` adalah berkas HTML statis yang panjang (± 10.500 baris); hindari mengeditnya dengan tangan jika memungkinkan. Saat menambah atau mengubah topik, jaga konsistensi:

- Satu topik = satu `<details class="wb-topic" id="<slug>" data-wb-topic data-language="html|css|js" data-level="pemula|menengah|lanjutan">` dengan `summary.wb-topic-trigger` dan panel `.wb-topic-panel`.
- Sembilan bagian di dalamnya harus ber-id `<slug>-01` … `<slug>-09` dan cocok dengan tautan `.wb-toc-list`.
- Teks pencarian disimpan di atribut `data-search` (huruf kecil, mencakup istilah dan sinonim).
- Jika topik dipasangkan dengan preset Playground, tambahkan/ubah entri berslug sama di `js/playground-examples.js` dan tautan `playground.html?contoh=<slug>`.
- Setiap blok kode perlu `code[data-code-lang]` dengan span token (highlight statis) dan pemisah visual untuk tombol salin; tombol `button[data-wb-copy]` ditempatkan di `.wb-code`.

---

## Code Playground (`playground.html`)

Halaman ke-07 di navigasi: ruang eksperimen untuk menulis HTML, CSS, dan JavaScript lalu melihat hasilnya langsung di browser. Playground juga menjadi tujuan semua tombol **Coba di Playground** dari Web Basics.

### Isi halaman

- **Editor tiga tab + syntax highlighting** — HTML, CSS, JavaScript — masing-masing berupa `<textarea>` monospace dengan nomor baris, status posisi kursor (`Baris x, Kolom y`), dan `Tab` HTML yang alami. Teks tidak membungkus baris (`wrap="off"`) agar kode panjang bisa digulir horizontal tanpa merusak tata letak. Di belakang textarea ada lapisan `<pre><code class="editor-highlight">` yang diwarnai per token (komentar, tag/atribut, selector/properti, kata kunci, string, angka, regex, dan sebagainya) dan diperbarui setiap kali mengetik, menghapus, atau menekan `Reset`.
- **Tombol Run & Reset** — `Run` menggabungkan isi ketiga editor menjadi satu dokumen lalu memuatnya ke iframe pratinjau; `Reset` mengembalikan ketiga editor ke contoh aktif — preset Web Basics bila URL memakai `?contoh=<slug>`, atau contoh bawaan bila tidak — lalu langsung menjalankannya. `Ctrl/Cmd + Enter` di dalam editor juga menjalankan kode.
- **Contoh awal bawaan (tanpa `?contoh=`):**
  - HTML: `<h1>Halo Dunia</h1><p>Aku sedang belajar membuat website.</p>`
  - CSS: `h1 { color: teal; }`
  - JavaScript: `document.querySelector('h1').textContent = 'Aku berhasil menjalankan JavaScript!';`
- **Preset Web Basics (`?contoh=<slug>`):** `initPlayground()` membaca `window.TDL_PLAYGROUND_EXAMPLES` dari `js/playground-examples.js` dan hanya menerima slug yang terdaftar di registry. Jika valid, preset mengisi ketiga editor (HTML, CSS, JavaScript), tab awal (HTML/CSS/JavaScript) dipilih sesuai bahasa contoh, editor diisi **sebelum pratinjau pertama** agar tidak berkedip contoh bawaan, lalu kode dijalankan. Banner `[data-playground-preset]` menampilkan judul contoh dan tautan **Kembali ke materi** (`[data-playground-back]`) ke `web-basics.html#<slug>`; status pratinjau menyebut bahwa contoh Web Basics dimuat. `Reset` memulihkan preset dan menjalankannya ulang. Slug yang tidak ada, kosong, atau berbentuk aneh (mis. `__proto__`, `constructor`, path, atau tag) diabaikan dan halaman kembali ke contoh bawaan tanpa menjalankan masukan URL.
- **Live Preview** — iframe dengan `sandbox="allow-scripts"` (tanpa `allow-same-origin`) dan `referrerpolicy="no-referrer"`. Tombol **Perbesar** membuka pratinjau layar penuh; tombol yang sama berubah menjadi **Perkecil**, dan `Escape` menutupnya lalu mengembalikan fokus ke tombol. `Escape` tetap bekerja saat fokus berada di dalam iframe (iframe mengirim `postMessage` ke halaman induk), dan selama mode penuh fokus dijaga agar tidak keluar dari panel pratinjau.
- **Panel Console** — berada di bawah Live Preview dan menyatu dengan gaya gelap editor. Menampilkan `console.log`, `console.info`, `console.warn`, `console.error`, error runtime, dan `unhandledrejection` dari kode pengguna; setiap entri memuat jenis (`LOG`/`INFO`/`WARN`/`ERROR`), waktu (`HH:MM:SS`), dan isi yang diserialisasi dengan aman (string, angka, boolean, `null`/`undefined`, array, objek, `Error`, `Map`/`Set`, `Date`, fungsi, simbol, objek melingkar — bukan `[object Object]`). Tombol **Clear** mengosongkan keluaran, indikator status menunjukkan keadaan (`idle`/`running`/`active`/`warn`/error) beserta jumlah pesan, area keluaran menggulir sendiri, dan `Run`/`Reset` selalu membersihkan keluaran lama sebelum menjalankan kode terbaru.
- **Status pratinjau** — memberi tahu saat contoh awal dijalankan, saat kode diubah tetapi belum dijalankan (pratinjau tidak otomatis berubah), dan setelah `Run` ditekan. Jadi pratinjau hanya diperbarui saat diminta, bukan setiap ketikan.
- **Bagian "Apa yang sedang kamu pelajari?"** — di bawah editor: peran HTML (struktur), CSS (tampilan), JavaScript (perilaku), alur bagaimana ketiganya bekerja bersama, dan tiga latihan kecil. Bagian ini bisa dikembangkan menjadi materi bertahap tanpa menyentuh JavaScript editor: cukup edit markup di `playground.html` dan gayanya di bagian 19 `css/styles.css`.

### Cara kerja dan keamanan

1. `initPlayground()` di `js/playground.js` membaca nilai ketiga `<textarea>` saat `Run`/`Reset`/`Ctrl+Enter`. **Kode pengguna tidak pernah dieksekusi di dokumen utama**; halaman induk hanya menampilkan teks.
2. **Syntax highlighting** murni tampilan: `pgTokenizeHtml()`, `pgTokenizeCss()`, dan `pgTokenizeJs()` di `js/highlight.js` memecah teks menjadi token, lalu `pgRenderHighlight()` menyusun simpul teks dan `<span class="tok-...">` memakai API DOM (`createElement`, `textContent`, `createTextNode`) — tanpa `innerHTML`, `eval`, atau CDN. Karena itu karakter `<`, `>`, kutip, `&`, dan bahkan `</script>` di editor selalu tampil sebagai teks aman dan tidak pernah menjadi elemen. Lapisan mirror memakai font, padding, `line-height`, dan `tab-size` yang sama dengan textarea; posisi scroll mirror dan gutter disinkronkan dari textarea, sementara nomor baris dihitung ulang di JavaScript.
3. Dokumen pratinjau dirakit sebagai string lalu dipasang ke `iframe.srcdoc`: `<!DOCTYPE html>` + `<head>` charset/viewport + skrip penjaga + skrip jembatan form + `<style>` berisi CSS + `<body>` berisi HTML + `<script>` berisi JavaScript. Kedua skrip ditanam dari fungsi mandiri (`previewErrorGuard.toString()` dan `previewFormBridge.toString()`), bukan dari HTML pengguna.
4. Setiap kemunculan `</script` di JavaScript dan `</style` di CSS di-escape (`<\/script`, `<\/style`) agar kode pengguna tidak bisa "keluar" dari bloknya dan merusak susunan dokumen.
5. Iframe hanya diberi `sandbox="allow-scripts"`. Karena `allow-same-origin` tidak diberikan, iframe berjalan dengan origin opaque: tidak bisa membaca DOM, cookie, atau penyimpanan halaman utama. Sebaliknya halaman utama juga tidak bisa menyentuh isi iframe. Pesan dan kode tidak pernah dikirim ke server (tidak ada `fetch`/XHR). Karena `allow-forms` juga tidak diberikan, browser memblokir pengiriman form bawaan sebelum event `submit` muncul; `previewFormBridge()` menutup celah belajar ini dengan menjalankan validasi bawaan (`checkValidity`/`reportValidity` kecuali `novalidate`), lalu mengirim `SubmitEvent` yang bisa dibatalkan (`preventDefault()`) tanpa pernah menavigasi iframe. Jembatan ini menangani klik tombol submit dan tombol Enter di input; pengiriman form sungguhan tetap tidak mungkin terjadi di dalam pratinjau. `sandbox` tidak boleh ditambah `allow-forms` atau `allow-same-origin` tanpa meninjau ulang risiko keamanannya.
6. **Console guard** di dalam iframe membungkus `console.log/info/warn/error` tanpa membuang fungsi aslinya: setiap panggilan diserialisasi, dikirim ke halaman induk, lalu diteruskan ke `console` asli. Guard juga menangkap `error` runtime (termasuk error sintaks) dan `unhandledrejection`; pesan kesalahan tetap ditampilkan sebagai bilah merah di bagian bawah pratinjau. Pesan dikirim dengan `parent.postMessage({ type: 'tdl-playground-console', level, text, time }, '*')` dan dipotong maksimal 6.000 karakter.
7. Halaman induk memakai satu listener `window.message`. Untuk pesan Console, sumber wajib `event.source === previewFrame.contentWindow`; data wajib objek biasa dengan `type === 'tdl-playground-console'`, `level` salah satu dari `log`/`info`/`warn`/`error`, `text` berupa string, dan `time` (bila ada) angka terhingga. Pesan dari iframe lain, dari halaman induk sendiri, atau berstruktur salah diabaikan. Teks entri dirender lewat `textContent` (bukan `innerHTML`), dibatasi 8.000 karakter, dan hanya 200 entri terbaru yang disimpan di DOM. Pesan `Escape` dari iframe hanya diterima saat pratinjau diperbesar dan tetap harus berasal dari iframe pratinjau.
8. `Clear` mengosongkan area keluaran dan mereset indikator; `Run`, `Reset`, dan `Ctrl/Cmd + Enter` memanggil `runPreview()` yang selalu membersihkan Console sebelum memuat `srcdoc` baru, sehingga keluaran lama tidak tercampur dengan hasil kode terbaru.
9. Tab memakai pola ARIA `tablist`/`tab`/`tabpanel` dengan roving tabindex: klik, panah kiri/kanan/atas/bawah (berputar), `Home`, dan `End`.

### Mengubah contoh awal

Edit objek `SAMPLE` di dalam `initPlayground()` (`js/playground.js`) dan samakan nilai awal ketiga `<textarea>` di `playground.html`. Jika ingin menambah bahasa atau tab baru, tambahkan tombol `[data-editor-tab]`, panel `[data-editor-panel]`, textarea `[data-editor]`, dan gutter `[data-editor-gutter]` dengan kunci yang sama, lalu daftarkan kuncinya di `initPlayground()`.

Untuk menambah atau mengubah preset Web Basics, sunting `js/playground-examples.js` (objek `window.TDL_PLAYGROUND_EXAMPLES`):

```js
window.TDL_PLAYGROUND_EXAMPLES = {
  "slug-topik": {
    title: "Judul yang tampil di banner",
    language: "html",            // html | css | js
    level: "Pemula",             // metadata
    tab: "html",                 // tab yang dibuka: html | css | js
    html: "<section>…</section>",
    css: "body { … }",
    js: "// kode contoh",
    back: "web-basics.html#slug-topik"
  }
};
```

Kunci objek harus sama dengan `slug` topik di `web-basics.html` (huruf kecil, angka, tanda hubung) dan `back` harus menunjuk ke topik asal. Registry ini dimuat di `web-basics.html` dan `playground.html` sebelum `js/highlight.js`, `js/main.js`, dan modul halaman. Parameter URL hanya dipakai untuk **mencari kunci** di registry — tidak pernah berisi kode pengguna.

### Keterbatasan yang disengaja

- Tidak ada penyimpanan kode pengguna di browser (tanpa `localStorage`) dan tidak ada berbagi kode pengguna lewat URL. URL `?contoh=<slug>` hanya memilih preset kurasi dari `js/playground-examples.js`; memuat ulang tanpa slug mengembalikan contoh awal, sedangkan memuat ulang dengan slug mengembalikan preset tersebut.
- Pengiriman form sungguhan tidak terjadi di pratinjau: `sandbox="allow-scripts"` tanpa `allow-forms` memblokir navigasi form. Event `submit` tetap bisa dilatih lewat `previewFormBridge()`, tetapi `form.submit()` atau pengiriman ke server tidak akan berjalan; pelajaran yang membutuhkan backend (mis. `fetch` ke API nyata) tetap membutuhkan lingkungan terpisah.
- Pratinjau memakai gaya bawaan browser (latar putih, margin default) dan tidak mewarisi font situs, karena tujuannya menampilkan hasil seperti halaman HTML biasa.
- Syntax highlighting adalah penanda token ringan berbasis heuristik, bukan parser bahasa penuh: isi ekspresi `${...}` di dalam template literal diwarnai sebagai string, deteksi regex memakai heuristik token sebelumnya, dan aturan CSS bersarang/at-rule yang kompleks bisa kurang presisi. Tidak ada library editor eksternal, pelengkapan otomatis, atau pewarnaan kurung; editor tetap textarea asli agar cepat dan ramah keyboard Android.
- Console hanya mencerminkan `console.log/info/warn/error`, error runtime, dan `unhandledrejection`; metode lain seperti `console.table`, `console.time`, `console.trace`, atau `console.clear` tidak ditampilkan di panel (tetap berjalan di console asli browser). Nomor baris/kolom pada pesan error mengacu pada dokumen pratinjau gabungan, bukan nomor baris editor. Pesan dipotong 6.000 karakter di guard dan 8.000 karakter di halaman induk; hanya 200 entri terbaru yang dipertahankan. Kode pengguna di dalam iframe dapat memanggil `parent.postMessage` langsung dengan bentuk pesan Console yang valid; pesan itu tetap divalidasi dan dirender sebagai teks inert, tidak pernah dieksekusi.
- Tanpa JavaScript, editor tetap menampilkan contoh awal (tanpa highlight dan tanpa Console) dan halaman menampilkan pesan bahwa Playground membutuhkan JavaScript.

---

## Menambah proyek, catatan, atau bidang baru

Situs ini **tidak mengarang data**. Semua proyek dan catatan saat ini jujur tentang statusnya (berjalan, direncanakan, atau belum tersedia).

### Menambah entri jurnal proyek (beranda & `projects.html`)

Salin salah satu `<article class="journal-entry">` di dalam `.journal-list`, lalu:

- Atur `data-entry` dan `data-status` pada artikel. Nilai `data-status` harus sama dengan `data-filter` tombol filter yang relevan: `berjalan`, `direncanakan`, atau `selesai`.
- Jumlah pada tombol filter (`data-filter-count`) dan teks `data-filter-status` dihitung ulang otomatis oleh JavaScript saat halaman dimuat, jadi tidak perlu diedit manual.
- Pilih kelas status yang sesuai: `status--planned` (Direncanakan), `status--active` (Sedang berjalan), `status--experiment` (Eksperimen), `status--done` (Selesai).
- Jika menambah status baru, tambahkan tombol filter baru dengan `data-filter="nama-status"`; empty state `[data-filter-empty]` muncul otomatis saat filter tidak punya entri.

### Menambah catatan belajar (akordeon di beranda, `learning.html`, `knowledge.html`)

Salin satu `.accordion-item`, lalu:

- Beri `id` unik pada item (mis. `id="web"`) — id ini bisa ditautkan dari halaman lain (`learning.html#web`).
- Tombol `[data-accordion-trigger]` wajib punya `aria-controls="panel-xxx"` yang menunjuk id panel.
- Panel `.accordion-panel` wajib punya `id="panel-xxx"` yang cocok. Di HTML panel sengaja **tidak** diberi atribut `hidden`: tanpa JavaScript seluruh isi tetap terbaca, dan JavaScript yang melipatnya saat halaman dimuat.

### Menambah kategori dokumentasi (`knowledge.html`)

Salin satu `<li class="category-row">` di `.category-rows`. Ganti tag `<span class="tag">Belum tersedia</span>` dengan tautan nyata setelah materinya benar-benar ada.

### Menambah langkah timeline (beranda & `about.html`)

Setiap tahap terdiri dari satu tombol `role="tab"` (dengan `id`, `aria-controls`) di `.timeline-track` dan satu `<article role="tabpanel">` (dengan `id` pasangannya) di `.timeline-panels`. Atribut `data-step` pada panel mengisi angka besar dekoratif di latar panel. Penghitung (`01 / 04`) dan navigasi sebelumnya/berikutnya diperbarui otomatis untuk semua panel.

---

## Penjelasan singkat tiap file

### `css/styles.css`

Disusun dalam 20 bagian bernomor yang diberi komentar: token desain; reset & dasar; utilitas tata letak/kicker/section head/reveal; header & navigasi mobile; tombol & tautan; hero & tagline band; filosofi; bidang teknologi (bento); jurnal proyek/filter/status/empty state; akordeon; timeline interaktif; page head & CTA band; about (cerita, fakta, visi-misi, prinsip); daftar kategori & langkah; Join (grid, daftar, formulir & validasi); footer editorial; pelengkap komponen; animasi & `prefers-reduced-motion`; **Code Playground** (editor, gutter nomor baris, lapisan syntax highlighting `.editor-highlight` + kelas token `.tok-*`, tab bahasa, pratinjau, panel Console `.console-*`, mode perbesar, banner preset `.playground-preset`, dan bagian materi "Apa yang sedang kamu pelajari?"); **Web Basics** (hero, panduan singkat, toolbar pencarian, chip filter bahasa/tingkat, grup topik, `<details>` topik + TOC sticky, blok kode + tombol salin, penjelasan baris, hasil, kesalahan umum, latihan, navigasi prev/next, empty state, callout Learning `.learning-callout`, dan penyesuaian ponsel).

Sejak Fase 1, bagian header/navigasi juga memuat garis progres baca `.read-progress`, rail indeks beranda `.section-rail` (≥75em), transisi `visibility` overlay yang aman untuk fokus, penanda section `.section--rule::before`, aturan `html:not(.js)` untuk fallback tanpa-JS, serta panel Sinyal Lab `.lab-*` dan animasi hero/stagger yang semuanya tunduk pada `prefers-reduced-motion`.

Catatan navigasi: navigasi sekarang memuat **tujuh tautan** (Beranda, Tentang, Learning, Web Basics, Proyek, Knowledge, Playground). Di desktop menengah `56.25em–74.999em` (900–1199px) tautan dan jaraknya dirapatkan lewat media query agar muat satu baris bersama logo `.brand-logo` (tinggi 68–76px, lebar ±187–209px) dan tombol Join Us. Menu overlay mobile tetap dipakai di bawah `56.25em` (900px); logo mengecil ke tinggi 58–60px sehingga tetap muat di samping tombol menu hingga layar 320px.

Detail kecil yang perlu diketahui saat menyunting:

- Blok teal/ungu di belakang `.hero-em` dan `.type-stack .is-teal` adalah penanda identitas — jangan diganti menjadi bayangan/rounded card. Logo header memakai PNG transparan `assets/tajug-logo-header.png` dan logo footer memakai `assets/tajug-logo-footer.png`; jangan menambah bayangan, kartu, atau kotak latar di belakang logo footer.
- Hover teks memakai garis bawah semu (`::after`) dan "tirai" tombol `.btn::before`; `isolation: isolate` pada `.btn` diperlukan agar tirai berada di belakang teks.
- Topik bidang (`.discipline-topics`) hanya disembunyikan-lalu-muncul saat hover pada perangkat ber-pointer + layar desktop. Di layar sentuh topik selalu terlihat.
- Panel akordeon yang terbuka dianimasikan lewat `@keyframes accordion-in`; panel timeline lewat `panel-in`; entri hasil filter lewat `entry-in`.

### JavaScript (`js/`)

Semua skrip dimuat dengan `defer` dan hanya modul yang dibutuhkan halaman yang diunduh:

- **`js/config.js`** — `window.TDL_CONFIG` untuk kanal kontak dan tujuan formulir.
- **`js/main.js`** — inti bersama, satu IIFE (`"use strict"`) berisi sepuluh modul kecil yang dijalankan setelah DOM siap:
  1. **`initCurrentYear()`** — mengisi `[data-current-year]` dengan tahun berjalan.
  2. **`initHeaderScrollState()`** — menambah class `.is-scrolled` pada `[data-header]` setelah halaman digulir.
  3. **`initMobileNav()`** — tombol `[data-nav-toggle]` mengubah `aria-expanded` + label (`Menu` ↔ `Tutup`), panel `[data-nav]` diatur lewat `data-open`, dan `<html>` mendapat class `.nav-open` untuk mengunci scroll. Fokus pindah ke tautan menu pertama, `Tab`/`Shift+Tab` dijebak di dalam tombol menu + overlay, `#main` dan footer diberi `inert` + `aria-hidden="true"`. Menutup otomatis saat tautan diklik, `Escape` ditekan (fokus kembali ke tombol), klik di luar menu, atau layar melebar ke desktop; semua jalur menutup membersihkan `inert`/`aria-hidden`.
  4. **`initScrollReveal()`** — `[data-reveal]` dianimasikan dengan `IntersectionObserver` (sekali saja), anak `[data-stagger]` diberi `--stagger-index` (0–8), ditambah sapuan pengaman `requestAnimationFrame` saat scroll/resize. Jika `prefers-reduced-motion` aktif atau `IntersectionObserver` tidak ada, semua elemen langsung terlihat.
  5. **`initProjectFilters()`** — untuk setiap `[data-filter-root]`: menghitung jumlah entri per tombol `[data-filter]`, menampilkan/menyembunyikan `[data-entry]` berdasarkan `data-status` (bisa berisi beberapa status dipisah spasi), memperbarui `aria-pressed`, teks `[data-filter-status]`, dan menampilkan `[data-filter-empty]` bila hasil nol. Jika root punya `data-filter-sync="status"` (halaman Proyek), pilihan filter dibaca dari/ditulis ke `?status=...` memakai `pushState`/`replaceState`, dipertahankan saat reload dan Back/Forward lewat `popstate`.
  6. **`initAccordions()`** — setiap `[data-accordion]` melipat semua panel saat inisialisasi (di HTML panel dibiarkan terbuka agar tetap terbaca tanpa JS). Klik `[data-accordion-trigger]` membalik `aria-expanded`, class `.is-open`, dan atribut `hidden` panel. Item yang `id`-nya cocok dengan `location.hash` otomatis dibuka dan dicek ulang saat `hashchange`.
  7. **`initTimelines()`** — tab (`role="tab"`) dan panel (`role="tabpanel"`) dengan roving tabindex; mendukung klik, tombol panah, Home, dan End; semua tombol `[data-timeline-prev]`/`[data-timeline-next]` dan `[data-timeline-counter]` ikut diperbarui.
  8. **`initContactLinks()`** — membaca `window.TDL_CONFIG.contact`, mengisi `href`/teks `[data-contact-link]`, menyembunyikan `[data-contact-item]` yang kosong, dan menyembunyikan `[data-contact-fallback]` bila ada minimal satu kanal terisi.
  9. **`initLabPulse()`** — hanya aktif bila ada `[data-lab-pulse]` (hero beranda). Pada `pointerenter`, `focus`, dan `pointerdown` tiap `[data-lab-node]`, fungsi mengganti `data-active`, class `.is-active`, serta label + teks `[data-lab-copy-label]`/`[data-lab-copy-text]`. Node tetap tautan biasa sehingga klik, Enter, dan tanpa-JS berfungsi.
  10. **`initReadingProgress()`** — hanya aktif bila ada `[data-read-progress]` atau `[data-section-rail]`. Saat scroll/resize/hashchange (dibatasi satu `requestAnimationFrame`), fungsi menghitung progres baca (`transform: scaleX(...)`) pada beranda dan halaman editorial panjang; bila rail ada (beranda), fungsi menentukan section aktif dari tautan rail dan menandainya `aria-current="location"`.
- **`js/join.js`** — `initJoinForm()` (hanya `join.html`), validasi formulir tanpa backend (`novalidate` + validasi JS):
  - `name`: wajib, minimal 2 karakter.
  - `contact`: wajib, berupa surel valid atau nomor telepon/WhatsApp dengan 9–15 angka.
  - `interest`: wajib dipilih.
  - `message`: opsional, maksimal 600 karakter (penghitung `[data-char-count]`).
  - Error tampil inline di `[data-error-for="..."]`, field diberi `aria-invalid="true"` dan class `.has-error` pada pembungkusnya, fokus pindah ke field tidak valid pertama. Setelah error muncul, field divalidasi ulang saat diketik/diubah; `blur` pada field terisi juga memvalidasi.
  - Ringkasan `[data-form-message]` memakai `data-tone="warning|error|success"`. Saat valid dan ada email tujuan (`joinRecipientEmail` atau `contact.email`), `mailto:` dibuka dengan subjek dan isi pesan terisi.
- **`js/highlight.js`** — tokenizer & renderer syntax highlighting ringan untuk HTML, CSS, dan JavaScript (`window.TDLHighlight.render`). Dipakai bersama oleh Playground (highlight editor) dan Web Basics (blok kode). Semua token dirender lewat node teks/`textContent`, bukan `innerHTML`.
- **`js/playground.js`** — `initPlayground()` (hanya `playground.html`): tab editor HTML/CSS/JavaScript, gutter nomor baris, status posisi kursor, status "kode berubah", sinkronisasi scroll mirror/gutter, panel Console (`previewErrorGuard` di iframe + validasi `postMessage` di induk, tombol `Clear`), `Run`/`Reset`/`Ctrl+Enter`, mode perbesar pratinjau (`Escape` menutup dan mengembalikan fokus), perakitan dokumen `srcdoc` untuk iframe ber-sandbox, serta preset `?contoh=<slug>` dari `window.TDL_PLAYGROUND_EXAMPLES` (termasuk banner + tautan kembali dan perilaku `Reset`).
- **`js/web-basics.js`** — `initWebBasics()` (hanya `web-basics.html`): membaca state URL (`q`, `bahasa`, `level`) lalu menormalkannya, pencarian multi-kata atas `data-search` + id topik, filter bahasa/tingkat dengan `aria-pressed`, status + empty state/reset, penanda grup bahasa, tombol salin (`navigator.clipboard.writeText` + fallback `execCommand`, membersihkan `\u200B`, live region `[data-wb-live]`), `Escape` membersihkan pencarian, deep link hash topik/bagian (`hashchange`/`popstate`), buka `<details>` tujuan, gulir ke bawah header sticky, dan tombol prev/next yang hanya melompati topik terlihat.
- **`js/playground-examples.js`** — registry `window.TDL_PLAYGROUND_EXAMPLES` berisi 33 preset contoh untuk Playground dan tautan dari Web Basics.

Tanpa JavaScript, `<head>` tidak memasang class `.js`, sehingga `[data-reveal]` tidak disembunyikan, panel akordeon tetap terbuka (terlihat), dan `<noscript>` menampilkan navigasi sebagai baris tautan biasa; aturan `html:not(.js)` di CSS membuat header tidak menempel dan tautan navigasi fallback berwarna gelap yang kontras. Di Web Basics, topik `<details>` tetap bisa dibuka-tutup sendiri dan seluruh materi terbaca; pencarian, filter, tombol salin, dan navigasi prev/next membutuhkan JavaScript. Menu mobile, filter proyek, dan editor Playground juga membutuhkan JavaScript.
---

## Interaksi yang tersedia

| Interaksi | Lokasi | Cara kerja singkat |
|---|---|---|
| Smooth scroll ke anchor | Semua halaman | `scroll-behavior: smooth` (nonaktif jika pengguna memilih kurangi animasi) + `scroll-padding-top` agar judul tidak tertutup header |
| Header sticky + garis saat digulir | Semua halaman | `position: sticky` + class `.is-scrolled` |
| Menu overlay mobile | Semua halaman | `[data-nav-toggle]`, `[data-nav]`, `html.nav-open`; fokus ke tautan pertama, focus trap Tab/Shift+Tab, `inert` + `aria-hidden` pada `#main`/footer, Escape mengembalikan fokus, penanda "Sekarang" |
| Panel "Sinyal Lab" | Beranda (hero) | `[data-lab-pulse]` + 4 `[data-lab-node]` berupa tautan nyata; hover/fokus/pointerdown → `data-active`, jalur SVG aktif, teks `[data-lab-copy-label]`/`[data-lab-copy-text]` berganti |
| Progres baca + indeks bagian | Beranda & halaman editorial panjang | `[data-read-progress]` (`scaleX`) di bawah header untuk beranda, Tentang, Learning, Proyek, Knowledge, Web Basics; `[data-section-rail]` khusus beranda (≥1200px) berisi 6 anchor section, `aria-current="location"`, label saat hover/fokus |
| Scroll reveal + stagger | Semua halaman | `[data-reveal]` + IntersectionObserver + sapuan pengaman; `[data-stagger]` + `--stagger-index` untuk anak berurutan |
| Filter proyek + empty state | Beranda (`#jurnal`), `projects.html` | `[data-filter-root]`, `data-status`, `[data-filter-empty]`; di Proyek tersinkron URL `?status=berjalan|direncanakan|selesai` (reload + Back/Forward) |
| Akordeon belajar/knowledge | Beranda, `learning.html`, `knowledge.html` | `[data-accordion]`, `aria-expanded`, `hidden`, buka via hash |
| Timeline interaktif | Beranda (`#perjalanan`), `about.html` | `role="tab"`, keyboard, tombol prev/next, penghitung |
| Tautan kontak dinamis | Footer semua halaman, `join.html` | `js/config.js` → `initContactLinks()` |
| Validasi formulir minat | `join.html` | Inline error, `aria-invalid`, penghitung karakter, draf `mailto:` |
| Materi Web Basics: 33 topik × 9 bagian | `web-basics.html` | `<details class="wb-topic">` native, TOC 9 bagian, penjelasan baris, hasil, kesalahan, latihan |
| Pencarian, filter bahasa/tingkat, state URL | `web-basics.html` | `[data-wb-search]`, `[data-wb-language]`, `[data-wb-level]`, `[data-wb-reset]`, URL `?q=&bahasa=&level=` dinormalisasi |
| Salin kode | `web-basics.html` | Tombol `[data-wb-copy]` per blok; clipboard API + fallback `execCommand`; umpan balik `Tersalin`/`Gagal menyalin` + `[data-wb-live]` |
| Hash topik/bagian + prev/next | `web-basics.html` | `#<slug>`, `#<slug>-01…-09`, `hashchange`/`popstate`, buka `<details>` dan gulir ke bawah header; tombol `[data-wb-prev]`/`[data-wb-next]` |
| Editor kode 3 tab + nomor baris + syntax highlighting | `playground.html` | `[data-editor-tab]`, `[data-editor]`, gutter `[data-editor-gutter]`, mirror `[data-editor-highlight]` (tokenizer lokal, DOM aman, scroll tersinkron), posisi kursor |
| Run / Reset + `Ctrl/Cmd + Enter` | `playground.html` | Merakit dokumen `srcdoc` dari ketiga editor dan membersihkan Console; Reset memulihkan contoh aktif (`SAMPLE` atau preset) lalu menjalankannya |
| Preset Web Basics | `playground.html?contoh=<slug>`, `web-basics.html` | Registry `js/playground-examples.js`; isi editor + tab awal + run, banner `[data-playground-preset]`, tautan kembali `[data-playground-back]`; slug invalid kembali ke contoh awal |
| Live preview terisolasi | `playground.html` | `iframe[sandbox="allow-scripts"]` tanpa `allow-same-origin`; `previewErrorGuard()` menangkap error/output; `previewFormBridge()` meneruskan klik/Enter submit menjadi event `submit` yang bisa dibatalkan tanpa navigasi |
| Panel Console + `Clear` | `playground.html` | `previewErrorGuard()` di iframe mengirim `postMessage` tervalidasi; entri `.console-entry--log/info/warn/error` + `[data-console-output]`, indikator `[data-console-indicator]`, tombol `[data-console-clear]` |
| Perbesar pratinjau | `playground.html` | Class `.is-preview-expanded` + `html.playground-preview-open`; `Escape` menutup dan mengembalikan fokus |
| Hover/fokus/active micro-interaction | Kartu bidang, tombol, baris prinsip, filter, akordeon, timeline, tautan, footer | Transisi CSS (inversi warna, tirai tombol, panah bergeser, geser 1px saat ditekan) |

---

## Aksesibilitas & pengujian yang sudah dilakukan

- Satu `<h1>` per halaman, heading berjenjang, landmark (`header`, `nav`, `main`, `footer`, `section` dengan `aria-labelledby`).
- Tautan "Lewati ke konten utama" untuk pengguna keyboard; `:focus-visible` jelas (outline 2px, warna teal di latar gelap).
- Menu mobile: `aria-expanded`, `aria-controls`, label yang berubah saat dibuka, fokus awal ke tautan pertama, focus trap Tab/Shift+Tab, `inert` + `aria-hidden` pada konten belakang, Escape mengembalikan fokus, dan overlay langsung fokusable saat dibuka.
- Panel "Sinyal Lab": empat node adalah tautan asli dengan `aria-describedby` ke teks aktif; perubahan jalur SVG murni visual (`aria-hidden`). Rail indeks memakai `<nav aria-label="Indeks bagian beranda">` dan anchor nyata; di bawah 1200px disembunyikan dari tampilan dan fokus.
- Reduced motion: `prefers-reduced-motion: reduce` mematikan animasi hero, stagger, jalur lab, dan menu tanpa menunda konten (memakai `!important` agar mengalahkan spesifisitas `.is-visible > *`); progres baca dan rail tetap berfungsi.
- Tanpa JavaScript: `html:not(.js)` menjaga kontras tautan navigasi fallback dan membuat header statis sehingga tidak menutupi konten; panel Sinyal Lab tetap menampilkan salinan HTML dan tautan nyata.
- Akordeon: `aria-expanded` + `aria-controls`; judul tetap bisa dibaca tanpa JS.
- Timeline: pola tab ARIA dengan roving tabindex dan navigasi keyboard (panah, Home, End).
- Filter: tombol asli dengan `aria-pressed`; perubahan hasil diumumkan lewat `aria-live="polite"`.
- Formulir: setiap error terhubung ke field lewat `aria-describedby`, ringkasan lewat `role="status" aria-live="polite"`.
- Playground: tab `role="tab"` + `aria-selected` + roving tabindex + panel `role="tabpanel"`; tombol `Run`/`Reset`/`Perbesar`/`Clear` adalah `<button>` asli dengan tinggi sentuh ≥44px; lapisan highlight `aria-hidden="true"` dan `pointer-events: none` sehingga textarea asli tetap menjadi kontrol yang dioperasikan; perubahan status pratinjau diumumkan lewat `role="status" aria-live="polite"`; area Console memakai `role="log" aria-live="polite" aria-relevant="additions"` dan dapat difokuskan untuk digulir dengan keyboard; `Escape` menutup pratinjau layar penuh dan mengembalikan fokus; teks `aria-label` tombol perbesar berubah sesuai keadaan.
- Animasi menghormati `prefers-reduced-motion`; nama/atribut dekoratif memakai `aria-hidden`.
- Web Basics: `<details>/<summary>` native (materi tetap terbaca tanpa JS), pencarian berlabel, tombol filter `aria-pressed`, status hasil `role="status"`/`aria-live`, tombol salin dengan `aria-label` yang berubah, daftar isi `<nav aria-label>`, dan fokus yang jelas pada kontrol.
- Diuji dengan Chromium headless via CDP — **8 halaman × 11 lebar** (360, 390, 768, 900, 1023, 1024, 1100, 1200, 1280, 1366, 1440 px): tidak ada overflow horizontal, tidak ada error konsol, seluruh tautan internal valid. Tujuh tautan navigasi konsisten (urutan, nomor 01–07, teks, `aria-current`), tidak pernah bertabrakan dengan logo/CTA dan tetap satu baris pada 900–1440 px. Menu mobile (buka, Escape + fokus kembali, klik luar) bekerja di kedelapan halaman.
- Web Basics diuji khusus: 33 topik (8 HTML, 13 CSS, 12 JS; 20 Pemula, 11 Menengah, 2 Lanjutan), id unik, 9 bagian berurutan, TOC cocok, 33 kunci registry, 66 tautan Playground; state URL (`q`/`bahasa`/`level`) dan fallback parameter tidak valid, pencarian multi-kata, filter, empty state + reset, `Escape`, buka `<details>` native, `hashchange`/`popstate`, deep link ke topik dan bagian, prev/next hanya pada topik terlihat, serta fokus. Tombol salin diuji dengan klik mouse nyata (bukan `.click()`): jalur clipboard API dan fallback menghasilkan teks identik tanpa `\u200B`, dengan umpan balik tombol + live region.
- Diuji interaktif lintas situs: filter proyek (termasuk kondisi kosong), akordeon + buka via hash, timeline (klik, prev/next, keyboard), menu mobile, formulir Join (kosong, sebagian, valid, kontak kosong vs terisi), callout Web Basics di `learning.html`.
- **Fase 1** diuji via Chromium CDP: **122/122** pemeriksaan tata letak pada 11 viewport (320, 360, 390, 414, 768, 900, 1024, 1200, 1366, 1440 px + landscape 844×390) dan **81/81** pemeriksaan interaksi. Cakupan: tanpa overflow horizontal; panel Sinyal Lab tidak menumpuk judul/CTA/kartu indeks dan tiap node ≥44px; hover, fokus keyboard, Enter, dan klik node mengganti salinan, menyorot jalur SVG, serta membuka topik Web Basics (`#html-struktur-dasar` terbuka) atau Playground; 14 elemen reveal + 3 grup stagger muncul berurutan dan sapuan pengaman bekerja saat lompat ke bawah; garis progres bergerak 0→1 dan rail mengikuti keenam section; klik rail mendarat di bawah header sticky; menu mobile membuka dengan fokus + inert, siklus Tab/Shift+Tab, Escape mengembalikan fokus, klik tautan menutup tanpa state macet, resize ke desktop mereset menu, dan penanda "Sekarang" muncul di halaman lain; reduced-motion menampilkan seluruh konten seketika; tanpa-JS terbaca tanpa overflow di 390 dan 1366; hover/active CTA, kartu bidang, filter, dan tombol timeline terverifikasi; hanya 4 request lokal tanpa pihak ketiga; 0 error konsol.
- **Regresi logo kit sebelumnya:** **133/133** pemeriksaan lulus untuk identitas sementara sebelum pembaruan logo baru (favicon dan `alt`/`aria-label` tetap, tanpa overflow/tumpang tindih, menu mobile dan header tanpa-JS tetap rapi); kini digantikan oleh audit identitas visual baru di atas.
- **Fase 2** diuji via Chromium CDP: **79/79** pemeriksaan lulus — pemuatan modul JS per halaman (beranda tanpa `join.js`/`playground.js`/`web-basics.js`), 0 error konsol, garis progres 0→tengah→1 di enam halaman editorial pada desktop dan ponsel, rail tetap hanya beranda, filter Proyek membaca/menulis `?status=` (reload, nilai tidak valid, parameter lain tetap, Back/Forward, empty state), serta smoke test `join.js`, `playground.js`, `highlight.js`, dan `web-basics.js` setelah pemisahan. Regresi: Fase 1 **122/122** tata letak + **81/81** interaksi, Web Basics lintas halaman lulus, Playground **109/109** + **28/28**.
- **Identitas visual baru** diuji via Chromium CDP: **1532/1532** pemeriksaan lulus — seluruh delapan halaman × 10 viewport (320–1440px) memuat `tajug-logo-header.png` (840×305) dan `tajug-logo-footer.png` (1120×406) dengan rasi tak berubah, ukuran identik antarhalaman, tanpa kotak latar di footer, tanpa tumpang tindih logo/nav/tombol, tanpa overflow horizontal, tanpa error konsol/jaringan, `aria-current` tetap sesuai halaman, wordmark lama `TAJUG.DL` hilang dari header/footer, favicon tetap `assets/favicon.svg`, serta seluruh tautan/konten footer utuh. Regresi: Fase 1 **122/122** tata letak + **81/81** interaksi, Fase 2 **79/79**, Web Basics lintas halaman lulus, Playground **109/109** + **28/28**, dan fallback tanpa-JS tetap rapi.
- Regresi bersama setelah perubahan Fase 1: delapan halaman × 11 lebar + tujuh tautan navigasi + menu mobile + seluruh tautan internal (`wb-pages-test`) lulus; Playground **109/109** + **28/28** lulus; Web Basics interaktif dan salin-kode (klik mouse nyata + clipboard API + fallback) lulus. Dua selisih pada skrip uji lama sudah ditelusuri sebagai artefak tes (fokus dokumen headless dan kapitalisasi teks "Gagal" pada live region), bukan regresi produk.
- Playground diuji khusus (rangkaian pemeriksaan otomatis via Chromium CDP): contoh awal bawaan merender `<h1>` teal dan teks yang diubah JavaScript; highlight HTML/CSS/JS muncul dengan token berbeda warna dan berubah saat mengetik/menghapus; teks highlight selalu identik dengan isi editor meski berisi `<`, `>`, kutip, `&`, `</script>`, atau `<img onerror>` dan tidak menyuntikkan elemen; scroll highlight + gutter sinkron dengan textarea hingga ujung; Console menampilkan `log/info/warn/error`, objek/array/Error/Map/Set/nilai khusus, error runtime (termasuk sintaks) dan `unhandledrejection`, lalu `Clear` mengosongkan; `Run`/`Ctrl+Enter` membersihkan keluaran lama dan menjalankan kode terbaru; `Reset` memulihkan contoh; pesan palsu dari halaman induk maupun iframe lain ditolak, begitu pula payload tidak valid; tab dapat dipindah lewat klik dan keyboard; perbesar pratinjau memenuhi viewport, Console tetap terlihat dan dapat digulir, `Escape` dari dalam iframe maupun halaman menutupnya; halaman serta menu mobile tetap rapi tanpa overflow horizontal di 360/390/768/1366. Regresi Playground lulus **109/109** pemeriksaan.
- Preset Web Basics diuji untuk seluruh 33 slug: tab awal benar, isi ketiga editor sama dengan registry, banner + judul + tautan kembali tampil, `srcdoc` termuat, seluruh 33 pratinjau menghasilkan body tidak kosong tanpa error Console. Empat preset interaktif (`js-async`, `js-event-listener`, `js-validasi-form`, `js-manipulasi-html`) diuji lewat DOM iframe: status memuat → berhasil, input + klik, validasi form, dan pembuatan item DOM aman. `Reset` memulihkan kode + tab preset lalu menjalankan ulang; tujuh variasi slug tidak valid kembali ke contoh bawaan; tautan kembali membuka topik asal di `web-basics.html#<slug>` dan menggulir tepat di bawah header sticky.

## Catatan pengembangan

- Tidak ada dependensi eksternal, font eksternal, atau pelacak.
- Untuk kontak, `contact.whatsapp` diisi langsung berupa URL `https://wa.me/...` di `js/config.js`; `contact.instagram` berupa URL profil.
- Jika nanti memerlukan backend (misalnya penyimpanan pesan), ganti blok pembuatan `mailto:` di `initJoinForm()` dengan `fetch()` ke endpoint tanpa mengubah struktur HTML.
- Playground sengaja tidak menyimpan kode pengguna dan tidak mengirimkannya ke mana pun; jangan tambahkan `allow-same-origin` ke `sandbox` iframe karena itu akan menghapus isolasi antara kode pengguna dan halaman utama. Jangan pula menambahkan `allow-forms` hanya demi submit form: `previewFormBridge()` sudah menyediakan event `submit` yang aman tanpa navigasi. Jika suatu saat ingin menyimpan kode, gunakan `localStorage` dengan tombol eksplisit, bukan eksekusi di dokumen utama.
- Saat mengubah `previewErrorGuard()` atau `previewFormBridge()`, ingat kedua fungsi disisipkan ke iframe lewat `toString()`: kodenya harus mandiri (tidak boleh merujuk variabel halaman induk) dan tidak boleh memuat literal `</script>`. Jangan pernah merender teks dari `postMessage` atau editor dengan `innerHTML`; pertahankan pemeriksaan `event.source === previewFrame.contentWindow` dan validasi bentuk data di halaman induk. `previewFormBridge()` hanya menangani klik tombol submit dan Enter di input, mengikuti `novalidate`/validasi bawaan, dan tidak pernah mengirim data ke jaringan.
- Preset Playground hanya berasal dari registry `window.TDL_PLAYGROUND_EXAMPLES` di `js/playground-examples.js`; parameter `?contoh=` tidak boleh dipakai untuk mengeksekusi kode arbitrer. Saat menambah topik Web Basics yang memiliki preset, samakan `slug` dengan kunci registry dan `back: "web-basics.html#<slug>"`.
- Font yang terlihat bergantung pada perangkat: di perangkat yang tidak memiliki Helvetica/Palatino, tumpukan font akan memakai fallback Arial/Georgia yang setara; editor memakai tumpukan monospace sistem (SFMono/Cascadia/Roboto Mono/Consolas/monospace).
