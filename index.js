// Tech God - WhatsApp Bot
const fs = require('fs');
const http = require('http');
const path = require('path');
const { encodeSession, restoreSession } = require('./lib/session-id');
const sessionDir = path.join(__dirname, 'session');

// Health server for cloud hosts (Koyeb/Render) that health-check a web port.
// Without this, the host kills the bot when the TCP health check fails.
const healthPort = Number(process.env.PORT || 8000);
// Latest WhatsApp QR string. Pairing codes get rate-limited
// (rate-overlimit) after repeated attempts; scanning a QR is the
// alternative way to link. Open /qr and scan it from WhatsApp.
let latestQr = null;
let latestQrDataUrl = null;
let latestPairingCode = null;
let botConnected = false;
http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === '/api/pair-code') {
    // Request a pairing code only on demand (see note in startBot).
    try {
      const phone = (new URL(req.url, 'http://x').searchParams.get('phone') || '').replace(/\D/g, '');
      const number = phone || require('./config').phoneNumber;
      if (!currentSock || botConnected) throw new Error('Bot is not waiting for pairing');
      if (!number) throw new Error('Enter your number with country code');
      const code = await currentSock.requestPairingCode(number);
      latestPairingCode = code;
      console.log('Pairing code requested from /pair page.');
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ code }));
    } catch (e) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: e.message }));
    }
  }
  if (urlPath === '/api/qr-status') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify({ qr: latestQrDataUrl, connected: botConnected, pairingCode: latestPairingCode }));
  }
  if (urlPath === '/qr.png') {
    if (!latestQr || botConnected) { res.writeHead(404); return res.end(); }
    try {
      const QRCode = require('qrcode');
      const png = await QRCode.toBuffer(latestQr, { width: 640, margin: 2, errorCorrectionLevel: 'M' });
      res.writeHead(200, { 'Content-Type': 'image/png', 'Cache-Control': 'no-store' });
      return res.end(png);
    } catch (e) { res.writeHead(500); return res.end(); }
  }
  if (urlPath === '/qr') {
    if (botConnected) {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      return res.end('<h2>Tech God bot is already connected.</h2>');
    }
    if (!latestQr) {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      return res.end('<meta http-equiv="refresh" content="3"><h2>QR is loading, please wait...</h2>');
    }
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(`<title>Tech God QR</title><div style="text-align:center;font-family:sans-serif"><h2>Scan with WhatsApp</h2><p>WhatsApp &gt; Linked devices &gt; Link device</p><img id="qr" alt="QR code" width="420" height="420" style="max-width:92vw;height:auto"><p>Keep this page open. The QR updates by itself, do not reload.</p></div><script>let lastQr='';async function poll(){try{const d=await(await fetch('/api/qr-status')).json();if(d.connected){document.body.innerHTML='<h2>Tech God bot is connected.</h2>';return}if(d.qr&&d.qr!==lastQr){lastQr=d.qr;document.getElementById('qr').src=d.qr}const pc=document.getElementById('pairCode');if(pc&&d.pairingCode)pc.innerHTML='<h1 style="letter-spacing:4px">'+d.pairingCode+'</h1>'}catch(e){}}poll();setInterval(poll,2000);async function getCode(){const m=document.getElementById('codeMsg');m.textContent='Requesting code...';try{const p=document.getElementById('phone').value;const d=await(await fetch('/api/pair-code?phone='+encodeURIComponent(p))).json();if(d.code){document.getElementById('pairCode').innerHTML='<h1 style=\"letter-spacing:4px\">'+d.code+'</h1>';m.textContent='Enter this code in WhatsApp > Linked devices > Link with phone number instead'}else m.textContent='Error: '+d.error}catch(e){m.textContent='Error: '+e.message}}</script>`);
  }
  if (urlPath === '/pair') {
    // Both login options on one page: scan the QR, or enter the
    // pairing code in WhatsApp. Whichever works first connects.
    if (botConnected) {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      return res.end('<h2>Tech God bot is already connected.</h2><p>Get your SESSION_ID: <a href="/session-id">/session-id</a></p>');
    }
    const qrImg = '<img id="qr" alt="QR code" width="420" height="420" style="max-width:92vw;height:auto">';
    const codeHtml = '<div id="pairCode">' + (latestPairingCode
      ? `<h1 style="letter-spacing:4px">${latestPairingCode}</h1><p>WhatsApp &gt; Linked devices &gt; Link device &gt; Link with phone number instead</p>`
      : '<p>Tap the button to get a pairing code for your number.</p>') + '<p><input id="phone" placeholder="91XXXXXXXXXX" style="padding:10px;font-size:16px;width:220px"> <button onclick="getCode()" style="padding:10px 16px;font-size:16px">Get pairing code</button></p><p id="codeMsg"></p></div>';
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(`<title>Tech God Pair</title><div style="text-align:center;font-family:sans-serif"><h2>Option 1: Scan QR</h2><p>WhatsApp &gt; Linked devices &gt; Link device</p>${qrImg}<hr><h2>Option 2: Pairing code</h2>${codeHtml}<p>Keep this page open, do not reload. The QR updates by itself.</p></div><script>let lastQr='';async function poll(){try{const d=await(await fetch('/api/qr-status')).json();if(d.connected){document.body.innerHTML='<h2>Tech God bot is connected.</h2>';return}if(d.qr&&d.qr!==lastQr){lastQr=d.qr;document.getElementById('qr').src=d.qr}const pc=document.getElementById('pairCode');if(pc&&d.pairingCode)pc.innerHTML='<h1 style="letter-spacing:4px">'+d.pairingCode+'</h1>'}catch(e){}}poll();setInterval(poll,2000);async function getCode(){const m=document.getElementById('codeMsg');m.textContent='Requesting code...';try{const p=document.getElementById('phone').value;const d=await(await fetch('/api/pair-code?phone='+encodeURIComponent(p))).json();if(d.code){document.getElementById('pairCode').innerHTML='<h1 style=\"letter-spacing:4px\">'+d.code+'</h1>';m.textContent='Enter this code in WhatsApp > Linked devices > Link with phone number instead'}else m.textContent='Error: '+d.error}catch(e){m.textContent='Error: '+e.message}}</script>`);
  }
  if (urlPath === '/session-id') {
    // After scanning the QR and connecting, open this page, copy the
    // SESSION_ID and save it in your host variables. Future redeploys
    // then log in automatically, no pairing code or QR needed.
    // WARNING: anyone with this ID can use your WhatsApp session.
    // Never share it or commit it to GitHub.
    const id = botConnected ? encodeSession(sessionDir) : null;
    res.writeHead(200, { 'Content-Type': 'text/html' });
    if (!id) return res.end('<meta http-equiv="refresh" content="5"><h2>Bot is not connected yet. Scan the QR first: <a href="/qr">/qr</a></h2>');
    return res.end(`<title>Tech God Session ID</title><div style="font-family:sans-serif;max-width:800px;margin:20px auto"><h2>Your SESSION_ID</h2><p>Copy this and add it as the <b>SESSION_ID</b> variable in your host (Koyeb/Render/Heroku). After that, redeploys log in automatically.</p><p style="color:red"><b>Never share this ID with anyone. Anyone who has it can use your WhatsApp.</b></p><textarea style="width:100%;height:220px" readonly onclick="this.select()">${id}</textarea></div>`);
  }
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Tech God bot is running\n');
}).listen(healthPort, () => console.log(`Health server listening on port ${healthPort}`));
const pino = require('pino');
const config = require('./config');
const { data } = require('./lib/store');
const { num } = require('./lib/helpers');
const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  Browsers,
  fetchLatestBaileysVersion,
} = require('@whiskeysockets/baileys');

