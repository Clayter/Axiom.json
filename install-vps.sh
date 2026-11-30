#!/bin/bash
# Installer bot Axiom di VPS Ubuntu 22.04 — jalankan sebagai root.
# Setelah selesai, ikuti 3 langkah yang dicetak di akhir.
set -e
echo "== 1/5: paket dasar =="
apt update -y
apt install -y curl git ffmpeg
echo "== 2/5: Node.js 20 =="
if ! command -v node >/dev/null 2>&1 || [ "$(node -v | cut -d. -f1 | tr -d v)" -lt 20 ]; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt install -y nodejs
fi
node -v
echo "== 3/5: ambil kode Axiom =="
if [ -d /root/axiom/.git ]; then
  cd /root/axiom && git pull
else
  git clone https://github.com/Clayter/Axiom.json.git /root/axiom
  cd /root/axiom
fi
echo "== 4/5: install dependensi =="
npm install --omit=dev
echo "== 5/5: service systemd (24 jam) =="
cat > /etc/systemd/system/axiom.service <<'UNIT'
[Unit]
Description=Axiom WhatsApp Bot
After=network-online.target
Wants=network-online.target
[Service]
Type=simple
User=root
WorkingDirectory=/root/axiom
ExecStart=/usr/bin/node index.js
Restart=always
RestartSec=10
[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable axiom
echo ""
echo "SELESAI. Sekarang pairing (sekali saja):"
echo "  1. cd /root/axiom && node index.js"
echo "     - masukkan nomor bot (6285133406144)"
echo "     - kode AXIOMV10 muncul, masukkan di WhatsApp nomor bot"
echo "       (Pengaturan > Perangkat Tertaut > Tautkan Perangkat > pakai nomor telepon)"
echo "  2. Setelah bot ONLINE, tekan Ctrl+C"
echo "  3. systemctl start axiom   (bot jalan 24 jam, hidup lagi sendiri kalau mati)"
