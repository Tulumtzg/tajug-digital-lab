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
- **Penanda identitas:** wordmark `TAJUG.DL` (blok `.DL` disorot teal), kicker monospace bernomor (`■ 01 / Filosofi`), indeks kartu hero, dan wordmark raksasa di footer.
- **Mobile-first:** gaya dasar untuk ponsel, lalu `@media (min-width: 40em)` (tablet) dan `@media (min-width: 56.25em)` (desktop).

---

## Struktur file

```
tajug-digital-lab/
├── index.html        # Beranda: hero editorial, tagline band, filosofi, bidang (bento), jurnal proyek (filter), learning journal (akordeon), timeline, CTA
├── about.html        # Tentang: cerita + dropcap, fakta, visi & misi, prinsip (baris hover-invert), timeline
├── learning.html     # Learning: enam bidang belajar yang bisa dibuka-tutup (akordeon) + pendekatan
├── projects.html     # Proyek: legenda status, jurnal yang bisa difilter (termasuk empty state jujur)
├── knowledge.html    # Knowledge: jurnal belajar (akordeon), empat kategori dokumentasi, prinsip penulisan
├── join.html         # Join Us: siapa yang bisa bergabung, kanal kontak, formulir dengan validasi inline
├── playground.html   # Code Playground: editor HTML/CSS/JavaScript, live preview iframe, materi "Apa yang sedang kamu pelajari?"
├── css/
│   └── styles.css    # Seluruh tampilan, dikelompokkan per bagian bernomor
├── js/
│   ├── config.js     # Konfigurasi kontak & tujuan formulir (tempat edit utama)
│   └── main.js       # Semua interaksi (lihat penjelasan di bawah)
├── assets/
│   └── favicon.svg   # Ikon monogram TDL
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

## Code Playground (`playground.html`)

Halaman ke-06 di navigasi: ruang eksperimen untuk menulis HTML, CSS, dan JavaScript lalu melihat hasilnya langsung di browser.

### Isi halaman

- **Editor tiga tab + syntax highlighting** — HTML, CSS, JavaScript — masing-masing berupa `<textarea>` monospace dengan nomor baris, status posisi kursor (`Baris x, Kolom y`), dan `Tab` HTML yang alami. Teks tidak membungkus baris (`wrap="off"`) agar kode panjang bisa digulir horizontal tanpa merusak tata letak. Di belakang textarea ada lapisan `<pre><code class="editor-highlight">` yang diwarnai per token (komentar, tag/atribut, selector/properti, kata kunci, string, angka, regex, dan sebagainya) dan diperbarui setiap kali mengetik, menghapus, atau menekan `Reset`.
- **Tombol Run & Reset** — `Run` menggabungkan isi ketiga editor menjadi satu dokumen lalu memuatnya ke iframe pratinjau; `Reset` mengembalikan ketiga editor ke contoh awal dan langsung menjalankannya. `Ctrl/Cmd + Enter` di dalam editor juga menjalankan kode.
- **Contoh awal:**
  - HTML: `<h1>Halo Dunia</h1><p>Aku sedang belajar membuat website.</p>`
  - CSS: `h1 { color: teal; }`
  - JavaScript: `document.querySelector('h1').textContent = 'Aku berhasil menjalankan JavaScript!';`
- **Live Preview** — iframe dengan `sandbox="allow-scripts"` (tanpa `allow-same-origin`) dan `referrerpolicy="no-referrer"`. Tombol **Perbesar** membuka pratinjau layar penuh; tombol yang sama berubah menjadi **Perkecil**, dan `Escape` menutupnya lalu mengembalikan fokus ke tombol. `Escape` tetap bekerja saat fokus berada di dalam iframe (iframe mengirim `postMessage` ke halaman induk), dan selama mode penuh fokus dijaga agar tidak keluar dari panel pratinjau.
- **Panel Console** — berada di bawah Live Preview dan menyatu dengan gaya gelap editor. Menampilkan `console.log`, `console.info`, `console.warn`, `console.error`, error runtime, dan `unhandledrejection` dari kode pengguna; setiap entri memuat jenis (`LOG`/`INFO`/`WARN`/`ERROR`), waktu (`HH:MM:SS`), dan isi yang diserialisasi dengan aman (string, angka, boolean, `null`/`undefined`, array, objek, `Error`, `Map`/`Set`, `Date`, fungsi, simbol, objek melingkar — bukan `[object Object]`). Tombol **Clear** mengosongkan keluaran, indikator status menunjukkan keadaan (`idle`/`running`/`active`/`warn`/error) beserta jumlah pesan, area keluaran menggulir sendiri, dan `Run`/`Reset` selalu membersihkan keluaran lama sebelum menjalankan kode terbaru.
- **Status pratinjau** — memberi tahu saat contoh awal dijalankan, saat kode diubah tetapi belum dijalankan (pratinjau tidak otomatis berubah), dan setelah `Run` ditekan. Jadi pratinjau hanya diperbarui saat diminta, bukan setiap ketikan.
- **Bagian "Apa yang sedang kamu pelajari?"** — di bawah editor: peran HTML (struktur), CSS (tampilan), JavaScript (perilaku), alur bagaimana ketiganya bekerja bersama, dan tiga latihan kecil. Bagian ini bisa dikembangkan menjadi materi bertahap tanpa menyentuh JavaScript editor: cukup edit markup di `playground.html` dan gayanya di bagian 19 `css/styles.css`.

### Cara kerja dan keamanan

1. `initPlayground()` di `js/main.js` membaca nilai ketiga `<textarea>` saat `Run`/`Reset`/`Ctrl+Enter`. **Kode pengguna tidak pernah dieksekusi di dokumen utama**; halaman induk hanya menampilkan teks.
2. **Syntax highlighting** murni tampilan: `pgTokenizeHtml()`, `pgTokenizeCss()`, dan `pgTokenizeJs()` memecah teks menjadi token, lalu `pgRenderHighlight()` menyusun simpul teks dan `<span class="tok-...">` memakai API DOM (`createElement`, `textContent`, `createTextNode`) — tanpa `innerHTML`, `eval`, atau CDN. Karena itu karakter `<`, `>`, kutip, `&`, dan bahkan `</script>` di editor selalu tampil sebagai teks aman dan tidak pernah menjadi elemen. Lapisan mirror memakai font, padding, `line-height`, dan `tab-size` yang sama dengan textarea; posisi scroll mirror dan gutter disinkronkan dari textarea, sementara nomor baris dihitung ulang di JavaScript.
3. Dokumen pratinjau dirakit sebagai string lalu dipasang ke `iframe.srcdoc`: `<!DOCTYPE html>` + `<head>` charset/viewport + skrip penjaga + `<style>` berisi CSS + `<body>` berisi HTML + `<script>` berisi JavaScript. Skrip penjaga ditanam dari fungsi `previewErrorGuard()` (`previewErrorGuard.toString()`), bukan dari HTML pengguna.
4. Setiap kemunculan `</script` di JavaScript dan `</style` di CSS di-escape (`<\/script`, `<\/style`) agar kode pengguna tidak bisa "keluar" dari bloknya dan merusak susunan dokumen.
5. Iframe hanya diberi `sandbox="allow-scripts"`. Karena `allow-same-origin` tidak diberikan, iframe berjalan dengan origin opaque: tidak bisa membaca DOM, cookie, atau penyimpanan halaman utama. Sebaliknya halaman utama juga tidak bisa menyentuh isi iframe. Pesan dan kode tidak pernah dikirim ke server (tidak ada `fetch`/XHR).
6. **Console guard** di dalam iframe membungkus `console.log/info/warn/error` tanpa membuang fungsi aslinya: setiap panggilan diserialisasi, dikirim ke halaman induk, lalu diteruskan ke `console` asli. Guard juga menangkap `error` runtime (termasuk error sintaks) dan `unhandledrejection`; pesan kesalahan tetap ditampilkan sebagai bilah merah di bagian bawah pratinjau. Pesan dikirim dengan `parent.postMessage({ type: 'tdl-playground-console', level, text, time }, '*')` dan dipotong maksimal 6.000 karakter.
7. Halaman induk memakai satu listener `window.message`. Untuk pesan Console, sumber wajib `event.source === previewFrame.contentWindow`; data wajib objek biasa dengan `type === 'tdl-playground-console'`, `level` salah satu dari `log`/`info`/`warn`/`error`, `text` berupa string, dan `time` (bila ada) angka terhingga. Pesan dari iframe lain, dari halaman induk sendiri, atau berstruktur salah diabaikan. Teks entri dirender lewat `textContent` (bukan `innerHTML`), dibatasi 8.000 karakter, dan hanya 200 entri terbaru yang disimpan di DOM. Pesan `Escape` dari iframe hanya diterima saat pratinjau diperbesar dan tetap harus berasal dari iframe pratinjau.
8. `Clear` mengosongkan area keluaran dan mereset indikator; `Run`, `Reset`, dan `Ctrl/Cmd + Enter` memanggil `runPreview()` yang selalu membersihkan Console sebelum memuat `srcdoc` baru, sehingga keluaran lama tidak tercampur dengan hasil kode terbaru.
9. Tab memakai pola ARIA `tablist`/`tab`/`tabpanel` dengan roving tabindex: klik, panah kiri/kanan/atas/bawah (berputar), `Home`, dan `End`.

### Mengubah contoh awal

Edit objek `SAMPLE` di dalam `initPlayground()` (`js/main.js`) dan samakan nilai awal ketiga `<textarea>` di `playground.html`. Jika ingin menambah bahasa atau tab baru, tambahkan tombol `[data-editor-tab]`, panel `[data-editor-panel]`, textarea `[data-editor]`, dan gutter `[data-editor-gutter]` dengan kunci yang sama, lalu daftarkan kuncinya di `initPlayground()`.

### Keterbatasan yang disengaja

- Tidak ada penyimpanan kode di browser (tanpa `localStorage`) dan tidak ada berbagi lewat URL — memuat ulang halaman mengembalikan contoh awal.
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

Disusun dalam 19 bagian bernomor yang diberi komentar: token desain; reset & dasar; utilitas tata letak/kicker/section head/reveal; header & navigasi mobile; tombol & tautan; hero & tagline band; filosofi; bidang teknologi (bento); jurnal proyek/filter/status/empty state; akordeon; timeline interaktif; page head & CTA band; about (cerita, fakta, visi-misi, prinsip); daftar kategori & langkah; Join (grid, daftar, formulir & validasi); footer editorial; pelengkap komponen; animasi & `prefers-reduced-motion`; **Code Playground** (editor, gutter nomor baris, lapisan syntax highlighting `.editor-highlight` + kelas token `.tok-*`, tab bahasa, pratinjau, panel Console `.console-*`, mode perbesar, dan bagian materi "Apa yang sedang kamu pelajari?").

Catatan navigasi: `.brand-meta` (teks "Learn. Experiment. Create." di header) baru tampil mulai `64em` (1024px) agar enam tautan navigasi tetap muat tanpa bertabrakan pada lebar 900–1023px. Menu overlay mobile tetap dipakai di bawah `56.25em` (900px).

Detail kecil yang perlu diketahui saat menyunting:

- Blok teal/ungu di belakang `.brand-dl`, `.hero-em`, dan `.type-stack .is-teal` adalah penanda identitas — jangan diganti menjadi bayangan/rounded card.
- Hover teks memakai garis bawah semu (`::after`) dan "tirai" tombol `.btn::before`; `isolation: isolate` pada `.btn` diperlukan agar tirai berada di belakang teks.
- Topik bidang (`.discipline-topics`) hanya disembunyikan-lalu-muncul saat hover pada perangkat ber-pointer + layar desktop. Di layar sentuh topik selalu terlihat.
- Panel akordeon yang terbuka dianimasikan lewat `@keyframes accordion-in`; panel timeline lewat `panel-in`; entri hasil filter lewat `entry-in`.

### `js/main.js`

Satu IIFE (`"use strict"`) berisi sepuluh modul kecil yang dijalankan setelah DOM siap:

1. **`initCurrentYear()`** — mengisi `[data-current-year]` dengan tahun berjalan.
2. **`initHeaderScrollState()`** — menambah class `.is-scrolled` pada `[data-header]` setelah halaman digulir, memunculkan garis bawah header.
3. **`initMobileNav()`** — tombol `[data-nav-toggle]` mengubah `aria-expanded` + label (`Menu` ↔ `Tutup`), panel `[data-nav]` diatur lewat `data-open`, dan `<html>` mendapat class `.nav-open` untuk mengunci scroll. Menutup otomatis saat tautan diklik, tombol Escape ditekan (fokus kembali ke tombol), klik di luar menu, atau saat layar melebar ke desktop.
4. **`initScrollReveal()`** — `[data-reveal]` dianimasikan dengan `IntersectionObserver` (sekali saja, lalu `unobserve`). Ditambah "sapuan pengaman" `requestAnimationFrame` saat scroll/resize agar elemen yang terlewat karena lompatan gulir jauh tetap tampil. Jika `prefers-reduced-motion` aktif atau `IntersectionObserver` tidak ada, semua elemen langsung terlihat.
5. **`initProjectFilters()`** — untuk setiap `[data-filter-root]`: menghitung jumlah entri per tombol `[data-filter]`, menampilkan/menyembunyikan `[data-entry]` berdasarkan `data-status` (bisa berisi beberapa status dipisah spasi), memperbarui `aria-pressed`, teks `[data-filter-status]`, dan menampilkan `[data-filter-empty]` bila hasil nol.
6. **`initAccordions()`** — setiap `[data-accordion]` melipat semua panel saat inisialisasi (panel di HTML dibiarkan terbuka agar tetap terbaca tanpa JS). Klik `[data-accordion-trigger]` membalik `aria-expanded`, class `.is-open`, dan atribut `hidden` panel. Item yang `id`-nya cocok dengan `location.hash` otomatis dibuka, dan dicek ulang saat `hashchange` (dipakai oleh tautan `learning.html#web` dari kartu bidang di beranda).
7. **`initTimelines()`** — tab (`role="tab"`) dan panel (`role="tabpanel"`) dengan roving tabindex. Mendukung klik, tombol panah kiri/kanan/atas/bawah (berputar), Home, dan End; semua tombol `[data-timeline-prev]`/`[data-timeline-next]` di tiap panel dan semua `[data-timeline-counter]` ikut diperbarui. Di layar kecil tab aktif digulir ke area terlihat.
8. **`initContactLinks()`** — membaca `window.TDL_CONFIG.contact`, mengisi `href`/teks `[data-contact-link]` sesuai kanal, menyembunyikan `[data-contact-item]` yang kosong, dan menyembunyikan `[data-contact-fallback]` bila ada minimal satu kanal terisi.
9. **`initJoinForm()`** — validasi formulir tanpa backend (`novalidate` + validasi JS):
   - `name`: wajib, minimal 2 karakter.
   - `contact`: wajib, berupa surel valid atau nomor telepon/WhatsApp dengan 9–15 angka.
   - `interest`: wajib dipilih.
   - `message`: opsional, maksimal 600 karakter (ada penghitung `[data-char-count]`).
   - Error ditampilkan inline di `[data-error-for="..."]`, field diberi `aria-invalid="true"` dan class `.has-error` pada pembungkusnya, dan fokus dipindah ke field tidak valid pertama.
   - Setelah error muncul, field divalidasi ulang saat diketik/diubah; `blur` pada field terisi juga memvalidasi.
   - Ringkasan `[data-form-message]` memakai `data-tone="warning|error|success"`.
   - Saat valid dan ada email tujuan (`joinRecipientEmail` atau `contact.email`), `mailto:` dibuka dengan subjek dan isi pesan yang sudah terisi.
