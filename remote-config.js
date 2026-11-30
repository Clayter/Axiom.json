// ============================================================================
// remote-config.js — Remote config MILIK SENDIRI untuk bot Axiom.
// ----------------------------------------------------------------------------
// CARA KERJA (bersih, tanpa remote control pihak ketiga):
//   1. Saat bot start, file lokal ./axiom-config.json dibaca DULU (sinkron)
//      supaya nama bot & setting langsung benar sejak awal.
//   2. Lalu bot mengambil (fetch) file yang SAMA dari repo GitHub milik Sir
//      (URL di bawah). Kalau fetch berhasil, isinya diterapkan & disimpan
//      menimpa file lokal — jadi boot berikutnya pakai nilai terbaru.
//   3. Fetch diulang tiap 3 JAM (sama seperti interval re-fetch Levior).
//   4. Kalau fetch gagal (repo belum ada, internet mati, file rusak),
//      bot TETAP JALAN dengan config terakhir — tidak pernah crash di sini.
// ----------------------------------------------------------------------------
// YANG BISA DIUBAH DARI FILE CONFIG (lihat axiom-config.json):
//   - owner         : nomor owner (langsung berlaku, tanpa restart)
//   - botName       : nama bot di menu (berlaku setelah restart)
//   - developerName : nama developer di menu (berlaku setelah restart)
//   - packname      : nama pack stiker (langsung berlaku)
//   - author        : author stiker (langsung berlaku)
//   - url / url2    : link kontak wa.me (langsung berlaku)
//   - prefix        : karakter prefix perintah, mis. ".!#/" (langsung berlaku)
//   - mode          : "public" / "self" (berlaku di pesan berikutnya)
// ----------------------------------------------------------------------------
// PERINGATAN KEAMANAN — BACA BACA.md:
//   Siapa pun yang bisa MENGEDIT repo config ini bisa menambah nomornya
//   sendiri sebagai owner bot. Repo BOLEH publik (bot cuma membaca), tapi
//   HANYA Sir yang boleh punya akses tulis. Jangan beri akses edit ke siapa pun.
// ============================================================================
const fs = require('fs');
const path = require('path');
const axios = require('axios');

// --- URL file config milik Sir — sudah tersambung ke repo Sir. ---
// (Untuk tes lokal, URL bisa ditimpa lewat env: AXIOM_CONFIG_URL=http://...)
const REMOTE_CONFIG_URL = process.env.AXIOM_CONFIG_URL ||
  'https://raw.githubusercontent.com/Clayter/Axiom.json/main/axiom-config.json';

const LOCAL_FILE = path.join(__dirname, 'axiom-config.json');
const REFETCH_MS = 3 * 60 * 60 * 1000; // 3 jam — sama seperti interval Levior
const FETCH_TIMEOUT_MS = 15 * 1000;    // 15 detik

function log(...a) {
  console.log('[AXIOM-CONFIG]', ...a);
}

// --- Validasi & terapkan satu file config ke global bot. ---
// Hanya key yang dikenal yang dipakai; key asing diabaikan + dicatat.
function applyConfig(cfg, source) {
  if (!cfg || typeof cfg !== 'object' || Array.isArray(cfg)) {
    log('config dari', source, 'bukan object — diabaikan.');
    return false;
  }
  const known = ['owner', 'botName', 'developerName', 'packname', 'author', 'url', 'url2', 'prefix', 'mode'];
  for (const k of Object.keys(cfg)) {
    if (!known.includes(k)) log('key tidak dikenal diabaikan:', k);
  }
  let changed = [];
  if (Array.isArray(cfg.owner) && cfg.owner.length > 0 &&
      cfg.owner.every(x => (typeof x === 'string' || typeof x === 'number') && String(x).replace(/[^0-9]/g, '').length >= 9)) {
    global.owner = cfg.owner.map(x => String(x).replace(/[^0-9]/g, ''));
    changed.push('owner=' + global.owner.join(','));
  } else if (cfg.owner !== undefined) {
    log('owner tidak valid (harus array nomor, min 9 digit) — diabaikan.');
  }
  for (const k of ['botName', 'developerName', 'packname', 'author']) {
    if (typeof cfg[k] === 'string' && cfg[k].trim().length > 0 && cfg[k].length <= 100) {
      global[k] = cfg[k].trim();
      changed.push(k + '=' + global[k]);
    } else if (cfg[k] !== undefined) {
      log(k, 'tidak valid (harus string tidak kosong, max 100 karakter) — diabaikan.');
    }
  }
  for (const k of ['url', 'url2']) {
    if (typeof cfg[k] === 'string' && /^https?:\/\/\S+$/.test(cfg[k].trim()) && cfg[k].length <= 200) {
      global[k] = cfg[k].trim();
      changed.push(k + '=' + global[k]);
    } else if (cfg[k] !== undefined) {
      log(k, 'tidak valid (harus URL http(s)) — diabaikan.');
    }
  }
  if (typeof cfg.prefix === 'string' && cfg.prefix.length >= 1 && cfg.prefix.length <= 10 &&
      /^[a-zA-Z0-9.!#\/,;:?@%&*+=_\-÷×]+$/.test(cfg.prefix)) {
    global.prefix = cfg.prefix;
    changed.push('prefix=' + global.prefix);
  } else if (cfg.prefix !== undefined) {
    log('prefix tidak valid (1-10 karakter, hanya . ! # / , ; : ? @ % & * + = _ - ÷ × huruf/angka) — diabaikan.');
  }
  if (cfg.mode === 'public' || cfg.mode === 'self') {
    global.axiomMode = cfg.mode;
    changed.push('mode=' + global.axiomMode);
  } else if (cfg.mode !== undefined) {
    log('mode tidak valid (harus "public" atau "self") — diabaikan.');
  }
  if (changed.length > 0) log('diterapkan dari', source + ':', changed.join(' | '));
  else log('tidak ada key valid dari', source + ' — config lama dipertahankan.');
  return changed.length > 0;
}

// --- 1. Terapkan file lokal (sinkron, saat start) ---
try {
  const local = JSON.parse(fs.readFileSync(LOCAL_FILE, 'utf8'));
  applyConfig(local, 'file lokal');
} catch (e) {
  log('file lokal tidak bisa dibaca (' + e.message + ') — pakai default config.js.');
}

// --- 2. Fetch remote + simpan ke file lokal; diulang tiap 3 jam ---
async function fetchRemote() {
  try {
    const res = await axios.get(REMOTE_CONFIG_URL, { timeout: FETCH_TIMEOUT_MS, responseType: 'json' });
    if (applyConfig(res.data, 'remote')) {
      const tmp = LOCAL_FILE + '.tmp';
      fs.writeFileSync(tmp, JSON.stringify(res.data, null, 2) + '\n');
      fs.renameSync(tmp, LOCAL_FILE);
      log('file lokal diperbarui dari remote.');
    }
  } catch (e) {
    // Sama seperti Levior: try/catch kosong — bot tetap jalan bila fetch gagal.
    log('fetch remote gagal (' + (e.message || e) + ') — pakai config terakhir, bot tetap jalan.');
  }
}
fetchRemote();
const timer = setInterval(fetchRemote, REFETCH_MS);
if (timer.unref) timer.unref();

module.exports = { applyConfig, REMOTE_CONFIG_URL, REFETCH_MS };
