const fs=require('fs'),path=require('path'),{execFile}=require('child_process');
const config=require('../config');
const num=j=>(j||'').split('@')[0].split(':')[0];
const toJid=v=>{v=String(v||'').trim();if(v.includes('@'))return v;const n=v.replace(/\D/g,'');return n?n+'@s.whatsapp.net':null};
function target(ctx){const m=ctx.msg.message?.extendedTextMessage?.contextInfo;return m?.mentionedJid?.[0]||m?.participant||toJid(ctx.args[0])}
function run(cmd,args,timeout=300000){return new Promise((res,rej)=>execFile(cmd,args,{timeout,maxBuffer:1024*1024*8},e=>e?rej(e):res()))}
// WhatsApp only plays H.264 + AAC MP4 with yuv420p. Instagram/YouTube often
// serve VP9/AV1/HEVC or a WebM stream renamed .mp4, which downloads fine but
// will not play in WhatsApp. Always re-encode video downloads to a
// WhatsApp-safe MP4 (faststart so playback starts immediately).
async function probeCodecs(file){
  return new Promise((res)=>{
    execFile('ffprobe',['-v','error','-show_entries','stream=codec_name,width','-of','csv=p=0',file],{timeout:30000},(e,o)=>res(e?'':o));
  });
}
async function toWhatsAppMp4(file){
  // Skip re-encoding when the file is already WhatsApp-safe H.264/AAC.
  // Re-encoding on a free-tier CPU pins it at 100% for minutes.
  const probe=await probeCodecs(file);
  if(/h264/.test(probe)&&/aac/.test(probe)){console.log('Video already H.264/AAC, skipping re-encode.');return file}
  console.log('Re-encoding video to WhatsApp-safe MP4:',probe.trim().replace(/\n/g,' '));
  const out=file.replace(/\.mp4$/,'')+'-wa.mp4';
  await run('ffmpeg',['-y','-i',file,'-vf',"scale='min(720,iw)':-2",'-c:v','libx264','-preset','ultrafast','-crf','26','-pix_fmt','yuv420p','-profile:v','high','-c:a','aac','-b:a','128k','-movflags','+faststart',out],240000);
  fs.unlinkSync(file);
  fs.renameSync(out,file);
  return file;
}
async function download(url,audio=false){
  const dir=path.join(__dirname,'..','downloads');fs.mkdirSync(dir,{recursive:true});
  const out=path.join(dir,`dl-${Date.now()}.${audio?'mp3':'mp4'}`);
  const a=audio
    ?['-x','--audio-format','mp3','--no-playlist','-o',out,url]
    :['-f','bv*[vcodec^=avc1]+ba[acodec^=mp4a]/b[ext=mp4]/best','--merge-output-format','mp4','--no-playlist','-o',out,url];
  console.log('Download started:',url);await run('yt-dlp',a,120000);console.log('Download finished, size MB:',(fs.statSync(out).size/1048576).toFixed(1));
  if(!fs.existsSync(out))throw new Error('not found');
  if(!audio)await toWhatsAppMp4(out);
  return out;
}
async function sendDownload(ctx,url,audio=false){if(!url)return ctx.reply('Send a link or search text.');await ctx.reply('Downloading, please wait...');try{const f=await download(url,audio);const mb=fs.statSync(f).size/1048576;if(mb>config.maxDownloadMb){fs.unlinkSync(f);return ctx.reply(`File too large (${mb.toFixed(1)} MB). Limit ${config.maxDownloadMb} MB.`)}await ctx.sock.sendMessage(ctx.jid,audio?{audio:fs.readFileSync(f),mimetype:'audio/mpeg'}:{video:fs.readFileSync(f),mimetype:'video/mp4',caption:`Downloaded by ${config.botName}`},{quoted:ctx.msg});fs.unlinkSync(f)}catch(e){console.log('Download error:',e.message);await ctx.reply('Download failed. Link may be private or the site blocked the request. yt-dlp must be installed on the server.')}}
async function apiJson(url,opts){const r=await fetch(url,opts);if(!r.ok)throw new Error('API '+r.status);return r.json()}
module.exports={num,toJid,target,download,sendDownload,apiJson};
