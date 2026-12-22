/* ==========================================================================
   Tajug Digital Lab — js/config.js
   --------------------------------------------------------------------------
   Satu tempat untuk pengaturan situs yang mungkin berubah nanti.
   File ini sengaja dipisah dari main.js agar mudah disunting tanpa
   menyentuh logika program.

   Cara pakai: isi nilai di bawah ini dengan kanal resmi komunitas.
   Biarkan string kosong ("") jika kanal tersebut belum ada — situs akan
   menampilkan keterangan yang jujur, bukan tautan palsu.
   ========================================================================== */

window.TDL_CONFIG = {
  /* Kanal kontak resmi. Contoh email: "halo@tajugdigitallab.org" */
  contact: {
    email: "",
    instagram: "", // contoh: "https://instagram.com/namakalian"
    whatsapp: ""   // contoh: "https://wa.me/62812xxxxxxx"
  },

  /* Tujuan formulir "Join Us". Jika dikosongkan, formulir memakai contact.email.
     Jika keduanya kosong, formulir hanya menampilkan pesan bahwa kanal
     kontak belum tersedia (tidak ada data yang dikirim ke mana pun). */
  joinRecipientEmail: ""
};
