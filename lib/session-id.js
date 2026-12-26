// Session ID support: pack the WhatsApp session folder into one string
// (SESSION_ID variable) and restore it on the next start, so redeploys
// and restarts on cloud hosts do not force pairing again.
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const PREFIX = 'TECHGOD~';

function encodeSession(sessionDir) {
  if (!fs.existsSync(sessionDir)) return null;
  const files = {};
  for (const name of fs.readdirSync(sessionDir)) {
    const file = path.join(sessionDir, name);
    if (fs.statSync(file).isFile()) files[name] = fs.readFileSync(file).toString('base64');
  }
  if (!files['creds.json']) return null;
  const json = JSON.stringify({ v: 1, files });
  return PREFIX + zlib.deflateSync(Buffer.from(json)).toString('base64');
}

function restoreSession(sessionDir, sessionId) {
  if (!sessionId) return false;
  try {
    const raw = String(sessionId).trim().replace(/^TECHGOD~/, '');
    const json = zlib.inflateSync(Buffer.from(raw, 'base64')).toString('utf8');
    const { files } = JSON.parse(json);
    if (!files || !files['creds.json']) return false;
    fs.mkdirSync(sessionDir, { recursive: true });
    for (const [name, base64] of Object.entries(files)) {
      // Only plain file names, never paths.
      if (name.includes('/') || name.includes('\\') || name.includes('..')) continue;
      fs.writeFileSync(path.join(sessionDir, name), Buffer.from(base64, 'base64'));
    }
    return true;
  } catch (e) {
    console.log('SESSION_ID restore failed:', e.message);
    return false;
  }
}

module.exports = { encodeSession, restoreSession };
