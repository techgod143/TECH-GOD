<div align="center">

<img src="assets/matrix.svg" width="100%" alt="Tech God" />

<br/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=22&duration=2600&pause=900&color=00FF41&center=true&vCenter=true&width=640&lines=root%40techgod143%3A~%24+.%2Ftech-god+--start;133+commands.+One+simple+bot.;Always+online.+Auto+status+react.;Download.+Protect.+Automate." alt="Typing SVG" />

<br/>

[![GitHub stars](https://img.shields.io/github/stars/techgod143/TECH-GOD?style=for-the-badge&color=00ff41&labelColor=000000)](https://github.com/techgod143/TECH-GOD/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/techgod143/TECH-GOD?style=for-the-badge&color=00ff41&labelColor=000000)](https://github.com/techgod143/TECH-GOD/forks)
[![GitHub issues](https://img.shields.io/github/issues/techgod143/TECH-GOD?style=for-the-badge&color=00ff41&labelColor=000000)](https://github.com/techgod143/TECH-GOD/issues)
[![License: MIT](https://img.shields.io/badge/License-MIT-00ff41?style=for-the-badge&labelColor=000000)](https://opensource.org/licenses/MIT)

[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18-00ff41?style=for-the-badge&logo=node.js&logoColor=00ff41&labelColor=000000)](https://nodejs.org)
[![Baileys](https://img.shields.io/badge/Baileys-WhatsApp%20MD-00ff41?style=for-the-badge&logo=whatsapp&logoColor=00ff41&labelColor=000000)](https://github.com/WhiskeySockets/Baileys)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-00ff41?style=for-the-badge&logo=javascript&logoColor=00ff41&labelColor=000000)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Commands](https://img.shields.io/badge/Commands-133-00ff41?style=for-the-badge&labelColor=000000)](#commands-133)

### A simple, powerful WhatsApp bot — download, automate, protect.

**Instagram downloader • Always online • Auto status seen & react • Auto read • Auto call reject • Group admin • AI**

<br/>

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/techgod143/TECH-GOD)
&nbsp;
[![Deploy on Google Cloud](https://img.shields.io/badge/Deploy-Google%20Cloud-00ff41?style=for-the-badge&logo=googlecloud&logoColor=00ff41&labelColor=000000)](#deploy-on-google-cloud)

</div>

---

```text
root@techgod143:~# whoami
> Tech God — WhatsApp Simple Bot

root@techgod143:~# ./tech-god --features
> [OK] .insta <link>        Download Instagram reels, posts and videos
> [OK] ALWAYS_ONLINE        Keep the number online 24x7
> [OK] AUTO_STATUS_SEEN     View every status automatically
> [OK] AUTO_STATUS_REACT    React with any emoji you choose
> [OK] AUTO_READ_MESSAGES   Mark incoming messages as read
> [OK] AUTO_CALL_REJECT     Reject incoming calls automatically
> [OK] 133 commands         Downloaders, group admin, AI, media and more
```

## Why Tech God?

| | Feature | What it does |
|---|---|---|
| 📸 | **One-command downloads** | `.insta <link>`, `.tiktok`, `.fb`, `.song`, `.video` and more |
| 🟢 | **Always online** | Your number stays online while the bot runs |
| 👀 | **Auto status seen** | Every new status is viewed automatically |
| 💚 | **Auto status react** | Reacts with your emoji — green heart by default, change it to anything |
| ✔️ | **Auto read** | Incoming messages are marked as read |
| 📵 | **Auto call reject** | Calls are rejected with an optional auto-reply |
| 🛡️ | **Group protection** | Anti-link, anti-word, anti-spam, anti-fake and view-once recovery |
| 🤖 | **AI built in** | Gemini, ChatGPT, Groq, Bing and OpenRouter with your own API keys |
| ⚙️ | **Variable controlled** | Every automation is a simple `true` / `false` environment variable |
| 🚀 | **Easy deploy** | One-click Render blueprint, Docker, Google Cloud, VPS or Termux |

## Automation Variables

Set any variable to `false` to turn that feature off.

| Feature | Variable | Default |
|---|---|---|
| Always online | `ALWAYS_ONLINE` | `true` |
| Auto status seen | `AUTO_STATUS_SEEN` | `true` |
| Auto status react | `AUTO_STATUS_REACT` | `true` |
| Status react emoji | `STATUS_REACT_EMOJI` | 💚 |
| Auto read messages | `AUTO_READ_MESSAGES` | `true` |
| Auto call reject | `AUTO_CALL_REJECT` | `true` |

> Change `STATUS_REACT_EMOJI` to any emoji you like — for example ❤️, 🔥 or 😍.

## Quick Start

```bash
git clone https://github.com/techgod143/TECH-GOD.git
cd TECH-GOD
npm install
PHONE_NUMBER=91XXXXXXXXXX npm start
```

Then link your phone with the pairing code shown in the logs (see [Pairing](#pairing-link-your-whatsapp)) and send `.menu` to test.

## Deploy on Render

The fastest way — no server setup needed.

1. Fork this repository to your GitHub account.
2. Click **Deploy to Render** above, or open [render.com](https://render.com), sign in with GitHub and choose **New + → Blueprint**.
3. Select your forked repository. Render reads [`render.yaml`](render.yaml) automatically.
4. Set `PHONE_NUMBER` to your WhatsApp number with country code, no `+` sign — for example `91XXXXXXXXXX`.
5. Click **Apply / Deploy** and wait for the build to finish.
6. Open the service **Logs** and copy the 8-character pairing code.
7. Link your phone (see [Pairing](#pairing-link-your-whatsapp)), then send `.menu` to test.

> **Note:** Render free services sleep after inactivity and use a temporary filesystem, so the `session` folder can be lost on restart and you may need to pair again. For true 24x7 use, choose a paid Render instance with a persistent disk, a VPS, or Google Cloud.

## Deploy on Google Cloud

### Option A — Compute Engine VM (recommended for 24x7)

1. Create a project in the [Google Cloud Console](https://console.cloud.google.com).
2. Create a small **Compute Engine** VM (Ubuntu, e2-micro is enough).
3. Connect over SSH and run:

```bash
sudo apt update && sudo apt install -y nodejs npm ffmpeg python3-pip git
pip install -U yt-dlp
git clone https://github.com/techgod143/TECH-GOD.git
cd TECH-GOD
npm install
PHONE_NUMBER=91XXXXXXXXXX npm start
```

4. Link your phone with the pairing code from the terminal.
5. Keep it running in the background with PM2:

```bash
npm install -g pm2
PHONE_NUMBER=91XXXXXXXXXX pm2 start index.js --name tech-god
pm2 save
```

### Option B — Cloud Run with Docker

1. In Google Cloud Console, open **Cloud Run → Create service**.
2. Choose **Continuously deploy from a repository** and select your fork of this repo, or build the included [`Dockerfile`](Dockerfile) with Cloud Build.
3. Set the environment variables from the table below.
4. Deploy, open **Logs**, and link your phone with the pairing code.

> The included `Dockerfile` installs `yt-dlp` and `ffmpeg`, which makes `.insta` and media commands most reliable.

## Pairing: Link Your WhatsApp

No QR scanning needed — pairing code login is built in.

1. Set `PHONE_NUMBER` to your number with country code, no `+` sign.
2. Start the bot and open the **logs**.
3. Copy the **8-character pairing code**.
4. On your phone open **WhatsApp → Settings → Linked devices → Link device → Link with phone number instead**.
5. Enter the code.
6. Send `.menu` — if the menu replies, you are live. ✅

If `PHONE_NUMBER` is not set, the bot falls back to QR login in the terminal.

### QR scan + SESSION_ID (recommended for cloud hosts)

Pairing codes can hit WhatsApp's `rate-overlimit` after repeated restarts.
Use the QR page instead, then save a `SESSION_ID` so future redeploys log
in automatically with no pairing at all:

1. Deploy the bot and open **your bot URL + `/qr`** — for example
   `https://your-bot-url/qr`.
2. On your phone open **WhatsApp → Linked devices → Link device** and scan
   the QR. It refreshes automatically.
3. After the bot connects, open **your bot URL + `/session-id`** and copy
   the `SESSION_ID` shown there.
4. Add it in your host variables as `SESSION_ID` (Koyeb / Render / Heroku
   → Environment variables) and redeploy once.
5. Done — every future restart or redeploy restores the session from
   `SESSION_ID`. No pairing code, no QR.

> ⚠️ **Never share your `SESSION_ID` or your `/session-id` link with
> anyone, and never commit it to GitHub.** Anyone who has it can use your
> WhatsApp account.

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `PHONE_NUMBER` | ✅ Yes | — | Bot number with country code, no `+`. Example: `91XXXXXXXXXX` |
| `SESSION_ID` | No | — | Saved session from the `/session-id` page. Restores login after redeploys, no pairing needed. Keep it secret |
| `OWNER_NUMBER` | No | — | Owner number with country code |
| `BOT_NAME` | No | `Tech God` | Name shown by the bot |
| `PREFIX` | No | `.` | Command prefix |
| `ALWAYS_ONLINE` | No | `true` | Keep the account always online |
| `AUTO_STATUS_SEEN` | No | `true` | Automatically view statuses |
| `AUTO_STATUS_REACT` | No | `true` | Automatically react to statuses |
| `STATUS_REACT_EMOJI` | No | 💚 | Any emoji used for status reactions |
| `AUTO_READ_MESSAGES` | No | `true` | Automatically mark messages as read |
| `AUTO_CALL_REJECT` | No | `true` | Automatically reject incoming calls |
| `CALL_REJECT_MESSAGE` | No | Built-in message | Message sent after rejecting a call |
| `MAX_DOWNLOAD_MB` | No | `50` | Maximum download size in MB |

### Optional API Keys

Only needed for the matching AI / service commands. Without a key, the bot replies and tells you exactly which variable to set.

| Variable | Commands |
|---|---|
| `GEMINI_API_KEY` | `.gemini` |
| `OPENAI_API_KEY` | `.gpt`, `.dall` |
| `GROQ_API_KEY` | `.groq` |
| `OPENROUTER_API_KEY` | `.or` |
| `REMOVEBG_API_KEY` | `.rmbg` |
| `OMDB_API_KEY` | `.movie` |
| `SPOTIFY_API_KEY` | `.spotify` |

## Commands (133)

Send `.menu` in WhatsApp to see this list inside the bot.

### Core & Automation (12)

| Command | Description |
|---|---|
| `.menu` | Show all commands |
| `.help` | Show all commands |
| `.alive` | Check if the bot is active. |
| `.ping` | Check the bot's response time (latency). |
| `.runtime` | Show bot runtime |
| `.owner` | Show bot owner information |
| `.online` | Keep your account status always online. |
| `.read` | Auto-read incoming messages: all, personal only (p), groups only (g), specific JIDs, or everything except ignored JIDs. |
| `.call` | Automatically reject incoming calls. |
| `.status` | Automatically manage the viewing of WhatsApp statuses. |
| `.afk` | Set your AFK status |
| `.reboot` | Restart the bot instance using PM2. |

### Downloaders (21)

| Command | Description |
|---|---|
| `.insta` | Grab Instagram posts, reels, and videos. 📸 |
| `.story` | Download Instagram stories for the specified username. If multiple stories are available, a list will be provided for selection. |
| `.fb` | Download Facebook videos. 🎬 |
| `.tiktok` | Download TikTok videos without that annoying watermark! 🎬 |
| `.twitter` | Grab videos from Twitter (X) in a snap! 🐦 |
| `.reddit` | Downloads a video from the specified Reddit post using the provided URL. |
| `.pinterest` | Download Pinterest videos or images. 📌 |
| `.mediafire` | Download a MediaFire file |
| `.apk` | Search APK information |
| `.upload` | Download media from a provided URL. For shortened Google Images URLs, the direct image URL is retrieved automatically. |
| `.url` | Upload your media and get a direct link! 🔗 |
| `.song` | Download any song from YouTube! 🎵 |
| `.play` | Download YouTube audio |
| `.video` | Download videos from YouTube in high quality! 🎥 |
| `.yta` | Download YouTube audio |
| `.ytv` | Download YouTube video |
| `.yts` | Search for any video on YouTube! 🔍 |
| `.spotify` | Download your favorite tracks or playlists 🎧 |
| `.find` | Find a song |
| `.img` | Pinterest image search |
| `.ig` | Instagram profile information |

### Group Admin (26)

| Command | Description |
|---|---|
| `.add` | Add someone new to the group. ➕ |
| `.kick` | Kick someone out of the group. 🚪 |
| `.promote` | Give someone the crown (Admin). 👑 |
| `.demote` | Remove group admin rights |
| `.mute` | Only admins can send messages. 🤐 |
| `.unmute` | Everyone can send messages again. 🔓 |
| `.amute` | Schedule automatic group muting at a specified time with an optional custom message. |
| `.aunmute` | Schedule automatic group unmuting at a specified time with an optional custom message. |
| `.tag` | Tag members in the group based on your choice. Use 'all' to mention every member, 'admin' to mention only group admins, 'notadmin' to mention non-admin members, or provide a custom message to be sent along with the mentions. |
| `.invite` | Get the group's invite link. 🔗 |
| `.revoke` | Reset the group invite link. 🔄 |
| `.join` | Join groups with invite link |
| `.left` | Leave the group |
| `.ginfo` | Shows group invite link info |
| `.gjid` | Lists all group JIDs along with their group names. |
| `.gpp` | Change the group icon |
| `.welcome` | Send a welcome message to new members |
| `.goodbye` | Send a goodbye message to members |
| `.setgreet` | Set a personalized greeting message |
| `.getgreet` | Retrieve the personalized greeting message |
| `.warn` | Warn a user in the group chat. This command increases a user's warning count. If the count exceeds the limit, the user will be kicked from the group. Use 'warn reset' to clear a user's warnings. |
| `.inactive` | Identify or remove inactive members based on message count or inactivity duration. Append 'kick' to remove members. |
| `.common` | Show or kick common members in two or more groups |
| `.msgs` | Display the group's message count for each member, including individual totals and last seen duration. |
| `.poll` | Create a poll with multiple options. |
| `.vote` | Initiate a vote in a WhatsApp group. |

### Protection & Anti Features (14)

| Command | Description |
|---|---|
| `.antilink` | Enable or configure anti-link |
| `.antiword` | Filter specific words in the group chat |
| `.antispam` | Manage antispam protection with configurable levels |
| `.antifake` | Enable or configure anti-fake number (whitelist or blacklist mode) |
| `.antivv` | Anti view-once: Resend view-once messages automatically |
| `.antiedit` | Anti-edit: Track edited messages and show their history |
| `.vv` | Recover a view-once image, video, audio or text |
| `.filter` | Set up custom keyword filters for this group. 🛠️ |
| `.gfilter` | Manage filters that work across ALL groups. 🌍 |
| `.pfilter` | Manage filters that work only in your personal chats. 👤 |
| `.stop` | Stop a filter in this chat. ⏹️ |
| `.gstop` | Stop a global filter in all groups. 🛑 |
| `.pstop` | Stop a personal filter. ⏹️ |
| `.mention` | Configure and manage the mention feature for automated replies. |

### Media & Stickers (21)

| Command | Description |
|---|---|
| `.sticker` | Turn any image or video into a cool sticker! Videos with sound become audio stickers; use sticker mute for a silent one. |
| `.photo` | Convert a sticker into an image. |
| `.mp3` | Convert video to audio or audio to a voice note |
| `.mp4` | Convert an animated sticker to MP4 |
| `.compress` | Compress a video file to reduce its size. |
| `.cut` | Cut a segment from audio or video |
| `.trim` | Trim audio or video |
| `.reverse` | Reverse audio or video playback |
| `.rotate` | Flip or rotate your videos easily! 🔄 |
| `.caption` | Copy or add a caption to an image or video |
| `.doc` | Send media as a document |
| `.fullpp` | Set full-size profile picture. |
| `.pp` | Updates your profile picture using the image from the replied message. |
| `.setstatus` | Set a WhatsApp status for specific contacts or for imported contacts. Reply to a message (text, image, or video) to set the status. |
| `.hdstatus` | Post a status in full quality for all your contacts (.hdstatus close adds the Close friends badge) |
| `.gstatus` | Update group status (reply to image, video, or text) |
| `.scstatus` | Schedule a WhatsApp status to be sent at a specified time. Use 'contact' for imported contacts or provide specific JIDs. |
| `.rmbg` | Removes the background from the replied image using the remove.bg API |
| `.emix` | Mix two emojis |
| `.emoji` | Emoji tools |
| `.fancy` | Create fancy text for your messages! ✨ |

### AI Commands (7)

| Command | Description |
|---|---|
| `.gemini` | Chat with Google Gemini AI! 🤖 |
| `.gpt` | Chat with ChatGPT |
| `.groq` | Interact with GROQ AI |
| `.bing` | Chat with Bing AI |
| `.or` | Interact with OpenRouter AI (free models) |
| `.dall` | Generate images with DALL-E |
| `.movie` | Fetch detailed movie information, including the full plot, from the OMDB API. |

### Tools & Utilities (20)

| Command | Description |
|---|---|
| `.calc` | Calculator |
| `.weather` | Get weather information |
| `.time` | Find the time by time zone or place |
| `.trt` | Translate any text instantly with Google Translate! 🌍 |
| `.tts` | Text to speech |
| `.qr` | Create a QR code from text or read one from an image! 📲 |
| `.ss` | Take a website screenshot |
| `.fullss` | Take a full-page website screenshot |
| `.jid` | Returns the JID of a user or chat. It checks for a mentioned user, a reply message, or defaults to the current chat's JID. |
| `.whois` | Displays the profile picture and additional information (e.g., about, status) of a user or group. |
| `.ison` | Check if a phone number is registered on WhatsApp. |
| `.react` | React to a message |
| `.forward` | Forward a message to someone else! 📩 |
| `.save` | Save a message to your own chat. 💾 |
| `.dlt` | Delete the message you're replying to. 🗑️ |
| `.block` | Blocks the specified user. |
| `.unblock` | Unblocks the specified user. |
| `.clear` | Clear the WhatsApp chat |
| `.cinfo` | Get channel info |
| `.creact` | React to channel |

### Owner, Variables & Schedule (12)

| Command | Description |
|---|---|
| `.setvar` | Set a variable with a specific key and value. Use '=' to separate the key from the value. |
| `.getvar` | Display the value of a variable. Provide the variable key (case-insensitive) to retrieve its value. |
| `.delvar` | Delete a stored variable |
| `.allvar` | Display all stored variables in sorted order. |
| `.setsudo` | Add a sudo user |
| `.delsudo` | Remove a sudo user |
| `.getsudo` | Show sudo users |
| `.setschedule` | Schedule a message using natural language (e.g., 'tomorrow at 10am') or cron-like format. Defaults to 'once' for the current chat. |
| `.getschedule` | Retrieve all scheduled messages for the specified chat. |
| `.tog` | Enable or disable a bot command. |
| `.yami` | Displays the list of commands that are currently allowed in this chat. |
| `.zushi` | Allows you to enable specific commands for use by others in the chat. |

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js >= 18 |
| WhatsApp | Baileys (multi-device) |
| Downloaders | yt-dlp |
| Media | ffmpeg |
| Deploy | Render Blueprint, Docker, Google Cloud, PM2, Termux |

## Project Structure

```text
TECH-GOD/
├── index.js          # Bot entry point and automation engine
├── config.js         # Environment-variable configuration
├── render.yaml       # One-click Render blueprint
├── Dockerfile        # Docker image with yt-dlp + ffmpeg
├── Procfile          # Heroku / process manager entry
├── assets/
│   └── matrix.svg    # Hacker banner
├── lib/
│   ├── menu.js       # All 133 commands and descriptions
│   ├── helpers.js    # Shared helper functions
│   └── store.js      # Lightweight data store
└── plugins/
    ├── core.js       # Menu, alive, ping and core commands
    ├── download.js   # Instagram, YouTube, TikTok and more
    ├── group.js      # Group admin and protection
    ├── media.js      # Sticker, audio and video tools
    ├── ai.js         # Gemini, GPT, Groq and AI commands
    ├── tools.js      # Calculator, weather, QR and utilities
    └── owner.js      # Owner, sudo and variable commands
```

## Run on Termux

```bash
pkg update && pkg install -y nodejs ffmpeg python git
pip install -U yt-dlp
git clone https://github.com/techgod143/TECH-GOD.git
cd TECH-GOD
npm install
PHONE_NUMBER=91XXXXXXXXXX npm start
```

## Notes & Safety

- Instagram and other downloads work for **public** posts and reels. Private content and rate-limited requests can fail — the bot replies with a clear error instead of crashing.
- Downloaders need `yt-dlp`; sticker and media conversion need `ffmpeg`. Both are installed by the included `Dockerfile`.
- A few commands are basic where WhatsApp or an external service limits support (for example channel react and group status). The bot replies honestly instead of faking success.
- Session data is stored in the `session` folder. **Never share it with anyone.**
- Use your own number responsibly. Automated WhatsApp use can risk an account ban.

## Support

- ⭐ Star this repo if Tech God helps you.
- 🍴 Fork it and make it your own.
- 🐛 Found a bug? Open an [issue](https://github.com/techgod143/TECH-GOD/issues).

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=18&duration=3000&pause=1000&color=00FF41&center=true&vCenter=true&width=520&lines=Thanks+for+visiting+TECH-GOD;Star+%E2%AD%90+Fork+%F0%9F%8D%B4+Deploy+%F0%9F%9A%80" alt="Thanks" />

<sub>Built by <a href="https://github.com/techgod143">Tech God</a> • MIT License</sub>

</div>