// Load modular plugins
const commands = {};
for (const file of fs.readdirSync(path.join(__dirname, 'plugins'))) {
  if (file.endsWith('.js')) Object.assign(commands, require(path.join(__dirname, 'plugins', file)));
}

const startTime = Date.now();
let pairingRequested = false;
let pairingTimer = null;
let restartTimer = null;
let currentSock = null;
const spamMap = new Map();
const runtime = () => {
  const s = Math.floor((Date.now() - startTime) / 1000);
  return `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m ${s % 60}s`;
};


const FOLLOW_MESSAGE = [
  '╔═══❖•ೋ° °ೋ•❖═══╗',
  '🤖 TECH GOD BOT 🤖',
  '╚═══❖•ೋ° °ೋ•❖═══╝',
  '',
  '*💚 Thank you for using Tech God Bot!*',
  '',
  '━━━━━━━━━━━━━━━━━━',
  '🌐 *CONNECT WITH US*',
  '━━━━━━━━━━━━━━━━━━',
  '',
  '🔴 *YouTube | Subscribe*',
  'https://www.youtube.com/@techgod143',
  '',
  '📸 *Instagram | Follow*',
  'https://instagram.com/musicgod143',
  '',
  '🟢 *WhatsApp Channel | Join*',
  'https://whatsapp.com/channel/0029Va9Ufzi8kyyEnEHvOm1h',
  '',
  '🔵 *Telegram | Join*',
  'https://t.me/techgod143',
  '',
  '━━━━━━━━━━━━━━━━━━',
  '💖 Thank You for Your Support!',
  '✨ Stay Connected • Stay Updated',
  '⚡ `Powered by TECH GOD`',
  '━━━━━━━━━━━━━━━━━━',
].join('\n');