10. **`initPlayground()`** — hanya aktif bila ada `[data-playground]` (halaman Playground). Mengelola tab HTML/CSS/JavaScript (klik + keyboard panah/Home/End), gutter nomor baris, status posisi kursor, status "kode berubah" saat editor disunting, syntax highlighting mirror (`pgTokenizeHtml/Css/Js` + `pgRenderHighlight`), sinkronisasi scroll mirror/gutter, panel Console (`previewErrorGuard` di iframe + validasi `postMessage` di induk, tombol `Clear`), `Run`/`Reset`/`Ctrl+Enter`, tombol perbesar pratinjau (`Escape` menutup dan mengembalikan fokus), serta perakitan dokumen `srcdoc` untuk iframe ber-sandbox. Detail keamanan dan keterbatasannya ada di bagian **Code Playground** di atas.

Tanpa JavaScript, `<head>` tidak memasang class `.js`, sehingga `[data-reveal]` tidak disembunyikan, panel akordeon tetap terbuka (terlihat), dan `<noscript>` menampilkan navigasi sebagai baris tautan biasa. Menu mobile, filter, dan editor Playground tentu membutuhkan JavaScript.

---

## Interaksi yang tersedia

| Interaksi | Lokasi | Cara kerja singkat |
|---|---|---|
| Smooth scroll ke anchor | Semua halaman | `scroll-behavior: smooth` (nonaktif jika pengguna memilih kurangi animasi) + `scroll-padding-top` agar judul tidak tertutup header |
| Header sticky + garis saat digulir | Semua halaman | `position: sticky` + class `.is-scrolled` |
| Menu overlay mobile | Semua halaman | `[data-nav-toggle]`, `[data-nav]`, `html.nav-open` |
| Scroll reveal | Semua halaman | `[data-reveal]` + IntersectionObserver + sapuan pengaman |
| Filter proyek + empty state | Beranda (`#jurnal`), `projects.html` | `[data-filter-root]`, `data-status`, `[data-filter-empty]` |
| Akordeon belajar/knowledge | Beranda, `learning.html`, `knowledge.html` | `[data-accordion]`, `aria-expanded`, `hidden`, buka via hash |
| Timeline interaktif | Beranda (`#perjalanan`), `about.html` | `role="tab"`, keyboard, tombol prev/next, penghitung |
| Tautan kontak dinamis | Footer semua halaman, `join.html` | `js/config.js` → `initContactLinks()` |
| Validasi formulir minat | `join.html` | Inline error, `aria-invalid`, penghitung karakter, draf `mailto:` |
| Editor kode 3 tab + nomor baris + syntax highlighting | `playground.html` | `[data-editor-tab]`, `[data-editor]`, gutter `[data-editor-gutter]`, mirror `[data-editor-highlight]` (tokenizer lokal, DOM aman, scroll tersinkron), posisi kursor |
| Run / Reset + `Ctrl/Cmd + Enter` | `playground.html` | Merakit dokumen `srcdoc` dari ketiga editor dan membersihkan Console; Reset memulihkan `SAMPLE` lalu menjalankannya |
| Live preview terisolasi | `playground.html` | `iframe[sandbox="allow-scripts"]` tanpa `allow-same-origin`; error JS pengguna tampil di dalam iframe dan di Console |
| Panel Console + `Clear` | `playground.html` | `previewErrorGuard()` di iframe mengirim `postMessage` tervalidasi; entri `.console-entry--log/info/warn/error` + `[data-console-output]`, indikator `[data-console-indicator]`, tombol `[data-console-clear]` |
| Perbesar pratinjau | `playground.html` | Class `.is-preview-expanded` + `html.playground-preview-open`; `Escape` menutup dan mengembalikan fokus |
| Hover micro-interaction | Kartu bidang, tombol, baris prinsip, tautan | Transisi CSS (inversi warna, tirai tombol, panah bergeser) |

