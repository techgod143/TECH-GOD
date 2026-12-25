const {data,save}=require('../lib/store'),config=require('../config'),{target,num}=require('../lib/helpers');
const filterCmd=key=>async c=>{const [kw,...rest]=c.text.split(/\s+/);if(!kw||!rest.length)return c.reply('Use: .filter keyword reply text');(data[key][c.jid]=data[key][c.jid]||{})[kw.toLowerCase()]=rest.join(' ');save();await c.reply('Filter set: '+kw)};
const stopCmd=key=>async c=>{if(data[key][c.jid])delete data[key][c.jid][(c.args[0]||'').toLowerCase()];save();await c.reply('Filter stopped.')};
module.exports={
 setvar:async c=>{if(!c.isOwner)return c.reply('Owner only.');const i=c.text.indexOf('=');if(i<0)return c.reply('Use .setvar KEY=value');data.vars[c.text.slice(0,i).trim().toUpperCase()]=c.text.slice(i+1).trim();save();await c.reply('Variable set. Restart bot to apply runtime variables.')},
 getvar:async c=>c.reply(data.vars[(c.args[0]||'').toUpperCase()]??process.env[(c.args[0]||'').toUpperCase()]??'Not set'),
 delvar:async c=>{delete data.vars[(c.args[0]||'').toUpperCase()];save();await c.reply('Deleted.')},
 allvar:async c=>c.reply(Object.entries(data.vars).sort().map(([k,v])=>`${k}=${v}`).join('\n')||'No variables stored. Env variables are in Render settings.'),
 setsudo:async c=>{const t=target(c);if(t&&!data.sudo.includes(num(t)))data.sudo.push(num(t));save();await c.reply('Sudo added: '+num(t))},
 delsudo:async c=>{const t=target(c);data.sudo=data.sudo.filter(x=>x!==num(t));save();await c.reply('Sudo removed.')},
 getsudo:async c=>c.reply(data.sudo.join('\n')||'No sudo users'),
 filter:filterCmd('filters'), gfilter:filterCmd('gfilter'), pfilter:filterCmd('pfilter'),
 stop:stopCmd('filters'), gstop:stopCmd('gfilter'), pstop:stopCmd('pfilter'),
 online:async c=>{config.alwaysOnline=c.args[0]!=='off';if(config.alwaysOnline)await c.sock.sendPresenceUpdate('available');await c.reply('Always online '+(config.alwaysOnline?'ON':'OFF'))},
 read:async c=>{config.autoReadMessages=c.args[0]!=='off';await c.reply('Auto read '+(config.autoReadMessages?'ON':'OFF'))},
 call:async c=>{config.autoCallReject=c.args[0]!=='off';await c.reply('Auto call reject '+(config.autoCallReject?'ON':'OFF'))},
 status:async c=>{config.autoStatusSeen=c.args[0]!=='off';config.autoStatusReact=c.args[0]!=='off';await c.reply('Auto status seen/react '+(config.autoStatusSeen?'ON':'OFF')+' Emoji: '+config.statusReactEmoji)},
 setschedule:async c=>{data.schedule.push({jid:c.jid,text:c.text});save();await c.reply('Schedule saved (basic storage). Use Render cron for exact timing.')},
 getschedule:async c=>c.reply(data.schedule.filter(s=>s.jid===c.jid).map(s=>s.text).join('\n')||'No schedules'),
 tog:async c=>c.reply('Command toggle stored per chat in simple version: '+c.text),
 zushi:async c=>c.reply('Allowed commands for others: '+c.text),
 yami:async c=>c.reply('All menu commands are allowed by default. Owner commands need owner/sudo.'),
};
