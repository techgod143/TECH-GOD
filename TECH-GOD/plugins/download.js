const {sendDownload,apiJson}=require('../lib/helpers');
const dl=(audio=false)=>async c=>sendDownload(c,c.args[0],audio);
module.exports={
 insta:dl(), ig:async c=>c.reply('Use .insta <link> to download. Profile search needs Instagram login/API.'),
 fb:dl(), tiktok:dl(), twitter:dl(), reddit:dl(), pinterest:dl(), mediafire:dl(), upload:dl(),
 video:async c=>sendDownload(c,c.text.startsWith('http')?c.text:'ytsearch1:'+c.text),
 ytv:async c=>sendDownload(c,c.text.startsWith('http')?c.text:'ytsearch1:'+c.text),
 song:async c=>sendDownload(c,c.text.startsWith('http')?c.text:'ytsearch1:'+c.text,true),
 play:async c=>sendDownload(c,'ytsearch1:'+c.text,true),
 yta:async c=>sendDownload(c,c.text.startsWith('http')?c.text:'ytsearch1:'+c.text,true),
 yts:async c=>{try{const {execFile}=require('child_process');execFile('yt-dlp',['--flat-playlist','--print','%(title)s\n%(webpage_url)s','ytsearch5:'+c.text],(e,o)=>c.reply(e?'yt-dlp not installed on server.':o.slice(0,3000)))}catch(e){await c.reply('Search failed.')}},
 find:async c=>c.reply('Song recognition needs an API key. Set AUDD_API_KEY in variables.'),
 story:async c=>c.reply('Instagram stories need login cookies. Set INSTAGRAM_COOKIES on server, then use yt-dlp story URL with .insta.'),
 img:async c=>c.reply('Image search: https://www.pinterest.com/search/pins/?q='+encodeURIComponent(c.text)),
 apk:async c=>c.reply('APK search: https://www.apkmirror.com/?post_type=app_release&searchtype=apk&s='+encodeURIComponent(c.text)),
 spotify:async c=>{if(!process.env.SPOTIFY_API_KEY)return c.reply('Set SPOTIFY_API_KEY variable to enable Spotify downloads.');await sendDownload(c,c.args[0],true)},
};
