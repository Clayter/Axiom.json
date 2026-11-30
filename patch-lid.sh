#!/bin/bash
# Patch Baileys di VPS: tambah dummy lidMapping.
# Masalah: Baileys bawaan npm tidak punya lidMapping, jadi setiap pesan masuk
# bikin handler crash (TypeError di getJidForLID) dan bot tidak membalas.
# Patch ini sama persis dengan yang dipakai bot di VM (sudah terbukti jalan).
# Jalankan sekali di VPS; script me-restart bot sendiri.
set -e
F=/root/axiom/node_modules/@whiskeysockets/baileys/lib/Signal/libsignal.js
if [ ! -f "$F" ]; then
  echo "File tidak ditemukan: $F — jalankan install-vps.sh dulu."
  exit 1
fi
if grep -q "lidMapping" "$F"; then
  echo "Sudah ter-patch, tidak ada yang diubah."
else
  python3 - "$F" <<'PYEOF'
import sys
path = sys.argv[1]
src = open(path, encoding="utf-8").read()
anchor = "function makeLibSignalRepository(auth) {\n    const storage = signalStorage(auth);\n    return {\n"
if anchor not in src:
    print("Anchor tidak ditemukan — versi Baileys berbeda, patch gagal.")
    sys.exit(1)
patch = anchor + "        lidMapping: {\n            getPNForLID: async (jid) => jid,\n            getLIDForPN: async (jid) => jid,\n        },\n"
open(path, "w", encoding="utf-8").write(src.replace(anchor, patch, 1))
print("Patch lidMapping terpasang.")
PYEOF
  node --check "$F" && echo "Syntax OK."
fi
systemctl restart axiom
echo "Bot di-restart. Cek: systemctl status axiom"