---

## Aksesibilitas & pengujian yang sudah dilakukan

- Satu `<h1>` per halaman, heading berjenjang, landmark (`header`, `nav`, `main`, `footer`, `section` dengan `aria-labelledby`).
- Tautan "Lewati ke konten utama" untuk pengguna keyboard; `:focus-visible` jelas (outline 2px, warna teal di latar gelap).
- Menu mobile: `aria-expanded`, `aria-controls`, label yang berubah saat dibuka, Escape mengembalikan fokus.
- Akordeon: `aria-expanded` + `aria-controls`; judul tetap bisa dibaca tanpa JS.
- Timeline: pola tab ARIA dengan roving tabindex dan navigasi keyboard (panah, Home, End).
- Filter: tombol asli dengan `aria-pressed`; perubahan hasil diumumkan lewat `aria-live="polite"`.
- Formulir: setiap error terhubung ke field lewat `aria-describedby`, ringkasan lewat `role="status" aria-live="polite"`.
- Playground: tab `role="tab"` + `aria-selected` + roving tabindex + panel `role="tabpanel"`; tombol `Run`/`Reset`/`Perbesar`/`Clear` adalah `<button>` asli dengan tinggi sentuh ≥44px; lapisan highlight `aria-hidden="true"` dan `pointer-events: none` sehingga textarea asli tetap menjadi kontrol yang dioperasikan; perubahan status pratinjau diumumkan lewat `role="status" aria-live="polite"`; area Console memakai `role="log" aria-live="polite" aria-relevant="additions"` dan dapat difokuskan untuk digulir dengan keyboard; `Escape` menutup pratinjau layar penuh dan mengembalikan fokus; teks `aria-label` tombol perbesar berubah sesuai keadaan.
- Animasi menghormati `prefers-reduced-motion`; nama/atribut dekoratif memakai `aria-hidden`.
- Diuji dengan Chromium headless via CDP pada lebar 360, 390, 768, dan 1366 px: tidak ada overflow horizontal halaman, tidak ada error konsol dari kode situs, seluruh tautan internal valid. Header dengan enam tautan juga diuji pada 880–1440 px (mulai 900px desktop, 1024px menampilkan `.brand-meta`).
- Diuji interaktif: filter (termasuk kondisi kosong), akordeon + buka via hash, timeline (klik, prev/next, keyboard), menu mobile (buka/tutup, Escape, klik luar, resize), formulir (kosong, sebagian, valid, kontak kosong vs terisi).
- Playground diuji khusus (rangkaian pemeriksaan otomatis via Chromium CDP): contoh awal merender `<h1>` teal dan teks yang diubah JavaScript; highlight HTML/CSS/JS muncul dengan token berbeda warna dan berubah saat mengetik/menghapus; teks highlight selalu identik dengan isi editor meski berisi `<`, `>`, kutip, `&`, `</script>`, atau `<img onerror>` dan tidak menyuntikkan elemen; scroll highlight + gutter sinkron dengan textarea hingga ujung; Console menampilkan `log/info/warn/error`, objek/array/Error/Map/Set/nilai khusus, error runtime (termasuk sintaks) dan `unhandledrejection`, lalu `Clear` mengosongkan; `Run`/`Ctrl+Enter` membersihkan keluaran lama dan menjalankan kode terbaru; `Reset` memulihkan contoh; pesan palsu dari halaman induk maupun iframe lain ditolak, begitu pula payload tidak valid; tab dapat dipindah lewat klik dan keyboard; perbesar pratinjau memenuhi viewport, Console tetap terlihat dan dapat digulir, `Escape` dari dalam iframe maupun halaman menutupnya; halaman serta menu mobile tetap rapi tanpa overflow horizontal di 360/390/768/1366.