let sessionMessageSent = false;
// On a fresh pairing (no SESSION_ID variable yet), send the SESSION_ID
// to the bot's own number, then the follow/subscribe message, so the
// owner can save it in the host variables without opening any page.
async function sendSessionMessages(sock) {
  if (sessionMessageSent || config.sessionId) return;
  sessionMessageSent = true;
  try {
    await new Promise((r) => setTimeout(r, 5000)); // let creds save first
    const id = encodeSession(sessionDir);
    const selfJid = sock.user?.id?.split(':')[0] + '@s.whatsapp.net';
    if (!id || !sock.user?.id) return;
    await sock.sendMessage(selfJid, {
      text: '*🔐 Your SESSION_ID*\n\nCopy this and add it as the *SESSION_ID* variable in your host (Koyeb / Render / Heroku). After that, redeploys log in automatically, no QR or pairing code needed.\n\n⚠️ *Never share this ID with anyone.* Anyone who has it can use your WhatsApp.\n\n' + id,
    });
    await sock.sendMessage(selfJid, { text: FOLLOW_MESSAGE });
    console.log('SESSION_ID and follow message sent to own number.');
  } catch (e) {
    sessionMessageSent = false;
    console.log('Could not send SESSION_ID message:', e.message);
  }
}

async function startBot() {
  // Restore the session from the SESSION_ID variable when there is no
  // saved session on disk (fresh deploy on a cloud host).
  if (config.sessionId && !fs.existsSync(path.join(sessionDir, 'creds.json'))) {
    if (restoreSession(sessionDir, config.sessionId)) {
      console.log('Session restored from SESSION_ID variable.');
    }
  }
  const { state, saveCreds } = await useMultiFileAuthState(sessionDir);
  const { version } = await fetchLatestBaileysVersion().catch(() => ({ version: undefined }));
  const sock = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: 'silent' }),
    browser: Browsers.ubuntu('Chrome'),
    markOnlineOnConnect: config.alwaysOnline,
    // Never download/read chat history while creating the session,
    // so pairing stays light and the bot carries no extra load.
    syncFullHistory: false,
    shouldSyncHistoryMessage: () => false,
    getMessage: async () => undefined,
    connectTimeoutMs: 20000,
    keepAliveIntervalMs: 15000,
    generateHighQualityLinkPreview: false,
  });
  currentSock = sock;

  // NOTE: pairing code is NOT requested automatically. Requesting a code
  // on the same socket while the user scans the QR makes WhatsApp kill
  // the link (515 -> 503 -> 401 logged out). The code is requested only
  // when the user taps "Get pairing code" on the /pair page.

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', ({ connection, lastDisconnect, qr }) => {
    if (qr) {
      latestQr = qr;
      require('qrcode').toDataURL(qr, { width: 640, margin: 2 })
        .then((u) => { latestQrDataUrl = u; }).catch(() => {});
      console.log('QR updated. Open the /qr page on the bot URL and scan it with WhatsApp.');
    }
    if (connection === 'open') {
      botConnected = true;
      if (pairingTimer) { clearTimeout(pairingTimer); pairingTimer = null; }
      latestQr = null;
      latestQrDataUrl = null;
      latestPairingCode = null;
      console.log(`${config.botName} connected. ${Object.keys(commands).length} commands loaded.`);
      sendSessionMessages(sock);
      if (config.alwaysOnline && !global.__presenceTimer) {
        sock.sendPresenceUpdate('available').catch(() => {});
        global.__presenceTimer = setInterval(() => sock.sendPresenceUpdate('available').catch(() => {}), 30000);
      }
    }
    if (connection === 'close') {
      const code = lastDisconnect?.error?.output?.statusCode;
      console.log('Connection closed, code:', code);
      botConnected = false;
      // Stop pairing-code retries belonging to this dead socket, otherwise
      // they keep firing on a closed connection and pile up timeouts.
      if (pairingTimer) { clearTimeout(pairingTimer); pairingTimer = null; }
      pairingRequested = false;
      if (code === DisconnectReason.loggedOut) {
        // Session is invalid (401). Clear it and start fresh so a new QR
        // is generated instead of dying with "delete session folder".
        console.log('Logged out. Clearing session and generating a fresh QR.');
        try { fs.rmSync(sessionDir, { recursive: true, force: true }); } catch (_) {}
      }
      // 515 = restart required right after pairing, reconnect fast.
      // One restart at a time, no overlapping sockets.
      if (!restartTimer) {
        restartTimer = setTimeout(() => { restartTimer = null; startBot(); }, code === 515 ? 1000 : 3000);
      }
    }
  });

  // Welcome / goodbye
  sock.ev.on('group-participants.update', async ({ id, participants, action }) => {
    const g = data.groups[id] || {};
    for (const p of participants) {
      if (action === 'add' && g.welcome) await sock.sendMessage(id, { text: g.welcome.replace('@user', '@' + num(p)), mentions: [p] }).catch(() => {});
      if (action === 'remove' && g.goodbye) await sock.sendMessage(id, { text: g.goodbye.replace('@user', '@' + num(p)), mentions: [p] }).catch(() => {});
    }
  });

  // Auto call reject
  sock.ev.on('call', async (calls) => {
    if (!config.autoCallReject) return;
    for (const call of calls) {
      if (call.status === 'offer') {
        await sock.rejectCall(call.id, call.from).catch(() => {});
        if (config.callRejectMessage) await sock.sendMessage(call.from, { text: config.callRejectMessage }).catch(() => {});
      }
    }
  });

  const seenMsgIds = new Set();
  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    // 'notify' = incoming messages. Commands sent from the bot's own phone
    // arrive as 'append', so accept those too (only own command messages,
    // deduped by message id so nothing runs twice).
    if (type !== 'notify' && type !== 'append') return;
    for (const msg of messages) {
      if (!msg.message) continue;
      if (type === 'append' && !msg.key.fromMe) continue;
      if (msg.key.id) {
        if (seenMsgIds.has(msg.key.id)) continue;
        seenMsgIds.add(msg.key.id);
        if (seenMsgIds.size > 500) seenMsgIds.clear();
      }
      const jid = msg.key.remoteJid;
      const sender = msg.key.participant || jid;
      const isGroup = jid.endsWith('@g.us');

      // Status: auto seen + auto react
      if (jid === 'status@broadcast') {
        if (config.autoStatusSeen) await sock.readMessages([msg.key]).catch(() => {});
        if (config.autoStatusReact && msg.key.participant) {
          await sock.sendMessage('status@broadcast',
            { react: { text: config.statusReactEmoji, key: msg.key } },
            { statusJidList: [msg.key.participant] }).catch(() => {});
        }
        continue;
      }
      const text = msg.message.conversation ||
        msg.message.extendedTextMessage?.text ||
        msg.message.imageMessage?.caption ||
        msg.message.videoMessage?.caption || '';
      if (msg.key.fromMe && !text.startsWith(config.prefix)) continue;

      // Group protections
      const g = data.groups[jid] || {};
      if (isGroup && !msg.key.fromMe) {
        if (g.antilink && /(https?:\/\/|chat\.whatsapp\.com)/i.test(text)) {
          await sock.sendMessage(jid, { delete: msg.key }).catch(() => {});
          continue;
        }
        if (g.antiword?.some(w => text.toLowerCase().includes(w.toLowerCase()))) {
          await sock.sendMessage(jid, { delete: msg.key }).catch(() => {});
          continue;
        }
        if (g.antispam) {
          const now = Date.now();
          const arr = (spamMap.get(sender) || []).filter(t => now - t < 10000);
          arr.push(now); spamMap.set(sender, arr);
          if (arr.length > 8) { await sock.sendMessage(jid, { text: 'Slow down, spam detected.' }); continue; }
        }
      }

      if (config.autoReadMessages && !msg.key.fromMe) await sock.readMessages([msg.key]).catch(() => {});

      // AFK notice
      const mentioned = msg.message.extendedTextMessage?.contextInfo?.mentionedJid || [];
      for (const m of mentioned) {
        if (data.afk[m]) await sock.sendMessage(jid, { text: `@${num(m)} is AFK: ${data.afk[m].reason}`, mentions: [m] }).catch(() => {});
      }
      if (data.afk[sender] && text.startsWith(config.prefix)) delete data.afk[sender];

      // Filters
      const filters = { ...(data.gfilter[jid] || {}), ...(data.filters[jid] || {}), ...(isGroup ? {} : data.pfilter[jid] || {}) };
      const firstWord = text.trim().split(/\s+/)[0]?.toLowerCase();
      if (filters[firstWord] && !text.startsWith(config.prefix)) {
        await sock.sendMessage(jid, { text: filters[firstWord] }, { quoted: msg });
        continue;
      }

      if (!text.startsWith(config.prefix)) continue;
      const body = text.slice(config.prefix.length).trim();
      const [cmd, ...args] = body.split(/\s+/);
      const command = (cmd || '').toLowerCase();
      const handler = commands[command];
      if (!handler) continue;

      const quotedInfo = msg.message.extendedTextMessage?.contextInfo;
      const ctx = {
        sock, msg, jid, sender, isGroup, args,
        text: args.join(' '),
        started: Date.now(),
        runtime,
        isOwner: msg.key.fromMe || num(sender) === config.ownerNumber || data.sudo.includes(num(sender)),
        quoted: quotedInfo?.quotedMessage ? { key: { remoteJid: jid, id: quotedInfo.stanzaId, participant: quotedInfo.participant }, message: quotedInfo.quotedMessage } : null,
        reply: (t) => sock.sendMessage(jid, { text: String(t) }, { quoted: msg }),
        run: (name) => commands[name] && commands[name](ctx),
      };
      try { await handler(ctx); }
      catch (e) { await ctx.reply('Error: ' + e.message).catch(() => {}); }
    }
  });
}

startBot().catch((e) => console.error(e));
