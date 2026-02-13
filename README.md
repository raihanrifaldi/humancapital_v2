# Human Capital v2.0 (Refactor)

Struktur file:
- index.html
- assets/css/app.css
- assets/js/app.js

Catatan:
- Tailwind masih pakai CDN (untuk prototyping). Untuk production, sebaiknya build Tailwind sendiri.
- SDK tetap dipanggil jika tersedia: /_sdk/element_sdk.js dan /_sdk/data_sdk.js
- Jika `window.dataSdk` tidak tersedia, upload Excel tetap berjalan (data hanya disimpan di memori halaman).
