// Tech God - Tech God - WhatsApp Bot configuration
// All settings are controlled with environment variables.
const bool = (value, fallback) => {
  if (value === undefined || value === '') return fallback;
  return ['true', '1', 'yes', 'on'].includes(String(value).toLowerCase());
};

module.exports = {
  botName: process.env.BOT_NAME || 'Tech God',
  prefix: process.env.PREFIX || '.',
  ownerNumber: (process.env.OWNER_NUMBER || '').replace(/\D/g, ''),
  phoneNumber: (process.env.PHONE_NUMBER || '').replace(/\D/g, ''),
  sessionId: process.env.SESSION_ID || '',
  alwaysOnline: bool(process.env.ALWAYS_ONLINE, true),
  autoStatusSeen: bool(process.env.AUTO_STATUS_SEEN, true),
  autoStatusReact: bool(process.env.AUTO_STATUS_REACT, true),
  statusReactEmoji: process.env.STATUS_REACT_EMOJI || '💚',
  autoReadMessages: bool(process.env.AUTO_READ_MESSAGES, true),
  autoCallReject: bool(process.env.AUTO_CALL_REJECT, true),
  callRejectMessage:
    process.env.CALL_REJECT_MESSAGE ||
    'Sorry, calls are not accepted right now. Please send a message.',
  maxDownloadMb: Number(process.env.MAX_DOWNLOAD_MB || 50),
};
