<div align="center">

<img src="assets/matrix.svg" width="100%" />

# Tech God - WhatsApp Bot

**A very simple WhatsApp bot. Download Instagram videos, stay always online, auto-view and react to statuses.**

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/techgod143/TECH-GOD)

</div>

## Features

| Feature | Variable | Default |
|---|---|---|
| Always online | `ALWAYS_ONLINE` | `true` |
| Auto status seen | `AUTO_STATUS_SEEN` | `true` |
| Auto status react | `AUTO_STATUS_REACT` | `true` |
| Status react emoji | `STATUS_REACT_EMOJI` | 💚 |
| Auto read messages | `AUTO_READ_MESSAGES` | `true` |
| Auto call reject | `AUTO_CALL_REJECT` | `true` |

Set any variable to `false` to turn that feature off. Change `STATUS_REACT_EMOJI` to any emoji you like, for example ❤️, 🔥 or 😍.

## Commands (133)

| Command | Description |
|---|---|
| `.add` | Add someone new to the group. ➕ |
| `.afk` | Set your AFK status |
| `.alive` | Check if the bot is active. |
| `.allvar` | Display all stored variables in sorted order. |
| `.amute` | Schedule automatic group muting at a specified time with an optional custom message. |
| `.antiedit` | Anti-edit: Track edited messages and show their history |
| `.antifake` | Enable or configure anti-fake number (whitelist or blacklist mode) |
| `.antilink` | Enable or configure anti-link |
| `.antispam` | Manage antispam protection with configurable levels |
| `.antivv` | Anti view-once: Resend view-once messages automatically |
| `.antiword` | Filter specific words in the group chat |
| `.apk` | Search APK info |
| `.aunmute` | Schedule automatic group unmuting at a specified time with an optional custom message. |
| `.bing` | bing ai |
| `.block` | Blocks the specified user. |
| `.calc` | calculator |
| `.call` | Automatically reject incoming calls. |
| `.caption` | copy or add caption to video or image |
| `.cinfo` | Get channel info |
| `.clear` | delete whatsapp chat |
| `.common` | Show or kick common members in two or more groups |
| `.compress` | Compress a video file to reduce its size. |
| `.creact` | React to channel |
| `.cut` | Cut media segment |
| `.dall` | dall image generator |
| `.delsudo` | Remove sudo user |
| `.delvar` | Delete a variable |
| `.demote` | Remove admin |
| `.dlt` | Delete the message you're replying to. 🗑️ |
| `.doc` | media to doc msg |
| `.emix` | mix emojis |
| `.emoji` | emojis |
| `.fancy` | Create fancy text for your messages! ✨ |
| `.fb` | Download Facebook videos. 🎬 |
| `.filter` | Set up custom keyword filters for this group. 🛠️ |
| `.find` | Find the Song |
| `.forward` | Forward a message to someone else! 📩 |
| `.fullpp` | Set full-size profile picture. |
| `.fullss` | Take web page screenshot |
| `.gemini` | Chat with Google Gemini AI! 🤖 |
| `.getgreet` | Retrieve the personalized greeting message |
| `.getschedule` | Retrieve all scheduled messages for the specified chat. |
| `.getsudo` | show sudos |
| `.getvar` | Display the value of a variable. Provide the variable key (case-insensitive) to retrieve its value. |
| `.gfilter` | Manage filters that work across ALL groups. 🌍 |
| `.ginfo` | Shows group invite link info |
| `.gjid` | Lists all group JIDs along with their group names. |
| `.goodbye` | Send a goodbye message to members |
| `.gpp` | change group icon |
| `.gpt` | ChatGPT fun |
| `.groq` | Interact with GROQ AI |
| `.gstatus` | Update group status (reply to image, video, or text) |
| `.gstop` | Stop a global filter in all groups. 🛑 |
| `.hdstatus` | Post a status in full quality for all your contacts (.hdstatus close adds the Close friends badge) |
| `.help` | Show all commands |
| `.ig` | Instagram profile info |
| `.img` | Pinterest image search |
| `.inactive` | Identify or remove inactive members based on message count or inactivity duration. Append 'kick' to remove members. |
| `.insta` | Grab Instagram posts, reels, and videos. 📸 |
| `.invite` | Get the group's invite link. 🔗 |
| `.ison` | Check if a phone number is registered on WhatsApp. |
| `.jid` | Returns the JID of a user or chat. It checks for a mentioned user, a reply message, or defaults to the current chat's JID. |
| `.join` | Join groups with invite link |
| `.kick` | Kick someone out of the group. 🚪 |
| `.left` |  |
| `.mediafire` | Download mediafire file |
| `.mention` | Configure and manage the mention feature for automated replies. |
| `.menu` | Show all commands |
| `.movie` | Fetch detailed movie information, including the full plot, from the OMDB API. |
| `.mp3` | Convert a video to audio or an audio clip to a voice note. |
| `.mp4` | Convert an animated sticker (WebP) into an MP4 video. |
| `.msgs` | Display the group's message count for each member, including individual totals and last seen duration. |
| `.mute` | Only admins can send messages. 🤐 |
| `.online` | Keep your account status always online. |
| `.or` | Interact with OpenRouter AI (free models) |
| `.owner` | Bot owner info |
| `.pfilter` | Manage filters that work only in your personal chats. 👤 |
| `.photo` | Convert a sticker into an image. |
| `.ping` | Check the bot's response time (latency). |
| `.pinterest` | Download Pinterest videos or images. 📌 |
| `.play` | Download youtube audio |
| `.poll` | Create a poll with multiple options. |
| `.pp` | Updates your profile picture using the image from the replied message. |
| `.promote` | Give someone the crown (Admin). 👑 |
| `.pstop` | Stop a personal filter. ⏹️ |
| `.qr` | Create a QR code from text or read one from an image! 📲 |
| `.react` | React to msg |
| `.read` | Auto-read incoming messages: all, personal only (p), groups only (g), specific JIDs, or everything except ignored JIDs. |
| `.reboot` | Restart the bot instance using PM2. |
| `.reddit` | Downloads a video from the specified Reddit post using the provided URL. |
| `.reverse` | Reverse media |
| `.revoke` | Reset the group invite link. 🔄 |
| `.rmbg` | Removes the background from the replied image using the remove.bg API |
| `.rotate` | Flip or rotate your videos easily! 🔄 |
| `.runtime` | Bot runtime |
| `.save` | Save a message to your own chat. 💾 |
| `.scstatus` | Schedule a WhatsApp status to be sent at a specified time. Use 'contact' for imported contacts or provide specific JIDs. |
| `.setgreet` | Set a personalized greeting message |
| `.setschedule` | Schedule a message using natural language (e.g., 'tomorrow at 10am') or cron-like format. Defaults to 'once' for the current chat. |
| `.setstatus` | Set a WhatsApp status for specific contacts or for imported contacts. Reply to a message (text, image, or video) to set the status. |
| `.setsudo` | add replied or mentioned or given num to sudo |
| `.setvar` | Set a variable with a specific key and value. Use '=' to separate the key from the value. |
| `.song` | Download any song from YouTube! 🎵 |
| `.spotify` | Download your favorite tracks or playlists 🎧 |
| `.ss` | Web page screenshot |
| `.status` | Automatically manage the viewing of WhatsApp statuses. |
| `.sticker` | Turn any image or video into a cool sticker! Videos with sound become audio stickers; use sticker mute for a silent one. |
| `.stop` | Stop a filter in this chat. ⏹️ |
| `.story` | Download Instagram stories for the specified username. If multiple stories are available, a list will be provided for selection. |
| `.tag` | Tag members in the group based on your choice. Use 'all' to mention every member, 'admin' to mention only group admins, 'notadmin' to mention non-admin members, or provide a custom message to be sent along with the mentions. |
| `.tiktok` | Download TikTok videos without that annoying watermark! 🎬 |
| `.time` | find time by timeZone or name or shortcode |
| `.tog` | Enable or disable a bot command. |
| `.trim` | Trim video/audio |
| `.trt` | Translate any text instantly with Google Translate! 🌍 |
| `.tts` | text to speach |
| `.twitter` | Grab videos from Twitter (X) in a snap! 🐦 |
| `.unblock` | Unblocks the specified user. |
| `.unmute` | Everyone can send messages again. 🔓 |
| `.upload` | Download media from a provided URL. For shortened Google Images URLs, the direct image URL is retrieved automatically. |
| `.url` | Upload your media and get a direct link! 🔗 |
| `.video` | Download videos from YouTube in high quality! 🎥 |
| `.vote` | Initiate a vote in a WhatsApp group. |
| `.vv` | Recover a view-once image, video, audio or text |
| `.warn` | Warn a user in the group chat. This command increases a user's warning count. If the count exceeds the limit, the user will be kicked from the group. Use 'warn reset' to clear a user's warnings. |
| `.weather` | weather info |
| `.welcome` | Send a welcome message to new members |
| `.whois` | Displays the profile picture and additional information (e.g., about, status) of a user or group. |
| `.yami` | Displays the list of commands that are currently allowed in this chat. |
| `.yta` | Download YouTube audio |
| `.yts` | Search for any video on YouTube! 🔍 |
| `.ytv` | Download YouTube video |
| `.zushi` | Allows you to enable specific commands for use by others in the chat. |

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `PHONE_NUMBER` | Yes | Bot number with country code, no `+`. Example: `91XXXXXXXXXX` |
| `OWNER_NUMBER` | No | Owner number with country code |
| `BOT_NAME` | No | Bot name, default `Tech God` |
| `PREFIX` | No | Command prefix, default `.` |
| `ALWAYS_ONLINE` | No | `true` / `false` |
| `AUTO_STATUS_SEEN` | No | `true` / `false` |
| `AUTO_STATUS_REACT` | No | `true` / `false` |
| `STATUS_REACT_EMOJI` | No | Any emoji, default 💚 |
| `AUTO_READ_MESSAGES` | No | `true` / `false` |
| `AUTO_CALL_REJECT` | No | `true` / `false` |
| `CALL_REJECT_MESSAGE` | No | Message sent after rejecting a call |
| `MAX_DOWNLOAD_MB` | No | Max video size, default `50` |

