# NEXUS AI

NEXUS AI adalah aplikasi web AI pribadi dengan antarmuka responsif, backend Node.js, OpenAI Responses API, opsi pencarian web, serta penyimpanan riwayat dan catatan di browser.

## Fitur
- Chat AI melalui backend (API key tidak pernah dikirim ke browser).
- Opsi pencarian web pada permintaan chat.
- Riwayat percakapan dan catatan disimpan di localStorage browser.
- Endpoint pemeriksaan server: `/api/health`.
- Siap dijalankan lokal atau di Render.

## Jalankan lokal
1. Pasang Node.js 20 atau lebih baru.
2. Jalankan `npm install`.
3. Salin `.env.example` menjadi `.env`.
4. Isi `OPENAI_API_KEY` pada file `.env`.
5. Jalankan `npm start`.
6. Buka `http://localhost:3000`.

Jangan unggah file `.env` atau API key ke GitHub.

## Deploy ke Render
1. Buat Web Service baru dari repositori GitHub ini.
2. Runtime: Node.
3. Build command: `npm install`.
4. Start command: `npm start`.
5. Tambahkan Environment Variables:
   - `OPENAI_API_KEY`: API key dari OpenAI Platform.
   - `OPENAI_MODEL`: misalnya `gpt-4.1-mini`.
   - `NEXUS_ACCESS_TOKEN`: opsional, token akses tambahan.
6. Deploy, lalu buka URL Render dan periksa `/api/health`.

## Mode offline
Aplikasi dapat menampilkan struktur UI dan menyimpan riwayat/catatan secara lokal saat offline. Jawaban AI dan pencarian web tetap membutuhkan koneksi internet serta backend aktif. Ini bukan model AI lokal/offline.

## Keamanan & biaya
- Gunakan API key milik OpenAI Platform. Langganan ChatGPT tidak otomatis mencakup biaya API.
- Jangan pernah memasukkan API key ke HTML, JavaScript browser, atau repositori.
- Atur batas penggunaan dan pantau biaya API di akun OpenAI.
- Jika repositori public, jangan pernah menyimpan rahasia di dalamnya.
