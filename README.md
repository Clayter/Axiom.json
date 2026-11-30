# Axiom v1.0 — WhatsApp Bot (Baileys)

Bot WhatsApp milik **Axiom**. Semua fitur diambil dari base Levior v1.0, sudah
dibersihkan: tidak ada remote config pembuat lama, tidak ada API key panel
pembuat lama, owner hanya **6283170782273**.

## Install & jalan

```bash
npm install
node index.js
```

Saat pertama jalan, bot minta nomor WhatsApp lalu menampilkan **kode pairing**.
Di HP: WhatsApp → Settings → Linked devices → Link a device →
"Link with phone number instead" → masukkan nomor bot → masukkan kode pairing.

## Fitur

- `.menu` / `.allmenu` / `.systemmenu` / `.bug` — menu & divisi bug
- `.ping` — info server
- Bug: `.delay-invis`, `.delay-hard`, `.blank-frezee`, `.frezeechat`,
  `.force-new`, `.crash-ui`, `.kill-gc`
- Owner/premium: `.addowner`, `.delowner`, `.listown`, `.addprem`, `.delprem`,
  `.listprem`, `.self`, `.public`, `.restartbot`
- Sistem: `.cekidch`, `.cekidgc`, `.listgrup`, `.addcase`, `.delcase`,
  `.editcase`, `.getcase`, `.addmenu`
- Brat: `.bratanime`, `.bratcewe`, `.bratbahlil`, `.bratpatrick`,
  `.bratsquidward` (butuh API pihak ketiga; bila API mati, perintah gagal
  dengan sopan)
- `.buy`, `.chaneldev`, `.tqto`

## Remote config milik sendiri

Bot mengambil setting dari file `axiom-config.json` di repo GitHub milik Sir
(https://github.com/Clayter/Axiom.json) — `remote-config.js` sudah tersambung
ke URL itu, fetch tiap 3 jam. Cara pakai:

1. Repo sudah dibuat: **Clayter/Axiom.json** (boleh publik, tapi **hanya Sir
   yang boleh punya akses tulis** — siapa pun yang bisa edit repo ini bisa
   menambah nomornya sebagai owner bot).
2. File `axiom-config.json` sudah ada di root repo ini.
3. `REMOTE_CONFIG_URL` di `remote-config.js` sudah mengarah ke repo Sir —
   tidak perlu diganti lagi.
4. Restart bot. Ubah file di GitHub → diambil bot paling lambat 3 jam
   kemudian (atau restart supaya langsung).

Key yang didukung: `owner`, `botName`, `developerName`, `packname`,
`author`, `url`, `url2`, `prefix`, `mode` (`"public"`/`"self"`).
`botName`/`developerName` berlaku setelah restart; sisanya langsung.
Repo sudah dibuat (Clayter/Axiom.json) dan URL sudah tersambung — bila fetch
gagal, bot pakai file lokal (fetch gagal tidak bikin bot mati).

Catatan jujur: file `chditz.json`/`grup.json` Valen ternyata bukan config
setting — isinya daftar channel/grup yang bot otomatis follow/join tiap 3 jam.
Perilaku itu TIDAK direplikasi ke Axiom. Detail lengkap di `BACA.md`.

## Catatan

- Jangan commit `node_modules/` dan `session/` (sudah di `.gitignore`).
- Jangan bagikan file `session/` ke siapa pun — itu kunci login bot.
- Harga `.buy` masih dari template lama, ubah di case `buy` bila perlu.