## Deploy on Render (Easy Method)

1. Fork this repository to your GitHub account.
2. Open [render.com](https://render.com) and sign in with GitHub.
3. Click **New +** > **Blueprint**, select your forked repository. Render reads `render.yaml` automatically.
   - Or click the **Deploy to Render** button above.
4. Set `PHONE_NUMBER` to your WhatsApp number with country code (example `91XXXXXXXXXX`).
5. Click **Apply / Deploy** and wait for the build to finish.
6. Open the service **Logs**. You will see an 8-character pairing code.
7. On your phone: **WhatsApp > Linked devices > Link device > Link with phone number instead**, enter the code.
8. Done. Send `.menu` to the bot number to test.

> **Important:** Render free services sleep and the filesystem is temporary, so the `session` folder can be lost on restart and you may need to pair again. For 24x7 use, use a paid Render instance with a persistent disk, a VPS, or Google Cloud (see below).

## Deploy on Google Cloud (Alternative)

1. Create a project in [Google Cloud Console](https://console.cloud.google.com).
2. Use **Cloud Run** with this repository's `Dockerfile`, or a small **Compute Engine** VM.
3. Set the same environment variables listed above.
4. On a VM: `git clone`, `npm install`, set variables, then `npm start`. Keep it running with `pm2 start index.js`.
5. Read the pairing code from the logs and link your phone as above.

The included `Dockerfile` installs `yt-dlp` and `ffmpeg`, which makes `.insta` downloads most reliable.

## Run Locally / Termux

```bash
git clone https://github.com/techgod143/TECH-GOD.git
cd TECH-GOD
npm install
PHONE_NUMBER=91XXXXXXXXXX npm start
```

Install `yt-dlp` for best download results: `pip install -U yt-dlp`

## Optional API Keys

Set these variables only for the commands you want: `GEMINI_API_KEY` (.gemini), `OPENAI_API_KEY` (.gpt, .dall), `GROQ_API_KEY` (.groq), `OPENROUTER_API_KEY` (.or), `REMOVEBG_API_KEY` (.rmbg), `OMDB_API_KEY` (.movie), `SPOTIFY_API_KEY` (.spotify). Without a key, the bot replies telling you which variable to set.

Some commands depend on server tools: downloaders need `yt-dlp`, media conversion/sticker needs `ffmpeg`. Both are installed by the included `Dockerfile`. A few commands are basic/placeholder where WhatsApp or the external service limits support (for example channel react, group status, inactive detection); the bot replies honestly instead of faking success.

## Notes

- Instagram downloads work for public posts/reels. Private posts and rate-limited requests can fail; the bot replies with an error message instead of crashing.
- Use your own number responsibly. Automated use can risk a WhatsApp ban.
- Session data is stored in the `session` folder. Never share it with anyone.

<div align="center">

**Code • Music • Friendship**

</div>
