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

Disusun dalam 18 bagian bernomor yang diberi komentar: token desain; reset & dasar; utilitas tata letak/kicker/section head/reveal; header & navigasi mobile; tombol & tautan; hero & tagline band; filosofi; bidang teknologi (bento); jurnal proyek/filter/status/empty state; akordeon; timeline interaktif; page head & CTA band; about (cerita, fakta, visi-misi, prinsip); daftar kategori & langkah; Join (grid, daftar, formulir & validasi); footer editorial; pelengkap komponen; animasi & `prefers-reduced-motion`.

Detail kecil yang perlu diketahui saat menyunting:

- Blok teal/ungu di belakang `.brand-dl`, `.hero-em`, dan `.type-stack .is-teal` adalah penanda identitas — jangan diganti menjadi bayangan/rounded card.
- Hover teks memakai garis bawah semu (`::after`) dan "tirai" tombol `.btn::before`; `isolation: isolate` pada `.btn` diperlukan agar tirai berada di belakang teks.
- Topik bidang (`.discipline-topics`) hanya disembunyikan-lalu-muncul saat hover pada perangkat ber-pointer + layar desktop. Di layar sentuh topik selalu terlihat.
- Panel akordeon yang terbuka dianimasikan lewat `@keyframes accordion-in`; panel timeline lewat `panel-in`; entri hasil filter lewat `entry-in`.

### `js/main.js`

Satu IIFE (`"use strict"`) berisi sembilan modul kecil yang dijalankan setelah DOM siap:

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

Tanpa JavaScript, `<head>` tidak memasang class `.js`, sehingga `[data-reveal]` tidak disembunyikan, panel akordeon tetap terbuka (terlihat), dan `<noscript>` menampilkan navigasi sebagai baris tautan biasa. Menu mobile dan filter tentu membutuhkan JavaScript.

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
- Animasi menghormati `prefers-reduced-motion`; nama/atribut dekoratif memakai `aria-hidden`.
- Diuji dengan Chromium headless via CDP pada lebar 360, 390, 768, dan 1366 px: tidak ada overflow horizontal halaman, tidak ada error konsol dari kode situs, seluruh tautan internal valid.
- Diuji interaktif: filter (termasuk kondisi kosong), akordeon + buka via hash, timeline (klik, prev/next, keyboard), menu mobile (buka/tutup, Escape, klik luar, resize), formulir (kosong, sebagian, valid, kontak kosong vs terisi).

## Catatan pengembangan

- Tidak ada dependensi eksternal, font eksternal, atau pelacak.
- Untuk kontak, `contact.whatsapp` diisi langsung berupa URL `https://wa.me/...` di `js/config.js`; `contact.instagram` berupa URL profil.
- Jika nanti memerlukan backend (misalnya penyimpanan pesan), ganti blok pembuatan `mailto:` di `initJoinForm()` dengan `fetch()` ke endpoint tanpa mengubah struktur HTML.
- Font yang terlihat bergantung pada perangkat: di perangkat yang tidak memiliki Helvetica/Palatino, tumpukan font akan memakai fallback Arial/Georgia yang setara.
