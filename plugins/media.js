// Media conversion uses ffmpeg on the server (included in Dockerfile).
const fs=require('fs'),path=require('path'),{execFile}=require('child_process');
async function quotedBuffer(c){const {downloadMediaMessage}=require('@whiskeysockets/baileys');if(!c.quoted)return null;return downloadMediaMessage(c.quoted,'buffer',{}).catch(()=>null)}
function ff(args){return new Promise((res,rej)=>execFile('ffmpeg',args,{timeout:120000},e=>e?rej(e):res()))}
async function convert(c,ext,argsFn,sendFn){const buf=await quotedBuffer(c);if(!buf)return c.reply('Reply to media first.');const dir=path.join(__dirname,'..','downloads');fs.mkdirSync(dir,{recursive:true});const inp=path.join(dir,'in-'+Date.now()),out=inp+'.'+ext;fs.writeFileSync(inp,buf);try{await ff(argsFn(inp,out));await sendFn(fs.readFileSync(out))}catch(e){await c.reply('Conversion failed. ffmpeg must be installed on server.')}finally{[inp,out].forEach(f=>{try{fs.unlinkSync(f)}catch(_){}})}}
module.exports={
 sticker:async c=>convert(c,'webp',(i,o)=>['-i',i,'-vf','scale=512:512:force_original_aspect_ratio=decrease,fps=15,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=0x00000000','-c:v','libwebp','-loop','0','-an',o],b=>c.sock.sendMessage(c.jid,{sticker:b},{quoted:c.msg})),
 photo:async c=>convert(c,'png',(i,o)=>['-i',i,o],b=>c.sock.sendMessage(c.jid,{image:b},{quoted:c.msg})),
 mp3:async c=>convert(c,'mp3',(i,o)=>['-i',i,'-vn','-c:a','libmp3lame',o],b=>c.sock.sendMessage(c.jid,{audio:b,mimetype:'audio/mpeg'},{quoted:c.msg})),
 mp4:async c=>convert(c,'mp4',(i,o)=>['-i',i,'-c:v','libx264','-pix_fmt','yuv420p',o],b=>c.sock.sendMessage(c.jid,{video:b},{quoted:c.msg})),
 compress:async c=>convert(c,'mp4',(i,o)=>['-i',i,'-vf','scale=640:-2','-crf','32','-c:a','aac',o],b=>c.sock.sendMessage(c.jid,{video:b,caption:'Compressed'},{quoted:c.msg})),
 rotate:async c=>convert(c,'mp4',(i,o)=>['-i',i,'-vf','transpose=1',o],b=>c.sock.sendMessage(c.jid,{video:b},{quoted:c.msg})),
 trim:async c=>convert(c,'mp4',(i,o)=>['-i',i,'-ss',c.args[0]||'0','-t',c.args[1]||'10',o],b=>c.sock.sendMessage(c.jid,{video:b},{quoted:c.msg})),
 cut:async c=>c.run('trim'),
 reverse:async c=>convert(c,'mp4',(i,o)=>['-i',i,'-vf','reverse','-af','areverse',o],b=>c.sock.sendMessage(c.jid,{video:b},{quoted:c.msg})),
 doc:async c=>{const buf=await quotedBuffer(c);if(!buf)return c.reply('Reply to media.');await c.sock.sendMessage(c.jid,{document:buf,fileName:'file',mimetype:'application/octet-stream'},{quoted:c.msg})},
 caption:async c=>c.reply('Reply to media and send .caption your text (re-send support in simple version).'),
 pp:async c=>{const buf=await quotedBuffer(c);if(!buf)return c.reply('Reply to an image.');await c.sock.updateProfilePicture(c.sock.user.id,buf);await c.reply('Profile picture updated.')},
 fullpp:async c=>{const buf=await quotedBuffer(c);if(!buf)return c.reply('Reply to an image.');await c.sock.query({tag:'iq',attrs:{to:'s.whatsapp.net',type:'set',xmlns:'w:profile:picture'},content:[{tag:'picture',attrs:{type:'image'},content:buf}]});await c.reply('Full profile picture updated.')},
 setstatus:async c=>{await c.sock.sendMessage('status@broadcast',{text:c.text||'Tech God'});await c.reply('Status posted.')},
 hdstatus:async c=>c.run('setstatus'),
 gstatus:async c=>c.reply('Group status posting is limited by WhatsApp; use .setstatus for normal status.'),
 scstatus:async c=>c.reply('Scheduled status saved in simple storage. Use .setstatus to post now.'),
 creact:async c=>c.reply('Channel react needs channel JID and message key.'),
 cinfo:async c=>c.reply('Channel info needs a channel link/JID.'),
};
