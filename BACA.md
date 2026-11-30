# Axiom v1.0 — Bot WhatsApp (Baileys)

Rebrand dari Levior v1.0. Semua fitur diambil, semua credit atas nama Axiom.
Owner: 6283170782273 (Sir).

## Cara install

1. Extract ZIP ini ke folder kosong.
2. `npm install` (butuh Node.js 18+; diuji di Node 24).
3. `node index.js`
4. Saat muncul prompt MASUKKAN NOMOR, ketik nomor WhatsApp yang jadi nomor bot
   (format 628xxxxxxxxxx), Enter.
5. Kode pairing muncul di terminal: **AXIOMV10**. Di HP: WhatsApp > Perangkat
   Tertaut > Tautkan dengan nomor telepon > masukkan kode AXIOMV10.
6. Setelah konek, bot siap. Perintah utama: `.menu` (daftar fitur),
   `.allmenu`, `.ping`.

## Patch bila dijalankan di VM ini (Muse)

`npm install` mengunduh Baileys asli (tanpa patch). Supaya bisa konek dari VM
ini, terapkan 2 patch ke node_modules SETELAH `npm install` (jangan
`npm install` ulang sesudah patch — patch akan hilang):

1. **Proxy egress** — file
   `node_modules/@whiskeysockets/baileys/lib/Socket/Client/web-socket-client.js`:
   - Tambah di atas: `const { HttpsProxyAgent } = require("https-proxy-agent");`
   - Di opsi WebSocket, tambah:
     `agent: this.config.agent || new HttpsProxyAgent(process.env.https_proxy || process.env.HTTPS_PROXY || process.env.http_proxy || process.env.HTTP_PROXY),`
   - Jalankan dengan env proxy aktif (`http_proxy`/`https_proxy` +
     `NODE_USE_ENV_PROXY=1`).
2. **lidMapping dummy** — file
   `node_modules/@whiskeysockets/baileys/lib/Signal/libsignal.js`, di return
   object `makeLibSignalRepository`:
   - Tambah:
     `lidMapping: { getPNForLID: async (jid) => jid, getLIDForPN: async (jid) => jid },`
   - Tanpa ini handler crash saat ada pesan masuk (fork Baileys ini tidak
     punya lidMapping).

Di luar VM ini (VPS/laptop biasa), kedua patch kemungkinan tidak diperlukan —
coba dulu tanpa patch; bila koneksi gagal atau handler crash, terapkan patch
di atas.

## Remote config milik sendiri (baru — v3, 1 Des 2026)

Bot sekarang mengambil setting dari file JSON di repo GitHub **milik Sir
sendiri** — jadi nama bot, owner, pack stiker, dll bisa diubah dari GitHub
tanpa edit kode dan tanpa restart (kecuali nama bot, lihat tabel di bawah).

### Yang ditemukan dari Levior asli (jujur)

File `chditz.json` Valen ternyata **BUKAN config setting bot**. Hasil
intersepsi (menjalankan `index.js` asli dengan Baileys + axios di-stub):

- `chditz.json` — `https://raw.githubusercontent.com/alluffyxkiyora/idsaluran/refs/heads/main/chditz.json`
  → isinya **daftar link channel WhatsApp**; bot otomatis mem-follow semuanya
  (`sock.newsletterFollow(url)` per item).
- `grup.json` — URL yang sama, file `grup.json` → isinya **daftar link grup
  WhatsApp**; bot otomatis join semuanya (`sock.groupAcceptInvite(kode)` per
  item, jeda 15 detik antar item).
- Kedua file di-fetch ulang tiap **3 jam** (10.800.000 ms).

Jadi mekanisme Valen itu **remote control daftar channel/grup yang bot ikuti**,
bukan config setting. Perilaku itu **TIDAK direplikasi ke Axiom** — bot Sir
tidak akan auto-follow channel atau auto-join grup dari daftar siapa pun.
Yang dibangun untuk Sir adalah remote config **setting bot yang sesungguhnya**
(file `axiom-config.json`), sesuai maksud Sir ("bikin kaya gini, tapi punya
gw sendiri").

### Repo config Sir (sudah tersambung)

1. Repo GitHub Sir: **https://github.com/Clayter/Axiom.json** (boleh publik —
   bot cuma membaca; yang penting **hanya Sir yang punya akses tulis**).
2. File `axiom-config.json` ada di root repo ini — isinya contoh bawaan
   (owner nomor Sir, nama bot Axiom, prefix `.!#÷×/`).
3. `REMOTE_CONFIG_URL` di `remote-config.js` sudah mengarah ke repo itu:
   `https://raw.githubusercontent.com/Clayter/Axiom.json/main/axiom-config.json`
   (kalau branch repo Sir `master`, ganti `main` jadi `master`).
