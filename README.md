<div align="center">

<img src="assets/terminal.svg" width="100%" alt="TECH-GOD"/>

# ⚡ TECH-GOD ⚡

### 👑 WhatsApp Bot by Tech God Sir 👑

</div>

## 🚀 Deploy / Host

### Step 1 — Get your SESSION_ID

Click the button, scan the QR or use the pair code, copy your `SESSION_ID`:

[![Get SESSION_ID](https://img.shields.io/badge/🔑_Get-SESSION__ID-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://techgod-pair.onrender.com/bot-pair)

### Step 2 — One click deploy

Click a button. All variables come pre-written — `false`, `null`, everything ready.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/techgod143/TECH-GOD)

[![Deploy to Koyeb](https://www.koyeb.com/static/images/deploy/button.svg)](https://app.koyeb.com/deploy?type=git&name=tech-god-bot&repository=github.com%2Ftechgod143%2FTECH-GOD&branch=main&builder=dockerfile&ports=8000%3Bhttp%3B%2F&env[SESSION_ID]=TECHGOD-XXXXXXXXXXXX&env[SUDO]=919999999999&env[PHONE_NUMBER]=919999999999&env[BOT_NAME]=Tech%20God&env[PREFIX]=.&env[ALWAYS_ONLINE]=false&env[AUTO_STATUS_SEEN]=false&env[AUTO_STATUS_REACT]=false&env[STATUS_REACT_EMOJI]=null&env[ANTI_DELETE]=both&env[ANTI_DELETE_STATUS]=false&env[AUTO_REACT]=false&env[AUTO_READ_MESSAGES]=false&env[AUTO_CALL_REJECT]=false&env[CALL_REJECT_MESSAGE]=Sorry%2C%20calls%20are%20not%20accepted%20right%20now.%20Please%20send%20a%20message.&env[REMOVEBG_API_KEY]=null&env[SPOTIFY_API_KEY]=null&env[PORT]=8000)

### Step 3 — Fill only these variables

You only paste your own data in these three:

- `SESSION_ID` — the code from Step 1
- `SUDO` — your WhatsApp number with country code, e.g. `919999999999`
- `PHONE_NUMBER` — the bot WhatsApp number with country code

Then click **Deploy**. When it is live, send `.menu` on WhatsApp. Done ✅


## 📱 Host on Termux (Android)

Copy-paste this whole block in Termux:

```bash
pkg update -y
pkg upgrade -y
pkg install -y nodejs
pkg install -y git
pkg install -y ffmpeg
pkg install -y python
git clone https://github.com/techgod143/TECH-GOD
cd TECH-GOD
npm install
export SESSION_ID=TECHGOD-XXXXXXXXXXXX
export SUDO=919999999999
export PHONE_NUMBER=919999999999
export ALWAYS_ONLINE=false
export AUTO_STATUS_SEEN=false
export AUTO_STATUS_REACT=false
export STATUS_REACT_EMOJI=null
export ANTI_DELETE=both
export ANTI_DELETE_STATUS=false
export AUTO_REACT=false
export AUTO_READ_MESSAGES=false
export AUTO_CALL_REJECT=false
export REMOVEBG_API_KEY=null
export SPOTIFY_API_KEY=null
npm start
```

Only change `SESSION_ID`, `SUDO` and `PHONE_NUMBER` to your own. Keep Termux open while the bot runs.

## 🗑️ Status Anti-Delete

Set `ANTI_DELETE_STATUS=true` and deleted statuses are saved to the owner number automatically — text, photo, video and audio. Only status details are kept (no media is downloaded in advance); when a status is deleted, the bot downloads it at that moment and sends it to the owner number, one by one so RAM stays low.

- `ANTI_DELETE_STATUS=false` (default) — off, nothing is saved.
- `ANTI_DELETE_STATUS=true` — on.
- Toggle anytime without redeploy: `.antistatus on` / `.antistatus off` (owner only, also in the OWNER menu).

Only statuses received while the bot is online can be saved. A status posted and deleted while the bot was off cannot be recovered.

## ⚙️ All Variables

| Variable | Value |
|---|---|
| `SESSION_ID` | Your session code from the pair site (keep it secret) |
| `SUDO` | Owner number(s) with country code, comma separated for many |
| `PHONE_NUMBER` | Bot number with country code |
| `BOT_NAME` | `Tech God` |
| `PREFIX` | `.` |
| `ALWAYS_ONLINE` | `false` |
| `AUTO_STATUS_SEEN` | `false` |
| `AUTO_STATUS_REACT` | `false` |
| `STATUS_REACT_EMOJI` | `null` = no react. Or emoji list like `🫢,💗` — comma separated, random pick |
| `ANTI_DELETE` | `both` — or `chat`, `group`, `false`. Deleted messages are saved to the owner number |
| `ANTI_DELETE_STATUS` | `false` — `true` saves deleted statuses to the owner number. Toggle live with `.antistatus on/off` |
| `AUTO_REACT` | `false` / `chat` / `group` / `both` — random react on messages |
| `AUTO_READ_MESSAGES` | `false` — `true` for blue tick |
| `AUTO_CALL_REJECT` | `false` |
| `CALL_REJECT_MESSAGE` | Message sent when a call is rejected |
| `REMOVEBG_API_KEY` | Optional, leave `null` |
| `SPOTIFY_API_KEY` | Optional, leave `null` |

Only the linked number and `SUDO` numbers can use the bot — everyone else is ignored.

<div align="center">

[![YouTube](https://img.shields.io/badge/YouTube-@techgod143-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@techgod143)
[![Instagram](https://img.shields.io/badge/Instagram-@musicgod143-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/musicgod143)
[![WhatsApp Channel](https://img.shields.io/badge/WhatsApp-Channel-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://whatsapp.com/channel/0029Va9Ufzi8kyyEnEHvOm1h)
[![Telegram](https://img.shields.io/badge/Telegram-@techgod143-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/techgod143)

⚡ `Powered by TECH GOD` ⚡

</div>
