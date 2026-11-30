const fs = require('fs');
const packageJson = JSON.parse(fs.readFileSync('./package.json', 'utf8'));

global.owner = ['6283170782273'] // owner number
global.connect = true // Ubah ke false jika ingin mengkoneksikan bot menggunakan QrCode
global.url = "https://wa.me/6283170782273"
global.url2 = "https://wa.me/6283170782273"
global.packname = "Axiom"
global.author = "Axiom"
global.versi = packageJson.version
// Remote config milik sendiri: baca ./axiom-config.json (lokal) lalu fetch
// file yang sama dari repo GitHub Sir tiap 3 jam. Lihat remote-config.js.
require('./remote-config.js');