4. Jalankan ulang bot. Bot mengambil config itu saat start, lalu ulang tiap
   3 jam. Ubah file di GitHub → bot mengambil nilai baru paling lambat 3 jam
   kemudian (atau restart bot supaya langsung).
5. Bila fetch gagal, bot pakai file `axiom-config.json` lokal yang ada di
   repo ini (fetch gagal tidak bikin bot mati — sudah dites).

### Key yang didukung

| Key | Contoh | Berlaku |
|---|---|---|
| `owner` | `["6283170782273"]` | Langsung |
| `botName` | `"Axiom"` | Setelah restart |
| `developerName` | `"Axiom"` | Setelah restart |
| `packname` | `"Axiom"` | Langsung |
| `author` | `"Axiom"` | Langsung |
| `url`, `url2` | `"https://wa.me/6283170782273"` | Langsung |
| `prefix` | `".!#÷×/"` | Langsung (pesan berikutnya) |
| `mode` | `"public"` / `"self"` | Pesan berikutnya |

`botName`/`developerName` butuh restart karena dibaca sekali saat handler
dimuat (pesan pertama). `mode` hanya diterapkan saat nilainya berubah,
supaya perintah `.self`/`.public` di chat tetap berfungsi. Key yang tidak
dikenal diabaikan + dicatat di log; nilai yang tidak valid diabaikan (config
lama dipertahankan). Semua penerapan dicatat di log dengan awalan
`[AXIOM-CONFIG]`.

### Peringatan keamanan

**Siapa pun yang bisa mengedit repo config ini bisa menambah nomornya sendiri
sebagai owner bot.** Jangan beri akses tulis (collaborator) ke siapa pun.
Repo boleh publik, tapi akses tulis hanya Sir. Bila repo disusupi, ganti
`owner` di file lokal + cabut akses tulis repo itu.

### File terkait

- `remote-config.js` — kode fetch + validasi + penerapan (bersih, berkomentar).
- `axiom-config.json` — salinan lokal config (juga dipakai sebagai fallback).
- `config.js` — memuat `remote-config.js` di akhir file (setelah default).
- `Axiom.js` — `botName`/`developerName` dibaca dari `global.*`; prefix
  dibangun dari `global.prefix`; mode diterapkan dari `global.axiomMode`.

## Daftar fitur

- Menu: `.menu`, `.allmenu`, `.systemmenu`, `.bug` (Divisi Bug), `.tqto`,
  `.buy`, `.chaneldev`, `.ping`
- Mode bot: `.public` / `.self` (owner)
- Owner/premium: `.addowner`/`.addown`, `.delowner`/`.delown`,
  `.listowner`/`.listown`, `.addprem`/`.addpremium`, `.delprem`/`.delpremium`,
  `.listprem`/`.listpremium`
- Info ID: `.cekidch`/`.idch` (ID channel), `.cekidgc` (info grup),
  `.listgrup`
- Kelola case: `.addcase`, `.delcase`, `.editcase`, `.getcase`, `.addmenu`
- Sistem: `.restartbot`
- Brat sticker: `.bratanime`/`.animebrat`, `.bratcewe`/`.bratcewek`,
  `.bratbahlil`, `.bratpatrick`, `.bratsquidward`
- Bug (tier KHUSUS VIP): `.bug`, `.delay-invis`, `.delay-hard`,
  `.blank-frezee`, `.frezeechat`, `.force-new`, `.crash-ui` (case `crashui`),
  `.kill-gc` (+ virtex)

Semua perintah hanya jalan untuk owner/VIP sesuai aslinya; `.menu`
menampilkan daftar lengkap.

## Yang dihapus / diganti (bukan fitur)

- **Remote config fetch Valen** (`chditz.json`/`grup.json` dari GitHub
  pembuat lama) — DIHAPUS TOTAL. Yang di-fetch Valen ternyata BUKAN setting
  bot, melainkan daftar channel/grup yang bot otomatis follow/join tiap 3 jam
  (terbukti lewat intersepsi — lihat bagian "Remote config milik sendiri" di
  atas). Perilaku itu tidak direplikasi. Sebagai gantinya, v3 membawa
  **remote config milik Sir sendiri** (`remote-config.js` +
  `axiom-config.json`): fetch setting bot dari repo GitHub Sir, tiap 3 jam,
  dengan validasi key. Satu-satunya fetch lain ke GitHub adalah pengecekan
  versi resmi Baileys (`raw.githubusercontent.com/WhiskeySockets/Baileys/.../baileys-version.json`)
  — itu milik library Baileys sendiri, bukan pembuat lama.
