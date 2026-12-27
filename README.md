<div align="center">

<img src="assets/matrix.svg" width="100%" alt="TECH-GOD"/>

# ⚡ TECH-GOD ⚡

### WhatsApp Bot by Tech God Sir

`156 commands` • `QR + Pair Code` • `Always Online` • `Auto Status Seen + React`

</div>

---

## 🚀 Features

- 📥 Download Instagram / YouTube / Facebook videos — `.insta <link>`, reply to a link with `.insta`, or just paste an Instagram link for auto-download
- 👁️ `.vv` — reply to a view-once photo/video/audio to recover it as normal media
- 🗑️ Anti-delete — deleted messages are saved to the sudo number with sender name/number
- 🎵 Music, sticker, AI chat, group tools and 156 commands — type `.menu`
- 💚 Auto status seen + react, auto read, auto call reject
- 🔐 Login by QR scan **or** pair code — no chat history is loaded
- ♻️ `SESSION_ID` restore — redeploy without scanning again

## 🔐 Get SESSION_ID (anyone can use)

Open **[Tech God Bot Pair](https://techgod-pair.onrender.com/bot-pair)** → scan QR or pair code → copy your short `SESSION_ID` like `TECHGOD-7K9X2P4Q8M1Z`.

## ☁️ Deploy

**Koyeb / Render:** New Web Service → connect this repo → Dockerfile → port `8000`.

| Variable | Value |
|---|---|
| `SESSION_ID` | Short code from the pair site after login (keep it secret) |
| `OWNER_NUMBER` | Your number(s) with country code, comma separated for many |
| `PHONE_NUMBER` | Bot number with country code (only for pair code) |
| `PREFIX` | Command prefix, default `.` |
| `BOT_NAME` | Bot name shown in menu |
| `ALWAYS_ONLINE` | `true` |
| `AUTO_STATUS_SEEN` | `true` |
| `AUTO_STATUS_REACT` | `true` |
| `STATUS_REACT_EMOJI` | Emoji(s) for status react, comma-separated list for random pick, e.g. 💔,🧈,🤐,💗 |
| `SUDO_NUMBER` | Sudo number(s) with country code, comma separated. Deleted messages are saved here. If empty, `OWNER_NUMBER` is used |
| `ANTI_DELETE` | Which deleted messages are saved to the sudo number: `chat` (private only), `group` (groups only), `both` (default), or `false` (off). Can also be changed with `.antidelete chat/group/both/false` |
| `AUTO_READ_MESSAGES` | `true` = bot marks incoming messages as read (blue tick), `false` = do not auto-read. Can also be changed with `.read on/off` |
| `AUTO_CALL_REJECT` | `true` |
| `CALL_REJECT_MESSAGE` | Message sent when a call is rejected |
| `INSTA_COOKIES` | Optional base64 Instagram cookies.txt for downloads when Instagram blocks the server |
| `MAX_DOWNLOAD_MB` | Max download size in MB |
| `OMDB_API_KEY` | Optional, for movie info |
| `REMOVEBG_API_KEY` | Optional, for background remove |
| `SPOTIFY_API_KEY` | Optional, for Spotify download |

Only the linked number and `OWNER_NUMBER` numbers can use the bot — everyone else is ignored. On start the bot sends **“Tech God Bot is online now”** on WhatsApp.

## 💻 Run Locally

```bash
npm install
npm start
```

## 🔗 Connect

[YouTube](https://www.youtube.com/@techgod143) • [Instagram](https://instagram.com/musicgod143) • [WhatsApp Channel](https://whatsapp.com/channel/0029Va9Ufzi8kyyEnEHvOm1h) • [Telegram](https://t.me/techgod143)

<div align="center">

⚡ `Powered by TECH GOD` ⚡

</div>
