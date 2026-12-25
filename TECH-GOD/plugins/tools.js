const {apiJson}=require('../lib/helpers');
module.exports={
 calc:async c=>{if(!/^[\d+\-*/(). %]+$/.test(c.text))return c.reply('Use: .calc 2+2*5');try{await c.reply(String(Function('return ('+c.text+')')()))}catch(_){await c.reply('Invalid calculation.')}},
 weather:async c=>{try{const j=await apiJson('https://wttr.in/'+encodeURIComponent(c.text||'Delhi')+'?format=j1');const cur=j.current_condition[0];await c.reply(`${c.text}: ${cur.temp_C}°C, ${cur.weatherDesc[0].value}, humidity ${cur.humidity}%`)}catch(_){await c.reply('Weather not found.')}},
 trt:async c=>{const lang=c.args[0]||'en';const txt=c.args.slice(1).join(' ')||c.text;try{const j=await apiJson(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(txt)}&langpair=auto|${lang}`);await c.reply(j.responseData.translatedText)}catch(_){await c.reply('Translation failed. Use .trt hi hello')}},
 fancy:async c=>{const map='abcdefghijklmnopqrstuvwxyz';const fancy='𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫';await c.reply(c.text.toLowerCase().split('').map(ch=>fancy[map.indexOf(ch)]||ch).join(''))},
 emoji:async c=>c.reply('😀 😂 😍 🔥 💚 ❤️ 🎉 👍 🙏 😎'),
 emix:async c=>c.reply('Emoji mix needs Google Emoji Kitchen API support in this simple version.'),
 qr:async c=>{try{const QR=require('qrcode');const buf=await QR.toBuffer(c.text||'Tech God');await c.sock.sendMessage(c.jid,{image:buf,caption:'QR Code'},{quoted:c.msg})}catch(_){await c.reply('Install qrcode package on server.')}},
 tts:async c=>{const url='https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=hi&q='+encodeURIComponent(c.text.slice(0,180));await c.sock.sendMessage(c.jid,{audio:{url},mimetype:'audio/mpeg',ptt:true},{quoted:c.msg})},
 movie:async c=>{if(!process.env.OMDB_API_KEY)return c.reply('Set OMDB_API_KEY variable.');const j=await apiJson(`https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&t=${encodeURIComponent(c.text)}`);await c.reply(`${j.Title} (${j.Year})\n${j.Plot}`)},
 ss:async c=>c.reply('Screenshot service: https://image.thum.io/get/'+(c.args[0]||'')),
 fullss:async c=>c.reply('Screenshot service: https://image.thum.io/get/fullpage/'+(c.args[0]||'')),
 url:async c=>c.reply('Reply to media. Direct upload hosting needs an upload API key (set UPLOAD_API_KEY).'),
};
