const fs=require('fs'),path=require('path'),{execFile}=require('child_process');
const config=require('../config');
const num=j=>(j||'').split('@')[0].split(':')[0];
const toJid=v=>{v=String(v||'').trim();if(v.includes('@'))return v;const n=v.replace(/\D/g,'');return n?n+'@s.whatsapp.net':null};
function target(ctx){const m=ctx.msg.message?.extendedTextMessage?.contextInfo;return m?.mentionedJid?.[0]||m?.participant||toJid(ctx.args[0])}
function download(url,audio=false){return new Promise((res,rej)=>{const dir=path.join(__dirname,'..','downloads');fs.mkdirSync(dir,{recursive:true});const out=path.join(dir,`dl-${Date.now()}.${audio?'mp3':'mp4'}`);const a=audio?['-x','--audio-format','mp3','--no-playlist','-o',out,url]:['-f','mp4/best','--no-playlist','-o',out,url];execFile('yt-dlp',a,{timeout:180000},e=>e?rej(e):fs.existsSync(out)?res(out):rej(new Error('not found')))})}
async function sendDownload(ctx,url,audio=false){if(!url)return ctx.reply('Send a link or search text.');await ctx.reply('Downloading, please wait...');try{const f=await download(url,audio);const mb=fs.statSync(f).size/1048576;if(mb>config.maxDownloadMb){fs.unlinkSync(f);return ctx.reply(`File too large (${mb.toFixed(1)} MB). Limit ${config.maxDownloadMb} MB.`)}await ctx.sock.sendMessage(ctx.jid,audio?{audio:fs.readFileSync(f),mimetype:'audio/mpeg'}:{video:fs.readFileSync(f),caption:`Downloaded by ${config.botName}`},{quoted:ctx.msg});fs.unlinkSync(f)}catch(e){await ctx.reply('Download failed. Link may be private or the site blocked the request. yt-dlp must be installed on the server.')}}
async function apiJson(url,opts){const r=await fetch(url,opts);if(!r.ok)throw new Error('API '+r.status);return r.json()}
module.exports={num,toJid,target,download,sendDownload,apiJson};
