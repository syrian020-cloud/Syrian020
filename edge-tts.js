/* EdgeTTS — better TTS over the internet, with graceful fallback.
 *
 * Internet sources tried in order (per session):
 *  1. Native Capacitor plugin "EdgeTTS" (APK only): real Microsoft neural
 *     voices (e.g. fr-FR-DeniseNeural), synthesized to a cache file.
 *  2. ResponsiveVoice getvoice.php: playable MP3 URL, no key needed.
 * If every internet source fails, callers should fall back to device TTS.
 * A failed source is skipped for REVIVE_MS before being retried, so a
 * transient outage does not cost a slow timeout on every tap.
 *
 * API:
 *   EdgeTTS.enabled()        -> bool (persisted in localStorage 'edge_tts')
 *   EdgeTTS.setEnabled(v)
 *   EdgeTTS.supported()      -> enabled && online && an alive source exists
 *   EdgeTTS.audio(text,lang) -> Promise<{url}> (cached, deduped)
 *   EdgeTTS.play(text,lang)  -> Promise resolving when playback ends
 *   EdgeTTS.playUrl(url)     -> same for a cached URL
 *   EdgeTTS.stop()           -> pause current audio
 *   EdgeTTS.down             -> true while every source is marked dead
 *   EdgeTTS.lastError        -> aggregated reason of the last full failure
 *   EdgeTTS.voices/rates     -> {fr,ar,en}
 */