- **Pterodactyl API key pembuat** (di fungsi restart) — DIHAPUS. `.restartbot`
  diganti mekanismenya jadi restart lokal (spawn proses node baru + exit
  proses lama). Fungsi perintahnya sama, caranya lokal.
- **Channel/tombol Valen** — tombol "Ambil Update Terbaru" + atribusi
  newsletter channel Valen dihapus dari semua menu (belum ada channel Axiom).
  `.chaneldev` tetap ada, isinya diarahkan ke kontak developer
  (wa.me/6283170782273).
- **Nama/kontak lama** — semua "Levior"/"Valen"/nomor lama/kontak t.me lama
  diganti Axiom + nomor Sir (6283170782273). Banner startup: "AXIOM V1.0".
  Kode pairing: **AXIOMV10** (8 karakter).
- **Handler `Axiom.js`** — file handler adalah versi deobfuscated (bisa
  dibaca) dari Levior.js, BUKAN file obfuscated aslinya. Alasannya: file
  obfuscated aslinya terbukti tidak memproses pesan masuk di VM ini; versi
  deobfuscated-nya yang terbukti jalan (bot Levior yang sedang online memakai
  versi ini). Isi/fitur sama persis, hanya lebih mudah dibaca.
- **Kelola case** (`.addcase`/`.delcase`/`.editcase`/`.getcase`) — di Levior
  aslinya perintah ini menarget file `ShotaFloods.js` yang TIDAK ADA di ZIP
  (jadi perintahnya error). Di Axiom targetnya diarahkan ke `Axiom.js` (file
  handler sendiri) supaya fitur ini benar-benar jalan seperti dirancang.
- **Harga di `.buy`** — daftar harga (NO UP 10K s/d OWNER 50K) dipertahankan
  apa adanya dari template asli; ubah sendiri di `Axiom.js` (case `buy`)
  bila tidak sesuai.

## Yang TIDAK bisa diverifikasi jalan (jujur)

- **Brat sticker** (`.bratanime`, `.bratcewe`, `.bratbahlil`,
  `.bratpatrick`, `.bratsquidward`) — memakai API pihak ketiga
  (api.nexray.web.id, api.deline.web.id, api.ourin.my.id). Saat dites
  30 Nov 2026, ketiganya TIDAK bisa dijangkau dari VM ini (koneksi gagal).
  Perintahnya tetap ada dan akan membalas pesan gagal dengan sopan bila API
  mati; bila API-nya hidup lagi, fitur jalan normal. Bukan API Valen — tidak
  ada yang perlu diganti.
- **`.restartbot`** — restart lokal (spawn + exit) belum dites dengan sesi
  WhatsApp live, karena build ini TIDAK di-pair ke nomor mana pun (sengaja).
  Logikanya standar dan sudah lolos `node --check`.
- **Kode pairing `AXIOMV10`** — belum dites pairing sungguhan (tidak ada
  nomor yang di-pair di build ini, sengaja). Formatnya 8 karakter sesuai
  syarat kode pairing WhatsApp.
- **`.addcase`/`.delcase`/`.editcase`** (tulis file) — logika bacanya sudah
  dites (`getcase` berhasil membaca case dari `Axiom.js`); penulisan case
  baru belum dites di sesi live.
- **Verifikasi boot** — bot sudah dites boot sampai prompt MASUKKAN NOMOR
  (3x di v1; 1x lagi di v3 dengan remote config): banner AXIOM V1.0, tidak ada
  error, koneksi keluar hanya pengecekan versi Baileys + fetch remote config
  (ke URL placeholder, 404 — bot tetap jalan dengan config lokal, sudah
  dites). Tidak ada pairing dan tidak ada pengiriman pesan dalam tes ini.
  Boot test v3 juga membuktikan fetch dari server lokal berhasil menerapkan
  `botName`/`owner`/`packname` test dan menyimpan ke file lokal.

## Catatan penting

- **Session TIDAK disertakan** di ZIP ini. Folder `session/` dibuat otomatis
  saat pertama pairing. Jaga folder itu (jangan dibagikan — isinya kredensial
  login WhatsApp bot).
- **Nomor bot bisa dibatasi WhatsApp** bila terdeteksi memakai client tidak
  resmi (pernah terjadi pada nomor bot Levior 6285133406144: bisa konek +
  terima pesan, tapi pengiriman dibuang diam-diam server). Bila itu terjadi,
  biarkan nomor istirahat atau pakai nomor bot lain.
- Bot ini jalan di Node.js + Baileys (fork whiskeybaileys/latterxyz). Butuh
  koneksi internet stabil saat pairing dan saat menerima/mengirim pesan.
- Jangan `npm install` ulang di folder yang sudah dipatch (patch Baileys
  akan terhapus).

---
Axiom v1.0 — owner 6283170782273 — dibuat 1 Des 2026.