## Catatan pengembangan

- Tidak ada dependensi eksternal, font eksternal, atau pelacak.
- Untuk kontak, `contact.whatsapp` diisi langsung berupa URL `https://wa.me/...` di `js/config.js`; `contact.instagram` berupa URL profil.
- Jika nanti memerlukan backend (misalnya penyimpanan pesan), ganti blok pembuatan `mailto:` di `initJoinForm()` dengan `fetch()` ke endpoint tanpa mengubah struktur HTML.
- Playground sengaja tidak menyimpan kode pengguna dan tidak mengirimkannya ke mana pun; jangan tambahkan `allow-same-origin` ke `sandbox` iframe karena itu akan menghapus isolasi antara kode pengguna dan halaman utama. Jika suatu saat ingin menyimpan kode, gunakan `localStorage` dengan tombol eksplisit, bukan eksekusi di dokumen utama.
- Saat mengubah `previewErrorGuard()`, ingat fungsi itu disisipkan ke iframe lewat `toString()`: kodenya harus mandiri (tidak boleh merujuk variabel halaman induk) dan tidak boleh memuat literal `</script>`. Jangan pernah merender teks dari `postMessage` atau editor dengan `innerHTML`; pertahankan pemeriksaan `event.source === previewFrame.contentWindow` dan validasi bentuk data di halaman induk.
- Font yang terlihat bergantung pada perangkat: di perangkat yang tidak memiliki Helvetica/Palatino, tumpukan font akan memakai fallback Arial/Georgia yang setara; editor memakai tumpukan monospace sistem (SFMono/Cascadia/Roboto Mono/Consolas/monospace).