(function () {
  'use strict';

  var api = {
    down: false,
    lastError: '',
    voices: {
      fr: 'fr-FR-DeniseNeural', ar: 'ar-SY-AmanyNeural', en: 'en-US-JennyNeural',
      es: 'es-ES-ElviraNeural', de: 'de-DE-KatjaNeural', pt: 'pt-PT-RaquelNeural',
      ru: 'ru-RU-SvetlanaNeural', fa: 'fa-IR-DilaraNeural', tr: 'tr-TR-EmelNeural',
      it: 'it-IT-ElsaNeural', nl: 'nl-NL-ColetteNeural', zh: 'zh-CN-XiaoxiaoNeural',
      ja: 'ja-JP-NanamiNeural', ko: 'ko-KR-SunHiNeural', el: 'el-GR-NestorasNeural',
      ur: 'ur-PK-UzmaNeural',
      th: 'th-TH-PremwadeeNeural', vi: 'vi-VN-HoaiMyNeural', hi: 'hi-IN-SwaraNeural',
      ka: 'ka-GE-EkaNeural', he: 'he-IL-AvriNeural',
      pl: 'pl-PL-ZofiaNeural', uk: 'uk-UA-PolinaNeural', sv: 'sv-SE-SofieNeural',
      bn: 'bn-BD-NabanitaNeural', id: 'id-ID-GadisNeural', ms: 'ms-MY-YasminNeural',
      tl: 'fil-PH-BlessicaNeural', ro: 'ro-RO-AlinaNeural', hu: 'hu-HU-NoemiNeural',
      cs: 'cs-CZ-VlastaNeural', bg: 'bg-BG-KalinaNeural', hr: 'hr-HR-GabrijelaNeural',
      sr: 'sr-RS-SophieNeural', da: 'da-DK-JeppeNeural', nb: 'nb-NO-PernilleNeural',
      fi: 'fi-FI-NooraNeural', mn: 'mn-MN-YesuiNeural', sw: 'sw-KE-ZuriNeural',
      zu: 'zu-ZA-ThandoNeural', am: 'am-ET-MekdesNeural', is: 'is-IS-GudrunNeural',
      sq: 'sq-AL-AnilaNeural', lt: 'lt-LT-OnaNeural', lv: 'lv-LV-NilsNeural',
      et: 'et-EE-AnuNeural', yo: 'en-NG-EzinneNeural'
    },
    rates: {
      fr: '-8%', ar: '0%', en: '0%', es: '0%', de: '0%', pt: '0%',
      ru: '0%', fa: '0%', tr: '0%', it: '0%', nl: '0%', zh: '0%',
      ja: '0%', ko: '0%', el: '0%', ur: '0%'
    }
  };
  var RV_TL = { fr: 'fr', ar: 'ar', en: 'en-US', es: 'es', de: 'de', pt: 'pt', ru: 'ru', fa: 'fa', tr: 'tr', it: 'it', nl: 'nl', zh: 'zh-CN', ja: 'ja', ko: 'ko', el: 'el', ur: 'ur',
    th: 'th', vi: 'vi', hi: 'hi', he: 'he', pl: 'pl', sv: 'sv', id: 'id', bn: 'bn',
    ms: 'ms', tl: 'fil', ro: 'ro', hu: 'hu', cs: 'cs', da: 'da', nb: 'no', fi: 'fi',
    is: 'is', sq: 'sq', lt: 'lt', lv: 'lv', et: 'et', sw: 'sw', am: 'am', mn: 'mn',
    yo: 'en-NG', zu: 'zu', ka: 'ka', hy: 'hy', uk: 'uk', bg: 'bg', hr: 'hr', sr: 'sr' };
  var RV_RATE = '0.47';
  var CACHE_MAX = 60;
  var FETCH_TIMEOUT_MS = 25000;
  var PLAY_START_TIMEOUT_MS = 15000;
  var REVIVE_MS = 120000;

  var cache = {};
  var cacheOrder = [];
  var pending = {};
  var curAudio = null;
  var curFin = null;
  var deadSrc = {}; // source name -> timestamp of last failure

  function stoppedErr() { var e = new Error('stopped'); e.stopped = true; return e; }

  function enabled() {
    try { return localStorage.getItem('edge_tts') !== '0'; } catch (e) { return true; }
  }
  function setEnabled(v) {
    try { localStorage.setItem('edge_tts', v ? '1' : '0'); } catch (e) {}
    if (v) { api.down = false; api.lastError = ''; deadSrc = {}; }
  }
  function plugin() {
    return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.EdgeTTS) || null;
  }
  function reviveDue() {
    var newest = 0;
    for (var k in deadSrc) { if (deadSrc[k] > newest) newest = deadSrc[k]; }
    return !!newest && (Date.now() - newest) > REVIVE_MS;
  }
  function aliveSrcs() {
    var now = Date.now();
    var out = [];
    if (plugin() && !(deadSrc.edge && now - deadSrc.edge < REVIVE_MS)) out.push('edge');
    if (!(deadSrc.wss && now - deadSrc.wss < REVIVE_MS)) out.push('wss');
    if (!(deadSrc.rv && now - deadSrc.rv < REVIVE_MS)) out.push('rv');
    return out;
  }
  function supported() {
    if (!enabled()) return false;
    if (navigator.onLine === false) return false;
    if (api.down) {
      if (reviveDue()) { api.down = false; deadSrc = {}; }
      else return false;
    }
    return !!plugin() || typeof Audio !== 'undefined';
  }

  function rvUrl(text, lang) {
    return 'https://responsivevoice.org/responsivevoice/getvoice.php?text=' + encodeURIComponent(text) +
      '&tl=' + (RV_TL[lang] || 'fr') + '&sv=g1&vn=&pitch=0.5&rate=' + RV_RATE + '&vol=1&gender=female';
  }

  function fileUrl(path) {
    if (window.Capacitor && window.Capacitor.convertFileSrc) {
      return window.Capacitor.convertFileSrc('file://' + path);
    }
    return 'file://' + path;
  }

  function errText(e) {
    if (!e) return 'unknown';
    var s = e.message || e.errorMessage || e;
    return String(s).slice(0, 140);
  }

var EDGE_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
var EDGE_CHROMIUM = '143.0.3650.75';
var edgeCache = {};
var edgePending = {};
function edgeRand(){ var s = ''; for(var i = 0; i < 32; i++) s += '0123456789abcdef'[Math.floor(Math.random() * 16)]; return s; }
/* v2 Sec-MS-GEC (CS64 + SHA-256 variant) — port of edge-tts DRM */
var EDGE_SHA256_INITIAL = [0x6A09E667,0xBB67AE85,0x3C6EF372,0xA54FF53A,0x510E527F,0x9B05688C,0x1F83D9AB,0x5BE0CD19];
var EDGE_SHA256_STATE = [0xFD9FBEA2,0x91243CE7,0xBE499094,0xCD2E1E0A,0x6C006F49,0x04BD35AB,0xFEB0A7E4,0x03EFFBD2];
var EDGE_SHA256_SCHEDULE = [0xEB24BF9E,0x1558691F,0xA0C09EE2,0x0CFA32BA,0xA622EE8C,0xD1DD9491,0xC0DD25A0,0xF9E70AB6,0xF0C31573,0x7058CE4E,0x7188E606,0x00E5AB33,0xD258B060,0x72766564];
var EDGE_SHA256_ROUND_CONSTANTS = [
  0x428A2F98,0x71374491,0xB5C0FBCF,0xE9B5DBA5,0x3956C25B,0x59F111F1,0x923F82A4,0xAB1C5ED5,
  0xD807AA98,0x12835B01,0x243185BE,0x550C7DC3,0x72BE5D74,0x80DEB1FE,0x9BDC06A7,0xC19BF174,
  0xE49B69C1,0xEFBE4786,0x0FC19DC6,0x240CA1CC,0x2DE92C6F,0x4A7484AA,0x5CB0A9DC,0x76F988DA,
  0x983E5152,0xA831C66D,0xB00327C8,0xBF597FC7,0xC6E00BF3,0xD5A79147,0x06CA6351,0x14292967,
  0x27B70A85,0x2E1B2138,0x4D2C6DFC,0x53380D13,0x650A7354,0x766A0ABB,0x81C2C92E,0x92722C85,
  0xA2BFE8A1,0xA81A664B,0xC24B8B70,0xC76C51A3,0xD192E819,0xD6990624,0xF40E3585,0x106AA070,
  0x19A4C116,0x1E376C08,0x2748774C,0x34B0BCB5,0x391C0CB3,0x4ED8AA4A,0x5B9CCA4F,0x682E6FF3,
  0x748F82EE,0x78A5636F,0x84C87814,0x8CC70208,0x90BEFFFA,0xA4506CEB,0xBEF9A3F7,0xC67178F2];
var EDGE_SHA256_ADJUSTMENT = 0xC9DC06A7;
var EDGE_SIGMA0_ADJUSTMENT = 0x059C0B80;
var EDGE_SIGMA1_ADJUSTMENT = 0x000B92C0;
var EDGE_BLOCK_CONSTANTS = EDGE_SHA256_ROUND_CONSTANTS.slice(0,14).concat([EDGE_SHA256_ADJUSTMENT], EDGE_SHA256_ROUND_CONSTANTS.slice(15));
var EDGE_CS64_COEFF = [
  [0xE82E91B1,0xB32700D0],[0x44DE24C6,0x88DFF51D],[0x3BEB65BC,0x29514038],[0xC89C5933,0xB328CBDF],
  [0x8D1EC211,0xD405B4D5],[0x314EF5D5,0x26E55F3C],[0xE92491B1,0x607801C6],[0xF0A5B9D5,0x82B2C1FB],
  [0x06064CF3,0xFA51A3DA],[0xDA79FA60,0x207CC464],[0xBED20560,0x3C3C74F3],[0x89F9C9F8,0xD2D14B61],
  [0x35FA38C6,0xBB04A2C1],[0xCB49E3C6,0xC5626167]];
var EDGE_CS64_FACTOR = 0x82893933;
var EDGE_CS64_ADJ0 = 0xF2F90B1A;
var EDGE_CS64_ADJ1 = 0x0B1A0000;
function eRol16(x){ x>>>=0; return ((x<<16)|(x>>>16))>>>0; }
function eRotr(x,n){ x>>>=0; return ((x>>>n)|(x<<(32-n)))>>>0; }
function eSig0(v){ return ((v>>>7)^(v<<25)^(v>>>18)^(v<<14)^(v>>>3))>>>0; }
function eSig1(v){ return ((v>>>17)^(v<<15)^(v>>>19)^(v<<13)^(v>>>10))>>>0; }
function eShaRounds(state, words, firstRound){
  var a=state[0],b=state[1],c=state[2],d=state[3],e=state[4],f=state[5],g=state[6],h=state[7];
  var K = firstRound===14 ? EDGE_BLOCK_CONSTANTS : EDGE_SHA256_ROUND_CONSTANTS;
  for(var i=firstRound;i<64;i++){
    var t1 = h + ((eRotr(e,6)^eRotr(e,11)^eRotr(e,25))>>>0) + ((g^(e&(f^g)))>>>0) + K[i] + words[i];
    var t2 = (((eRotr(a,2)^eRotr(a,13)^eRotr(a,22))>>>0) + ((a&b)|(c&(a|b))))>>>0;
    h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
  }
  return [a,b,c,d,e,f,g,h];
}
function eExpand(words, firstWord){
  for(var i=firstWord;i<64;i++){
    var x=words[i-2], y=words[i-15];
    var s1=((x>>>17)^(x<<15)^(x>>>19)^(x<<13)^(x>>>10))>>>0;
    var s0=((y>>>7)^(y<<25)^(y>>>18)^(y<<14)^(y>>>3))>>>0;
    words.push((s1+words[i-7]+s0+words[i-16])>>>0);
  }
}
function eShaInit(d){
  var words = new Array(14).fill(0);
  words.push(((d[0]<<16)|(d[1]<<8)|d[2])>>>0);
  words.push(((d[3]<<24)|(d[4]<<16)|(d[5]<<8)|d[6])>>>0);
  for(var i=16;i<30;i++){
    var value = EDGE_SHA256_SCHEDULE[i-16];
    if(i-2>=14) value += i===16 ? ((eSig1(words[14])^EDGE_SIGMA1_ADJUSTMENT)>>>0) : eSig1(words[i-2]);
    if(i-7>=14) value += words[i-7];
    if(i-15>=14) value += i===29 ? ((eSig0(words[14])^EDGE_SIGMA0_ADJUSTMENT)>>>0) : eSig0(words[i-15]);
    words.push(value>>>0);
  }
  words.push(((eSig1(words[28])+words[23]+eSig0(words[15])+words[14]+EDGE_SHA256_ADJUSTMENT-EDGE_SHA256_ROUND_CONSTANTS[14])>>>0));
  eExpand(words,31);
  var working = eShaRounds(EDGE_SHA256_STATE, words, 14);
  return EDGE_SHA256_INITIAL.map(function(x,i){ return (x+working[i])>>>0; });
}
function eShaDigest(data){
  var length = 57 + data.length;
  var zeros = (((55-length)%64)+64)%64;
  var padded = new Uint8Array(data.length-7 + 1 + zeros + 8);
  padded.set(data.subarray(7),0);
  var p = data.length-7;
  padded[p] = 0x80; p += 1 + zeros;
  var bitLen = length*8;
  for(var i=7;i>=0;i--){ padded[p+i] = bitLen & 0xff; bitLen = Math.floor(bitLen/256); }
  var state = eShaInit(data.subarray(0,7));
  var out = new Uint8Array(32);
  for(var off=0; off<padded.length; off+=64){
    var words=[];
    for(var w=0;w<16;w++) words.push(((padded[off+w*4]<<24)|(padded[off+w*4+1]<<16)|(padded[off+w*4+2]<<8)|padded[off+w*4+3])>>>0);
    eExpand(words,16);
    var working = eShaRounds(state, words, 0);
    state = state.map(function(x,i){ return (x+working[i])>>>0; });
  }
  state.forEach(function(v,i){ out[i*4]=(v>>>24)&255; out[i*4+1]=(v>>>16)&255; out[i*4+2]=(v>>>8)&255; out[i*4+3]=v&255; });
  return out;
}
function eWordsLe4(bytes){
  var n = bytes.length + ((4-(bytes.length%4))%4);
  if(!n) return [];
  var w=[];
  for(var i=0;i<n;i+=4) w.push((bytes[i]|((bytes[i+1]||0)<<8)|((bytes[i+2]||0)<<16)|((bytes[i+3]||0)<<24))>>>0);
  if(w.length%2) w.push(0);
  return w;
}
function eCs64(data, digest){
  var keyA = ((digest[0]|(digest[1]<<8)|(digest[2]<<16)|(digest[3]<<24))>>>0) | 1;
  var keyB = ((digest[4]|(digest[5]<<8)|(digest[6]<<16)|(digest[7]<<24))>>>0) | 1;
  var factors = [Math.imul(keyA,EDGE_CS64_FACTOR)>>>0, Math.imul(keyB,EDGE_CS64_FACTOR)>>>0];
  var terms = EDGE_CS64_COEFF.map(function(p,i){ return Math.imul(p[0],factors[i%2])>>>0; });
  var offsets = EDGE_CS64_COEFF.map(function(p){ return p[1]; });
  var dws = eWordsLe4(new Uint8Array([0].concat(Array.from(data))));
  dws.forEach(function(word,index){
    var term = Math.imul(word, index%2===0?keyA:keyB)>>>0;
    var offset = Math.imul(eRol16(word), index%2===0?0xEF0569FB:0xC31713DB)>>>0;
    if(index===0){ term = (term + Math.imul(EDGE_CS64_ADJ0,factors[0]))>>>0; offset = (offset + EDGE_CS64_ADJ1)>>>0; }
    terms.push(term); offsets.push(offset);
  });
  var swapAcc=0,swapLast=0,state=0,acc=0;
  for(var i=0;i<terms.length;i+=2){
    var x=terms[i], y=terms[i+1];
    var t = eRol16((offsets[i]+x)>>>0);
    var q = Math.imul(t,0x76F50F34)>>>0;
    swapAcc = (swapAcc + ((Math.imul(eRol16(q),0xC3EFEA97)+q)>>>0))>>>0;
    t = eRol16((offsets[i+1]+y)>>>0);
    q = Math.imul(t,0x1881CE3C)>>>0;
    swapLast = (Math.imul(eRol16(q),0x35BD1EC9)+q)>>>0;
    swapAcc = (swapAcc + swapLast)>>>0;
    state = (Math.imul(state,keyA)+x)>>>0;
    state = Math.imul(eRol16(state),0xCF98B111)>>>0;
    state = Math.imul(eRol16(state),0x87085B9F)>>>0;
    state = Math.imul(eRol16(state),0x12CEB96D)>>>0;
    state = Math.imul(eRol16(state),0x257E1D83)>>>0;
    acc = (acc + state)>>>0;
    t = (Math.imul(state,keyB)+y)>>>0;
    t = Math.imul(eRol16(t),0xA27416F5)>>>0;
    t = Math.imul(eRol16(t),0xD38396FF)>>>0;
    state = Math.imul(eRol16(Math.imul(eRol16(t),0x7C932B89)>>>0),0xBFA49F69)>>>0;
    acc = (acc + state)>>>0;
  }
  return [(swapLast^state)>>>0, (swapAcc^acc)>>>0];
}
function eHexLE(v){ return [(v)&255,(v>>>8)&255,(v>>>16)&255,(v>>>24)&255].map(function(b){return ('0'+b.toString(16)).slice(-2);}).join('').toUpperCase(); }
function eHexBE(arr){ return Array.from(arr).map(function(b){return ('0'+b.toString(16)).slice(-2);}).join('').toUpperCase(); }
function edgeGEC(){
  var ticks = Date.now()/1000 + 11644473600;
  ticks -= ticks % 300;
  ticks *= 1e7;
  var data = new TextEncoder().encode(ticks.toFixed(0) + EDGE_TOKEN);
  var digest = eShaDigest(data);
  var cs = eCs64(data, digest);
  return Promise.resolve(eHexLE(cs[0]) + eHexLE(cs[1]) + '-' + eHexBE(digest));
}
function wssSynth(text, voice, rate){
  var key = voice + '|' + rate + '|' + text;
  if(edgeCache[key]) return Promise.resolve(edgeCache[key]);
  if(edgePending[key]) return edgePending[key];
  edgePending[key] = edgeGEC().then(function(gec){
    return new Promise(function(resolve){
      var url = 'wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1?TrustedClientToken=' + EDGE_TOKEN + '&Sec-MS-GEC=' + encodeURIComponent(gec) + '&Sec-MS-GEC-Version=2-' + EDGE_CHROMIUM + '&ConnectionId=' + edgeRand();
      var ws = null, done = false, chunks = [];
      var timer = setTimeout(function(){ finish(); }, 12000);
      function finish(){
        if(done) return; done = true;
        clearTimeout(timer);
        if(ws){ try{ ws.close(); }catch(e){} ws = null; }
        resolve(chunks.length ? new Blob(chunks, {type: 'audio/mpeg'}) : null);
      }
      try{ ws = new WebSocket(url); }catch(e){ finish(); return; }
      ws.binaryType = 'arraybuffer';
      ws.onerror = function(){ finish(); };
      ws.onclose = function(){ finish(); };
      ws.onopen = function(){
        var reqId = edgeRand();
        var days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
        var mons = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
        var dd = new Date();
        var p2 = function(n){ return String(n).padStart(2, '0'); };
        var ts = days[dd.getUTCDay()] + ' ' + mons[dd.getUTCMonth()] + ' ' + p2(dd.getUTCDate()) + ' ' + dd.getUTCFullYear() + ' ' +
          p2(dd.getUTCHours()) + ':' + p2(dd.getUTCMinutes()) + ':' + p2(dd.getUTCSeconds()) + ' GMT+0000 (Coordinated Universal Time)';
        ws.send('X-Timestamp:' + ts + '\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n' +
          '{"context":{"synthesis":{"audio":{"metadataoptions":{"sentenceBoundaryEnabled":"false","wordBoundaryEnabled":"false"},"outputFormat":"audio-24khz-48kbitrate-mono-mp3"}}}}' + '\r\n');
        var body = String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        var ssml = "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-US'>" +
          "<voice name='" + voice + "'>" +
          "<prosody pitch='+0Hz' rate='" + rate + "' volume='+0%'>" + body + "</prosody>" +
          "</voice></speak>";
        ws.send('X-RequestId:' + reqId + '\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:' + ts + 'Z\r\nPath:ssml\r\n\r\n' + ssml);
      };
      ws.onmessage = function(ev){
        if(typeof ev.data === 'string'){
          if(ev.data.indexOf('Path:turn.end') !== -1) finish();
        } else {
          var dv = new DataView(ev.data), hlen = dv.getUint16(0);
          var headers = new TextDecoder().decode(ev.data.slice(2, 2 + hlen));
          if(headers.indexOf('Path:audio') !== -1) chunks.push(ev.data.slice(2 + hlen));
        }
      };
    });
  }).catch(function(){ return null; });
  edgePending[key].finally(function(){ delete edgePending[key]; });
  return edgePending[key];
}

  function fetchSource(src, text, lang) {
    if (src === 'edge') {
      var p = plugin();
      if (!p) return Promise.reject(new Error('no EdgeTTS plugin'));
      var call;
      try {
        call = p.speak({ text: text, voice: api.voices[lang] || api.voices.fr, rate: api.rates[lang] || '+0%' });
      } catch (e) {
        return Promise.reject(e);
      }
      var timeout = new Promise(function (_, rej) {
        setTimeout(function () { rej(new Error('plugin timeout')); }, FETCH_TIMEOUT_MS);
      });
      return Promise.race([call, timeout]).then(function (r) {
        return { url: fileUrl(r.path), src: 'edge' };
      });
    }
    if (src === 'wss') {
      var voice = api.voices[lang] || api.voices.fr;
      var rate = api.rates[lang] || '+0%';
      var wt = new Promise(function (_, rej) {
        setTimeout(function () { rej(new Error('wss timeout')); }, FETCH_TIMEOUT_MS);
      });
      return Promise.race([wssSynth(text, voice, rate), wt]).then(function (blob) {
        if (!blob) throw new Error('wss no audio');
        return { url: URL.createObjectURL(blob), src: 'wss' };
      });
    }
    return Promise.resolve({ url: rvUrl(text, lang), src: 'rv' });
  }

  function touch(key) {
    var i = cacheOrder.indexOf(key);
    if (i >= 0) { cacheOrder.splice(i, 1); cacheOrder.push(key); }
  }
  function put(key, entry) {
    cache[key] = entry;
    cacheOrder.push(key);
    while (cacheOrder.length > CACHE_MAX) {
      var k = cacheOrder.shift();
      var ev = cache[k];
      if (ev && ev.url && ev.url.indexOf('blob:') === 0) {
        try { URL.revokeObjectURL(ev.url); } catch (e) {}
      }
      delete cache[k];
    }
  }
  function keyFor(text, lang) {
    return lang + '|' + (api.voices[lang] || '') + '|' + (api.rates[lang] || '') + '|' + text;
  }

  // Fetch a playable URL: tries the remembered-good source first, then
  // whatever is alive. Playback happens in play(); a cached URL is only a
  // fetch cache — play() re-verifies it and falls through on error.
  function audio(text, lang) {
    lang = lang || 'fr';
    var key = keyFor(text, lang);
    var hit = cache[key];
    if (hit) { touch(key); return Promise.resolve(hit); }
    if (pending[key]) return pending[key];
    var srcs = aliveSrcs();
    if (!srcs.length) return Promise.reject(new Error(api.lastError || 'edge tts unavailable'));
    var i = 0;
    function attempt() {
      if (i >= srcs.length) return Promise.reject(new Error('no source produced audio'));
      var src = srcs[i++];
      return fetchSource(src, text, lang).then(function (entry) {
        entry.src = src;
        delete pending[key];
        put(key, entry);
        return entry;
      }, function () {
        return attempt();
      });
    }
    var p = attempt();
    pending[key] = p;
    return p;
  }

  function playUrl(url) {
    return new Promise(function (resolve, reject) {
      var el;
      try { el = new Audio(); } catch (e) { reject(e); return; }
      curAudio = el;
      var settled = false, watchdog = null;
      function arm(ms) {
        if (watchdog) clearTimeout(watchdog);
        watchdog = setTimeout(function () { fin(new Error('audio timeout')); }, ms);
      }
      function fin(err) {
        if (settled) return;
        settled = true;
        if (watchdog) clearTimeout(watchdog);
        if (curFin === fin) curFin = null;
        if (curAudio === el) curAudio = null;
        if (err) reject(err); else resolve();
      }
      curFin = fin;
      arm(PLAY_START_TIMEOUT_MS);
      el.onloadedmetadata = function () {
        var d = (isFinite(el.duration) && el.duration > 0) ? el.duration * 1000 : 60000;
        arm(d + 10000);
      };
      el.onended = function () { fin(); };
      el.onerror = function () { fin(new Error('audio playback error')); };
      el.src = url;
      var pr;
      try { pr = el.play(); } catch (e) { fin(e); return; }
      if (pr && pr.catch) pr.catch(function (e) { fin(e); });
    });
  }

  // Full chain: for each source (remembered-good first, then the rest in
  // order), fetch its URL and play it. First source that plays to the end
  // wins and is cached for this text. If all fail, api.down + lastError.
  function play(text, lang) {
    lang = lang || 'fr';
    var key = keyFor(text, lang);
    var hit = cache[key];
    var seq = [];
    if (hit) seq.push(hit.src);
    var rest = aliveSrcs();
    for (var i = 0; i < rest.length; i++) { if (!hit || rest[i] !== hit.src) seq.push(rest[i]); }
    if (!seq.length) {
      api.down = true;
      return Promise.reject(new Error(api.lastError || 'edge tts unavailable'));
    }
    var errors = [];
    var idx = 0;
    function attempt() {
      if (idx >= seq.length) {
        api.down = true;
        api.lastError = errors.join(' | ') || 'edge tts failed';
        if (hit) delete cache[key];
        return Promise.reject(new Error(api.lastError));
      }
      var src = seq[idx++];
      var fetch = (hit && hit.src === src) ? Promise.resolve(hit) : fetchSource(src, text, lang);
      return fetch.then(function (entry) {
        return playUrl(entry.url).then(function () {
          api.down = false;
          entry.src = src;
          if (entry !== hit) put(key, entry);
          return entry;
        });
      }).catch(function (e) {
        if (e && e.stopped) throw e; // user stop: no deadSrc, no retry
        deadSrc[src] = Date.now();
        if (hit && hit.src === src) delete cache[key];
        errors.push(src + ': ' + errText(e));
        return attempt();
      });
    }
    return attempt();
  }

  function stop() {
    if (curAudio) {
      try { curAudio.pause(); } catch (e) {}
      curAudio = null;
    }
    if (curFin) curFin(stoppedErr());
  }

  // clear 'dead source' marks so the next call retries every source fresh
  api.revive = function () { api.down = false; api.lastError = ''; deadSrc = {}; };
  api.enabled = enabled;
  api.setEnabled = setEnabled;
  api.supported = supported;
  api.audio = audio;
  api.play = play;
  api.playUrl = playUrl;
  api.stop = stop;
  window.EdgeTTS = api;
  window._edgeDebug = { gec: edgeGEC, synth: wssSynth, rand: edgeRand };
})();
