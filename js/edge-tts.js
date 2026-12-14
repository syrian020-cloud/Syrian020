/* EdgeTTS — better TTS over the internet, with graceful fallback.
 *
 * Two internet sources, picked automatically:
 *  1. Native Capacitor plugin "EdgeTTS" (APK only): real Microsoft neural
 *     voices (e.g. fr-FR-DeniseNeural), synthesized to a cache file.
 *  2. ResponsiveVoice getvoice.php (web/PWA): playable MP3 URL, no key.
 *
 * API:
 *   EdgeTTS.enabled()        -> bool (persisted in localStorage 'edge_tts')
 *   EdgeTTS.setEnabled(v)
 *   EdgeTTS.supported()      -> enabled && !down && (plugin || Audio) && online
 *   EdgeTTS.audio(text,lang) -> Promise<{url}> (cached, deduped)
 *   EdgeTTS.play(text,lang)  -> Promise resolving when playback ends
 *   EdgeTTS.playUrl(url)     -> same for a cached URL
 *   EdgeTTS.stop()           -> pause current audio
 *   EdgeTTS.down             -> true after a failure (session only)
 *   EdgeTTS.voices/rates     -> {fr,ar,en} (user-overridable via openSettings())
 *   EdgeTTS.openSettings()   -> speech settings sheet (voice + speed per lang)
 */
(function () {
  'use strict';

  var DEFAULT_VOICES = { fr: 'fr-FR-DeniseNeural', ar: 'ar-SY-AmanyNeural', en: 'en-US-JennyNeural',
    zh: 'zh-CN-XiaoxiaoNeural', ja: 'ja-JP-NanamiNeural', ko: 'ko-KR-SunHiNeural',
    th: 'th-TH-PremwadeeNeural', vi: 'vi-VN-HoaiMyNeural', hi: 'hi-IN-SwaraNeural',
    el: 'el-GR-NestorasNeural', ka: 'ka-GE-EkaNeural',
    he: 'he-IL-AvriNeural', de: 'de-DE-KatjaNeural', es: 'es-ES-ElviraNeural',
    it: 'it-IT-ElsaNeural', ru: 'ru-RU-SvetlanaNeural', tr: 'tr-TR-EmelNeural',
    pt: 'pt-PT-RaquelNeural', nl: 'nl-NL-ColetteNeural', pl: 'pl-PL-ZofiaNeural',
    uk: 'uk-UA-PolinaNeural', sv: 'sv-SE-SofieNeural', fa: 'fa-IR-DilaraNeural',
    ur: 'ur-PK-UzmaNeural', bn: 'bn-BD-NabanitaNeural', id: 'id-ID-GadisNeural',
    ms: 'ms-MY-YasminNeural', tl: 'fil-PH-BlessicaNeural', ro: 'ro-RO-AlinaNeural',
    hu: 'hu-HU-NoemiNeural', cs: 'cs-CZ-VlastaNeural', bg: 'bg-BG-KalinaNeural',
    hr: 'hr-HR-GabrijelaNeural', sr: 'sr-RS-SophieNeural', da: 'da-DK-JeppeNeural',
    nb: 'nb-NO-PernilleNeural', fi: 'fi-FI-NooraNeural', mn: 'mn-MN-YesuiNeural',
    sw: 'sw-KE-ZuriNeural', zu: 'zu-ZA-ThandoNeural', am: 'am-ET-MekdesNeural',
    is: 'is-IS-GudrunNeural', sq: 'sq-AL-AnilaNeural', lt: 'lt-LT-OnaNeural',
    lv: 'lv-LV-NilsNeural', et: 'et-EE-AnuNeural',
    // Edge TTS has no Yoruba voice — use Nigerian English as the closest accent.
    yo: 'en-NG-EzinneNeural' };

  // defaults for every other language the app accepts (flag or script) —
  // where Edge has no neural voice we route to the closest supported one
  var DEFAULT_VOICES_MORE = {
    ca: 'ca-ES-JoanaNeural', az: 'az-AZ-BaninNeural', bs: 'bs-BA-GoranNeural',
    km: 'km-KH-PisethNeural', kk: 'kk-KZ-AigulNeural', lo: 'lo-LA-KeomanyNeural',
    mk: 'mk-MK-MarijaNeural', ne: 'ne-NP-HemkalaNeural', sk: 'sk-SK-ViktoriaNeural',
    sl: 'sl-SI-PetraNeural', si: 'si-LK-ThiliniNeural', so: 'so-SO-UbaxNeural',
    uz: 'uz-UZ-MadinaNeural', my: 'my-MM-NilarNeural',
    pa: 'pa-IN-OjasNeural', gu: 'gu-IN-DhwaniNeural', or: 'or-IN-SubhasiniNeural',
    ta: 'ta-IN-PallaviNeural', te: 'te-IN-ShrutiNeural', kn: 'kn-IN-SapnaNeural',
    ml: 'ml-IN-SobhanaNeural',
    // no Edge neural voice → closest supported language
    be: 'ru-RU-SvetlanaNeural', dv: 'hi-IN-SwaraNeural', ti: 'am-ET-MekdesNeural',
    ky: 'ru-RU-SvetlanaNeural', mg: 'fr-FR-DeniseNeural', mt: 'it-IT-ElsaNeural',
    sm: 'en-US-JennyNeural', to: 'en-US-JennyNeural', kl: 'da-DK-JeppeNeural',
    fo: 'da-DK-JeppeNeural', tk: 'tr-TR-EmelNeural', tg: 'fa-IR-DilaraNeural',
    hy: 'en-US-JennyNeural', dz: 'ne-NP-HemkalaNeural', lb: 'de-DE-KatjaNeural',
    cy: 'cy-GB-AledNeural', ga: 'ga-IE-OrlaNeural', gl: 'gl-ES-SabelaNeural',
    eu: 'eu-ES-AinhoaNeural', mr: 'mr-IN-AarohiNeural', sd: 'ur-PK-UzmaNeural',
    ny: 'en-ZA-LeahNeural', st: 'en-ZA-LeahNeural', tn: 'en-ZA-LeahNeural',
    xh: 'xh-ZA-PhumezaNeural', rw: 'sw-KE-ZuriNeural', ps: 'ps-AF-LatifaNeural',
    ha: 'ha-NG-AbeoNeural', ig: 'ig-NG-EzinneNeural', ku: 'tr-TR-EmelNeural',
    ln: 'fr-CD-ElieNeural', lu: 'fr-FR-DeniseNeural'
  };
  for (var _dvm in DEFAULT_VOICES_MORE) if (!DEFAULT_VOICES[_dvm]) DEFAULT_VOICES[_dvm] = DEFAULT_VOICES_MORE[_dvm];

  var DEFAULT_RATES = { fr: -8, ar: 0, en: 0 };
  function currentVoice(v) { return v; }

  /* Neural voices per UI language — Edge names also used by the web
   * preview; on web (ResponsiveVoice fallback) the choice is ignored. */
  var VOICE_OPTIONS = {
    fr: [
      'fr-FR-DeniseNeural', 'fr-FR-EloiseNeural', 'fr-FR-HenriNeural',
      'fr-FR-VivienneMultilingualNeural', 'fr-FR-RemyMultilingualNeural', 'fr-FR-LucienMultilingualNeural',
      'fr-FR-BrigitteNeural', 'fr-FR-CelesteNeural', 'fr-FR-CoralieNeural', 'fr-FR-JacquelineNeural',
      'fr-FR-AlainNeural', 'fr-FR-ClaudeNeural', 'fr-FR-JeromeNeural', 'fr-FR-MauriceNeural',
      'fr-FR-YvetteNeural', 'fr-FR-YvesNeural',
      'fr-CA-SylvieNeural', 'fr-CA-JeanNeural', 'fr-CA-AntoineNeural', 'fr-CA-ThierryNeural',
      'fr-BE-CharlineNeural', 'fr-BE-GerardNeural',
      'fr-CH-ArianeNeural', 'fr-CH-FabriceNeural',
      'en-US-AndrewMultilingualNeural', 'en-US-AvaMultilingualNeural',
      'en-US-BrianMultilingualNeural', 'en-US-EmmaMultilingualNeural',
      'en-AU-WilliamMultilingualNeural', 'it-IT-GiuseppeMultilingualNeural',
      'ko-KR-HyunsuMultilingualNeural', 'pt-BR-ThalitaMultilingualNeural',
      'de-DE-FlorianMultilingualNeural', 'de-DE-SeraphinaMultilingualNeural',
      'es-ES-ArabellaMultilingualNeural', 'es-ES-IsabellaMultilingualNeural'
    ],
    ar: [
      'ar-SY-AmanyNeural', 'ar-SY-LaithNeural',
      'ar-EG-SalmaNeural', 'ar-EG-ShakirNeural',
      'ar-SA-ZariyahNeural', 'ar-SA-HamedNeural',
      'ar-AE-FatimaNeural', 'ar-AE-HamdanNeural',
      'ar-DZ-AminaNeural', 'ar-DZ-IsmaelNeural',
      'ar-BH-LailaNeural', 'ar-BH-AliNeural',
      'ar-IQ-RanaNeural', 'ar-IQ-BasselNeural',
      'ar-JO-SanaNeural', 'ar-JO-TaimNeural',
      'ar-KW-NouraNeural', 'ar-KW-FahedNeural',
      'ar-LB-LaylaNeural', 'ar-LB-RamiNeural',
      'ar-LY-ImanNeural', 'ar-LY-OmarNeural',
      'ar-MA-MounaNeural', 'ar-MA-JamalNeural',
      'ar-OM-AyshaNeural', 'ar-OM-AbdullahNeural',
      'ar-QA-AmalNeural', 'ar-QA-MoazNeural',
      'ar-TN-ReemNeural', 'ar-TN-HediNeural',
      'ar-YE-MaryamNeural', 'ar-YE-SalehNeural'
    ],
    en: [
      'en-US-JennyNeural', 'en-US-AriaNeural', 'en-US-GuyNeural', 'en-US-AnaNeural',
      'en-US-MichelleNeural', 'en-US-ChristopherNeural', 'en-US-EricNeural',
      'en-US-RogerNeural', 'en-US-SteffanNeural',
      'en-US-AndrewNeural', 'en-US-AvaNeural', 'en-US-BrianNeural', 'en-US-EmmaNeural',
      'en-US-AndrewMultilingualNeural', 'en-US-AvaMultilingualNeural',
      'en-US-BrianMultilingualNeural', 'en-US-EmmaMultilingualNeural',
      'en-GB-SoniaNeural', 'en-GB-RyanNeural', 'en-GB-LibbyNeural',
      'en-GB-MaisieNeural', 'en-GB-ThomasNeural',
      'en-AU-NatashaNeural',
      'en-CA-ClaraNeural', 'en-CA-LiamNeural',
      'en-IN-NeerjaNeural', 'en-IN-PrabhatNeural',
      'en-IE-EmilyNeural', 'en-IE-ConnorNeural',
      'en-NZ-MollyNeural', 'en-NZ-MitchellNeural',
      'en-ZA-LeahNeural', 'en-ZA-LukeNeural',
      'en-KE-AsiliaNeural', 'en-KE-ChilembaNeural',
      'en-NG-EzinneNeural', 'en-NG-AbeoNeural',
      'en-TZ-ImaniNeural', 'en-TZ-ElimuNeural',
      'en-PH-RosaNeural', 'en-PH-JamesNeural',
      'en-HK-YanNeural', 'en-HK-SamNeural',
      'en-SG-LunaNeural', 'en-SG-WayneNeural'
    ]
  };
  var VOICE_EXTRA = {
    "fr": ["fr-FR-DeniseNeural", "fr-FR-EloiseNeural", "fr-FR-HenriNeural", "fr-FR-RemyMultilingualNeural", "fr-FR-VivienneMultilingualNeural", "fr-FR-YvesNeural", "fr-FR-YvetteNeural"],
    "ar": ["ar-SY-AmanyNeural", "ar-SY-LaithNeural"],
    "en": ["en-US-AnaNeural", "en-US-AndrewMultilingualNeural", "en-US-AndrewNeural", "en-US-AriaNeural", "en-US-AvaMultilingualNeural", "en-US-AvaNeural", "en-US-BrianMultilingualNeural", "en-US-BrianNeural", "en-US-ChristopherNeural", "en-US-EmmaMultilingualNeural", "en-US-EmmaNeural", "en-US-EricNeural", "en-US-GuyNeural", "en-US-JennyNeural", "en-US-MichelleNeural", "en-US-RogerNeural", "en-US-SteffanNeural"],
    "zh": ["zh-CN-XiaoxiaoNeural", "zh-CN-XiaoyiNeural", "zh-CN-YunjianNeural", "zh-CN-YunxiNeural", "zh-CN-YunxiaNeural", "zh-CN-YunyangNeural", "zh-CN-liaoning-XiaobeiNeural", "zh-CN-shaanxi-XiaoniNeural", "zh-HK-HiuGaaiNeural", "zh-HK-HiuMaanNeural", "zh-HK-WanLungNeural", "zh-TW-HsiaoChenNeural", "zh-TW-HsiaoYuNeural", "zh-TW-YunJheNeural"],
    "ja": ["ja-JP-KeitaNeural", "ja-JP-NanamiNeural"],
    "ko": ["ko-KR-HyunsuMultilingualNeural", "ko-KR-InJoonNeural", "ko-KR-SunHiNeural"],
    "th": ["th-TH-NiwatNeural", "th-TH-PremwadeeNeural"],
    "vi": ["vi-VN-HoaiMyNeural", "vi-VN-NamMinhNeural"],
    "hi": ["hi-IN-MadhurNeural", "hi-IN-SwaraNeural"],
    "el": ["el-GR-NestorasNeural"],
    "ka": ["ka-GE-EkaNeural", "ka-GE-GiorgiNeural"],
    "he": ["he-IL-AvriNeural", "he-IL-HilaNeural"],
    "de": ["de-DE-AmalaNeural", "de-DE-ConradNeural", "de-DE-FlorianMultilingualNeural", "de-DE-KatjaNeural", "de-DE-KillianNeural", "de-DE-SeraphinaMultilingualNeural"],
    "es": ["es-ES-AlvaroNeural", "es-ES-ElviraNeural", "es-ES-XimenaNeural"],
    "it": ["it-IT-DiegoNeural", "it-IT-ElsaNeural", "it-IT-GiuseppeMultilingualNeural", "it-IT-IsabellaNeural"],
    "ru": ["ru-RU-SvetlanaNeural"],
    "tr": ["tr-TR-AhmetNeural", "tr-TR-EmelNeural"],
    "pt": ["pt-PT-DuarteNeural", "pt-PT-RaquelNeural"],
    "nl": ["nl-NL-ColetteNeural", "nl-NL-FennaNeural", "nl-NL-MaartenNeural"],
    "pl": ["pl-PL-MarekNeural", "pl-PL-ZofiaNeural"],
    "uk": ["uk-UA-OstapNeural", "uk-UA-PolinaNeural"],
    "sv": ["sv-SE-MattiasNeural", "sv-SE-SofieNeural"],
    "fa": ["fa-IR-DilaraNeural", "fa-IR-FaridNeural"],
    "ur": ["ur-PK-AsadNeural", "ur-PK-UzmaNeural"],
    "bn": ["bn-BD-NabanitaNeural", "bn-BD-PradeepNeural"],
    "id": ["id-ID-ArdiNeural", "id-ID-GadisNeural"],
    "ms": ["ms-MY-OsmanNeural", "ms-MY-YasminNeural"],
    "tl": ["fil-PH-AngeloNeural", "fil-PH-BlessicaNeural"],
    "ro": ["ro-RO-AlinaNeural", "ro-RO-EmilNeural"],
    "hu": ["hu-HU-NoemiNeural", "hu-HU-TamasNeural"],
    "cs": ["cs-CZ-AntoninNeural", "cs-CZ-VlastaNeural"],
    "bg": ["bg-BG-BorislavNeural", "bg-BG-KalinaNeural"],
    "hr": ["hr-HR-GabrijelaNeural", "hr-HR-SreckoNeural"],
    "sr": ["sr-RS-NicholasNeural", "sr-RS-SophieNeural"],
    "da": ["da-DK-JeppeNeural"],
    "nb": ["nb-NO-FinnNeural", "nb-NO-PernilleNeural"],
    "fi": ["fi-FI-HarriNeural", "fi-FI-NooraNeural"],
    "mn": ["mn-MN-BataaNeural", "mn-MN-YesuiNeural"],
    "sw": ["sw-KE-RafikiNeural", "sw-KE-ZuriNeural"],
    "zu": ["zu-ZA-ThandoNeural", "zu-ZA-ThembaNeural"],
    "am": ["am-ET-AmehaNeural", "am-ET-MekdesNeural"],
    "is": ["is-IS-GudrunNeural", "is-IS-GunnarNeural"],
    "sq": ["sq-AL-AnilaNeural", "sq-AL-IlirNeural"],
    "lt": ["lt-LT-LeonasNeural", "lt-LT-OnaNeural"],
    "lv": ["lv-LV-NilsNeural"],
    "et": ["et-EE-AnuNeural"],
    "yo": ["en-NG-AbeoNeural", "en-NG-EzinneNeural"]
  };
  var AR_NAME = {
    Amany: 'أماني', Laith: 'ليث', Salma: 'سلمى', Shakir: 'شاكر',
    Zariyah: 'زارية', Hamed: 'حامد', Fatima: 'فاطمة', Hamdan: 'حمدان',
    Amina: 'أمينة', Ismael: 'إسماعيل', Laila: 'ليلى', Ali: 'علي',
    Rana: 'رنا', Bassel: 'باسل', Sana: 'سناء', Taim: 'تيم',
    Noura: 'نورة', Fahed: 'فهد', Layla: 'ليلى', Rami: 'رامي',
    Iman: 'إيمان', Omar: 'عمر', Mouna: 'منى', Jamal: 'جمال',
    Aysha: 'عائشة', Abdullah: 'عبد الله', Amal: 'أمل', Moaz: 'معاذ',
    Reem: 'ريم', Hedi: 'هادي', Maryam: 'مريم', Saleh: 'صالح'
  };
  function flagOf(v) {
    var m = /^[a-z]{2}-([A-Z]{2})-/.exec(v);
    if (!m) return '';
    return String.fromCodePoint(0x1F1E6 + m[1].charCodeAt(0) - 65) +
           String.fromCodePoint(0x1F1E6 + m[1].charCodeAt(1) - 65);
  }
  function voiceLabel(v) {
    var base = v.replace(/MultilingualNeural$/, '').replace(/Neural$/, '').split('-').pop();
    return (AR_NAME[base] || base) + ' ' + flagOf(v);
  }
  var SAMPLE = {
    fr: 'Bonjour, comment allez-vous ?',
    ar: 'مرحبا، كيف حالك؟',
    en: 'Hello, how are you?',
    zh: '你好', ja: 'こんにちは', ko: '안녕하세요', th: 'สวัสดี', vi: 'Xin chào',
    hi: 'नमस्ते', el: 'Γεια σου', ka: 'გამარჯობა', hy: 'Բարև', he: 'שלום',
    de: 'Hallo', es: 'Hola', it: 'Ciao', ru: 'Привет', tr: 'Merhaba',
    pt: 'Olá', nl: 'Hallo', pl: 'Cześć', uk: 'Привіт', sv: 'Hej', fa: 'سلام',
    ur: 'السلام علیکم', bn: 'নমস্কার', id: 'Halo', ms: 'Apa khabar?',
    tl: 'Kumusta ka?', ro: 'Bună', hu: 'Szia', cs: 'Ahoj', bg: 'Здравей',
    hr: 'Bok', sr: 'Здраво', da: 'Hej', nb: 'Hei', fi: 'Hei',
    mn: 'Сайн байна уу?', sw: 'Hujambo', zu: 'Sawubona', am: 'ሰላም',
    is: 'Halló', sq: 'Përshëndetje', lt: 'Labas', lv: 'Sveiki', et: 'Tere',
    yo: 'Báwo ni?'
  };
  var LANG_NAMES = {
    fr: 'Français', ar: 'العربية', en: 'English', zh: '中文', ja: '日本語',
    ko: '한국어', th: 'ไทย', vi: 'Tiếng Việt', hi: 'हिन्दी', el: 'Ελληνικά',
    ka: 'ქართული', hy: 'Հայերեն', he: 'עברית', de: 'Deutsch', es: 'Español',
    it: 'Italiano', ru: 'Русский', tr: 'Türkçe', pt: 'Português', nl: 'Nederlands',
    pl: 'Polski', uk: 'Українська', sv: 'Svenska', fa: 'فارسی', ur: 'اردو',
    bn: 'বাংলা', id: 'Indonesia', ms: 'Melayu', tl: 'Tagalog', ro: 'Română',
    hu: 'Magyar', cs: 'Čeština', bg: 'Български', hr: 'Hrvatski', sr: 'Српски',
    da: 'Dansk', nb: 'Norsk', fi: 'Suomi', mn: 'Монгол', sw: 'Kiswahili',
    zu: 'isiZulu', am: 'አማርኛ', is: 'Íslenska', sq: 'Shqip', lt: 'Lietuvių',
    lv: 'Latviešu', et: 'Eesti', yo: 'Yorùbá'
  };

  var api = { down: false };
  var pluginDown = false;   // native EdgeTTS plugin failed -> skip it for the session
  var RV_TL = { fr: 'fr', ar: 'ar', en: 'en-US', zh: 'zh-CN', ja: 'ja', ko: 'ko',
    th: 'th', vi: 'vi', hi: 'hi', el: 'el', he: 'he', de: 'de', es: 'es', it: 'it',
    ru: 'ru', tr: 'tr', pt: 'pt', nl: 'nl', pl: 'pl', sv: 'sv', fa: 'fa', id: 'id',
    ur: 'ur', bn: 'bn', ms: 'ms', tl: 'fil', ro: 'ro', hu: 'hu', cs: 'cs', da: 'da',
    nb: 'no', fi: 'fi', is: 'is', sq: 'sq', lt: 'lt', lv: 'lv', et: 'et', sw: 'sw',
    am: 'am', mn: 'mn', yo: 'en-NG', zu: 'zu' };
  var RV_RATE = '0.47';
  var CACHE_MAX = 60;

  var cache = {};
  var cacheOrder = [];
  var pending = {};
  var curAudio = null;
  var curNative = false;

  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function voiceOf(lang) {
    var v = ls('edge_voice_' + lang);
    var opts = VOICE_OPTIONS[lang] || VOICE_EXTRA[lang] || [];
    if (v && (opts.indexOf(v) >= 0 || v === DEFAULT_VOICES[lang])) return v;
    return DEFAULT_VOICES[lang] || DEFAULT_VOICES.fr;
  }
  function localeOf(lang) {
    var v = DEFAULT_VOICES[lang] || '';
    var m = /^([a-z]{2,3}-[A-Z]{2})/.exec(v);
    return m ? m[1] : (lang || 'fr-FR');
  }
  function rateOf(lang) {
    var v = parseInt(ls('edge_rate_' + lang) || '', 10);
    if (isNaN(v)) v = DEFAULT_RATES[lang] || 0;
    return (v >= 0 ? '+' : '') + v + '%';
  }
  function rateNum(lang) {
    var v = parseInt(ls('edge_rate_' + lang) || '', 10);
    return isNaN(v) ? (DEFAULT_RATES[lang] || 0) : v;
  }
  api.voiceOf = voiceOf;
  api.localeOf = localeOf;
  api.rateOf = rateOf;
  api.currentVoice = currentVoice;
  api.langNames = function () { return LANG_NAMES; };

  function engine() {
    return ls('tts_engine') === 'device' ? 'device' : 'edge';
  }
  function enabled() {
    try { return localStorage.getItem('edge_tts') !== '0'; } catch (e) { return true; }
  }
  function setEnabled(v) {
    try { localStorage.setItem('edge_tts', v ? '1' : '0'); } catch (e) {}
    if (v) { api.down = false; pluginDown = false; }
  }
  function plugin() {
    return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.EdgeTTS) || null;
  }
  function supported() {
    if (!enabled() || api.down) return false;
    if (ttsPlugin()) return true;              // device voice works offline
    if (navigator.onLine === false) return false;
    return !!plugin() || typeof Audio !== 'undefined';
  }

  // ---- offline device TTS (Android built-in) ----------------------------------
  function ttsPlugin() {
    return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TextToSpeech) || null;
  }
  var TTS_LOCALE = { ar: 'ar-SA', en: 'en-US', fr: 'fr-FR', zh: 'zh-CN', pt: 'pt-BR',
    he: 'he-IL', fa: 'fa-IR', ur: 'ur-PK', sw: 'sw-TZ', id: 'id-ID', hi: 'hi-IN' };
  var curTts = false;
  function nativeSpeak(text, lang, rateOvr) {
    var tp = ttsPlugin();
    if (!tp) return Promise.reject(new Error('no device TTS'));
    var loc = TTS_LOCALE[lang] || (lang || 'fr');
    var rate = Math.max(0.5, Math.min(2, api.speed || 1));
    if (rateOvr != null) rate = Math.max(0.5, Math.min(2, rate * (1 + rateOvr / 100)));
    curTts = true;
    // speak in sentence-sized chunks so long paragraphs aren't truncated
    var parts = [];
    var rest = String(text || '');
    while (rest.length > 400) {
      var cut = rest.lastIndexOf('. ', 400);
      if (cut < 80) cut = rest.lastIndexOf(' ', 400);
      if (cut < 80) cut = 400;
      parts.push(rest.slice(0, cut + 1));
      rest = rest.slice(cut + 1);
    }
    if (rest.trim()) parts.push(rest);
    var i = 0;
    function done() { curTts = false; }
    function one() {
      if (!curTts || i >= parts.length) return undefined;
      var txt = parts[i++];
      return tp.speak({ text: txt, lang: loc, rate: rate, pitch: 1, volume: 1 })
        .catch(function (e) {
          if (loc === (lang || 'fr')) throw e;
          return tp.speak({ text: txt, lang: lang || 'fr', rate: rate, pitch: 1, volume: 1 });
        })
        .then(function () { return one(); });
    }
    return Promise.resolve(one()).then(done, function (e) { done(); throw e; });
  }
  // ----------------------------------------------------------------------------

  function rvUrl(text, lang) {
    return 'https://responsivevoice.org/responsivevoice/getvoice.php?text=' + encodeURIComponent(text) +
      '&tl=' + (RV_TL[lang] || lang || 'fr') + '&sv=g1&vn=&pitch=0.5&rate=' + RV_RATE + '&vol=1&gender=female';
  }

  function fileUrl(path) {
    if (window.Capacitor && window.Capacitor.convertFileSrc) {
      return window.Capacitor.convertFileSrc('file://' + path);
    }
    return 'file://' + path;
  }

  function rateUse(lang, ovr) { return (ovr != null) ? ((ovr >= 0 ? '+' : '') + ovr + '%') : rateOf(lang); }

  function fetchAudio(text, lang, voice, rateOvr) {
    var p = plugin();
    if (p && !pluginDown) {
      var v = voice || voiceOf(lang);
      // Retry with the default voice — an unknown voice name fails the request
      // and shouldn't mark Edge TTS as down for the whole session.
      var native = p.speak({ text: text, voice: v, rate: rateUse(lang, rateOvr), lang: localeOf(lang) })
        .catch(function (e) {
          if (v === DEFAULT_VOICES[lang]) throw e;
          return p.speak({ text: text, voice: DEFAULT_VOICES[lang], rate: rateUse(lang, rateOvr), lang: localeOf(lang) });
        })
        .then(function (r) { return { url: fileUrl(r.path), nativePath: r.path }; });
      // Fallback chain: when the native plugin fails (network to Microsoft
      // servers blocked, server error, etc.) degrade to ResponsiveVoice — a
      // plain MP3 URL any WebView audio element can play — instead of dying.
      return native.catch(function (e) {
        var msg = (e && (e.message || String(e))) || 'Edge TTS failed';
        // Remember the failure for this session so the next phrase does not
        // wait for another plugin timeout before using ResponsiveVoice.
        pluginDown = true;
        return { url: rvUrl(text, lang), via: 'rv', err: msg };
      });
    }
    return Promise.resolve({ url: rvUrl(text, lang) });
  }

  function touch(key) {
    var i = cacheOrder.indexOf(key);
    if (i >= 0) { cacheOrder.splice(i, 1); cacheOrder.push(key); }
  }

  function audio(text, lang, voice, rateOvr) {
    lang = lang || 'fr';
    voice = currentVoice(voice || voiceOf(lang));
    var key = lang + '|' + voice + '|' + rateUse(lang, rateOvr) + '|' + text;
    var hit = cache[key];
    if (hit) { touch(key); return Promise.resolve(hit); }
    if (pending[key]) return pending[key];
    var p = fetchAudio(text, lang, voice, rateOvr).then(function (entry) {
      cache[key] = entry;
      cacheOrder.push(key);
      while (cacheOrder.length > CACHE_MAX) {
        var k = cacheOrder.shift();
        delete cache[k];
      }
      delete pending[key];
      return entry;
    }, function (err) {
      delete pending[key];
      api.down = true;
      throw err;
    });
    pending[key] = p;
    return p;
  }

  function playUrl(url) {
    return new Promise(function (resolve, reject) {
      var el;
      try { el = new Audio(url); } catch (e) { reject(e); return; }
      try { el.playbackRate = api.speed || 1; } catch (e) {}
      curAudio = el;
      var settled = false;
      function fin(err) {
        if (settled) return;
        settled = true;
        if (curAudio === el) curAudio = null;
        if (err) reject(err); else resolve();
      }
      el.onended = function () { fin(); };
      el.onerror = function () { fin(new Error('audio playback error')); };
      var pr;
      try { pr = el.play(); } catch (e) { fin(e); return; }
      if (pr && pr.catch) pr.catch(function (e) { fin(e); });
    });
  }

  function playEntry(a) {
    var p = plugin();
    // Native MediaPlayer playback keeps the <video> playing alongside TTS —
    // an HTMLAudioElement would suspend it inside the Android WebView.
    if (p && a.nativePath && typeof p.play === 'function') {
      curNative = true;
      return p.play({ path: a.nativePath }).then(function () {
        curNative = false;
      }, function () {
        curNative = false;
        // If native playback dies, retry the same file in a WebView element.
        return playUrl(a.url);
      });
    }
    return playUrl(a.url).catch(function (e) {
      if (a.via === 'rv') {
        // Both engines failed — surface the real plugin error for the toast.
        var err = new Error((a.err || 'Edge TTS failed') + ' · ' + (e && e.message || 'MP3 playback failed'));
        err.real = true;
        throw err;
      }
      throw e;
    });
  }

  function play(text, lang, voice, rateOvr) {
    // the user's engine choice wins: device voice also applies while online
    if (engine() === 'device' && ttsPlugin()) return nativeSpeak(text, lang, rateOvr);
    // offline → straight to the device voice, no network timeouts
    if (navigator.onLine === false && ttsPlugin()) return nativeSpeak(text, lang, rateOvr);
    return audio(text, lang, voice, rateOvr).then(function (a) {
      return playEntry(a);
    }).catch(function (e) {
      // every online engine failed → fall back to the device voice
      return nativeSpeak(text, lang, rateOvr).catch(function () { api.down = true; throw e; });
    });
  }

  function stop() {
    var tp = ttsPlugin();
    if (tp) { try { tp.stop(); } catch (e) {} }
    curTts = false;
    var p = plugin();
    if (curNative && p && typeof p.stop === 'function') {
      try { p.stop({}); } catch (e) {}
      curNative = false;
    }
    if (curAudio) {
      try { curAudio.pause(); } catch (e) {}
      curAudio = null;
    }
  }

  /* ---------- Settings sheet ---------- */
  var sheetEl = null;

  var SET_T = {
    ar: {
      title: 'إعدادات النطق',
      voice: 'الصوت', speed: 'السرعة', preview: 'تجربة',
      reset: 'استعادة الافتراضي', close: 'إغلاق',
      langs: { fr: '🇫🇷 الفرنسية', ar: '🇸🇾 العربية', en: '🇺🇸 الإنكليزية' },
      search: '🔍 ابحث عن لغة…',
      engine: 'المحرك', engineEdge: 'Edge TTS 🌐', engineDevice: 'صوت الجهاز',
      engine: 'المحرك', engineEdge: 'Edge TTS 🌐', engineDevice: 'صوت الجهاز',
      note: 'الصوت الطبيعي يحتاج إنترنت — بدون إنترنت يُستخدم صوت الجهاز.'
    },
    en: {
      title: 'Speech settings',
      voice: 'Voice', speed: 'Speed', preview: 'Preview',
      reset: 'Reset to defaults', close: 'Close',
      langs: { fr: '🇫🇷 French', ar: '🇸🇾 Arabic', en: '🇺🇸 English' },
      search: '🔍 Search a language…',
      engine: 'Engine', engineEdge: 'Edge TTS 🌐', engineDevice: 'Device voice',
      note: 'The neural voice needs internet — offline, the device voice is used.'
    },
    fr: {
      title: 'Réglages de la voix',
      voice: 'Voix', speed: 'Vitesse', preview: 'Écouter',
      reset: 'Valeurs par défaut', close: 'Fermer',
      langs: { fr: '🇫🇷 Français', ar: '🇸🇾 Arabe', en: '🇺🇸 Anglais' },
      search: '🔍 Chercher une langue…',
      engine: 'Moteur', engineEdge: 'Edge TTS 🌐', engineDevice: 'Voix de l\'appareil',
      note: 'La voix neurale nécessite internet — hors ligne, la voix de l\'appareil est utilisée.'
    }
  };

  function setLang() {
    var l = (document.documentElement.lang || 'ar').slice(0, 2).toLowerCase();
    return SET_T[l] || SET_T.ar;
  }

  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'style') el.style.cssText = attrs[k];
      else if (k === 'text') el.textContent = attrs[k];
      else el.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { el.appendChild(c); });
    return el;
  }

  function buildSheet() {
    var T = setLang();
    var css = [
      '.etts-ov{position:fixed;inset:0;background:rgba(3,6,18,.66);backdrop-filter:blur(4px);z-index:4000;display:flex;align-items:flex-end;justify-content:center}',
      '.etts-card{width:100%;max-width:480px;background:#101427;border:1px solid rgba(139,92,246,.25);border-bottom:none;border-radius:20px 20px 0 0;padding:1rem 1.1rem 1.4rem;color:#e8eaf6;font-family:inherit;box-shadow:0 -12px 40px rgba(0,0,0,.5);max-height:82vh;overflow-y:auto}',
      '.etts-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:.7rem}',
      '.etts-h b{font-size:1rem}',
      '.etts-x{background:none;border:none;color:#9aa3c7;font-size:1.3rem;cursor:pointer;padding:.2rem .5rem}',
      '.etts-row{background:rgba(139,92,246,.07);border:1px solid rgba(139,92,246,.15);border-radius:14px;padding:.7rem .8rem;margin-bottom:.7rem}',
      '.etts-row>div{display:flex;align-items:center;gap:.6rem;margin-top:.5rem}',
      '.etts-row>div:first-child{margin-top:0}',
      '.etts-lab{font-weight:800;font-size:.92rem;flex:1}',
      '.etts-mini{font-size:.72rem;color:#9aa3c7;width:4.2rem;flex:none}',
      '.etts-sel{flex:1;background:#0b0f22;color:#e8eaf6;border:1px solid rgba(139,92,246,.3);border-radius:10px;padding:.45rem .55rem;font-size:.85rem;font-family:inherit}',
      '.etts-range{flex:1;accent-color:#8b5cf6}',
      '.etts-val{width:3rem;text-align:center;font-size:.8rem;color:#c4b5fd;font-weight:700;flex:none}',
      '.etts-pv{background:linear-gradient(135deg,#8b5cf6,#6366f1);border:none;color:#fff;border-radius:10px;padding:.42rem .7rem;font-size:.85rem;cursor:pointer;flex:none}',
      '.etts-pv:disabled{opacity:.5}',
      '.etts-note{font-size:.72rem;color:#9aa3c7;text-align:center;margin:.3rem 0 .8rem}',
      '.etts-foot{display:flex;gap:.6rem}',
      '.etts-btn{flex:1;border:1px solid rgba(139,92,246,.3);background:rgba(139,92,246,.12);color:#e8eaf6;border-radius:12px;padding:.6rem;font-size:.88rem;font-weight:700;cursor:pointer;font-family:inherit}'
    ].join('\n');

    var ov = h('div', { 'class': 'etts-ov' });
    var card = h('div', { 'class': 'etts-card' });
    ov.appendChild(card);
    card.appendChild(h('style', { text: css }));

    var closeBtn = h('button', { 'class': 'etts-x', text: '✕' });
    closeBtn.onclick = function () { ov.remove(); };
    card.appendChild(h('div', { 'class': 'etts-h' }, [
      h('b', { text: T.title }), closeBtn
    ]));

    var engRow = h('div', { 'class': 'etts-row' });
    engRow.appendChild(h('div', {}, [h('span', { 'class': 'etts-lab', text: T.engine })]));
    var engSel = h('select', { 'class': 'etts-sel' });
    [['edge', T.engineEdge], ['device', T.engineDevice]].forEach(function (o) {
      var opt = h('option', { value: o[0], text: o[1] });
      if (o[0] === engine()) opt.selected = true;
      engSel.appendChild(opt);
    });
    engSel.onchange = function () {
      lsSet('tts_engine', engSel.value);
      ov.remove();
      openSettings();
    };
    engRow.appendChild(h('div', {}, [engSel]));
    card.appendChild(engRow);

    var devMode = engine() === 'device';
    var allLangs = ['fr', 'ar', 'en'].concat(
      Object.keys(DEFAULT_VOICES).filter(function (k) {
        return ['fr', 'ar', 'en'].indexOf(k) < 0;
      }).sort());

    // search box to filter the (long) language list
    var langRows = [];
    var lq = h('input', { 'class': 'etts-sel', type: 'search',
      placeholder: T.search || '🔍', style: 'margin-bottom:.7rem' });
    lq.oninput = function () {
      var v = (lq.value || '').toLowerCase().trim();
      langRows.forEach(function (r) {
        r.style.display = (!v || r.dataset.key.indexOf(v) >= 0) ? '' : 'none';
      });
    };
    card.appendChild(lq);

    allLangs.forEach(function (lang) {
      var row = h('div', { 'class': 'etts-row' });
      row.dataset.key = (flagOf(DEFAULT_VOICES[lang]) + ' ' + (LANG_NAMES[lang] || '') + ' ' + lang).toLowerCase();
      langRows.push(row);
      row.appendChild(h('div', {}, [h('span', { 'class': 'etts-lab', text: flagOf(DEFAULT_VOICES[lang]) + ' ' + (LANG_NAMES[lang] || lang) })]));

      var sel = h('select', { 'class': 'etts-sel' });
      (VOICE_OPTIONS[lang] || VOICE_EXTRA[lang] || [DEFAULT_VOICES[lang]]).forEach(function (v) {
        var o = h('option', { value: v, text: voiceLabel(v) });
        if (v === voiceOf(lang)) o.selected = true;
        sel.appendChild(o);
      });
      sel.onchange = function () { lsSet('edge_voice_' + lang, sel.value); };
      if (devMode) sel.disabled = true;
      row.appendChild(h('div', {}, [h('span', { 'class': 'etts-mini', text: T.voice }), sel]));

      var val = h('span', { 'class': 'etts-val' });
      var rng = h('input', { 'class': 'etts-range', type: 'range', min: '-50', max: '50', step: '5' });
      rng.value = String(rateNum(lang));
      val.textContent = rateOf(lang);
      rng.oninput = function () {
        lsSet('edge_rate_' + lang, rng.value);
        val.textContent = rateOf(lang);
      };
      var pv = h('button', { 'class': 'etts-pv', text: '▶ ' + T.preview });
      if (devMode) { rng.disabled = true; pv.disabled = true; }
      pv.onclick = function () {
        pv.disabled = true;
        api.revive();
        play(SAMPLE[lang] || SAMPLE.en, lang).catch(function () {}).then(function () { pv.disabled = false; });
      };
      row.appendChild(h('div', {}, [h('span', { 'class': 'etts-mini', text: T.speed }), rng, val, pv]));

      card.appendChild(row);
    });

    card.appendChild(h('div', { 'class': 'etts-note', text: T.note }));

    var reset = h('button', { 'class': 'etts-btn', text: '↺ ' + T.reset });
    reset.onclick = function () {
      Object.keys(DEFAULT_VOICES).forEach(function (l) {
        try { localStorage.removeItem('edge_voice_' + l); localStorage.removeItem('edge_rate_' + l); } catch (e) {}
      });
      ov.remove();
      openSettings();
    };
    var done = h('button', { 'class': 'etts-btn', text: T.close });
    done.onclick = function () { ov.remove(); };
    card.appendChild(h('div', { 'class': 'etts-foot' }, [reset, done]));

    ov.onclick = function (e) { if (e.target === ov) ov.remove(); };
    return ov;
  }

  function openSettings() {
    if (sheetEl && sheetEl.parentNode) { sheetEl.remove(); }
    sheetEl = buildSheet();
    document.body.appendChild(sheetEl);
  }

  // warm the shared socket ahead of the first tap so the first speak is fast
  api.prewarm = function () {
    var p = plugin();
    if (p && !pluginDown && enabled() && p.prewarm) {
      try { p.prewarm({}).catch(function () {}); } catch (e) {}
    }
  };
  // clear 'down' marks so the next call retries every source fresh
  api.revive = function () { api.down = false; pluginDown = false; };
  api.engine = engine;
  api.enabled = enabled;
  api.setEnabled = setEnabled;
  api.openSettings = openSettings;
  api.supported = supported;
  api.audio = audio;
  api.playEntry = playEntry;
  api.play = play;
  // voices offered for a language (Edge names) — used by per-phrase pickers
  api.voices = function (lang) {
    return (VOICE_OPTIONS[lang] || VOICE_EXTRA[lang] || [DEFAULT_VOICES[lang]]).slice();
  };
  api.playUrl = playUrl;
  api.stop = stop;
  window.EdgeTTS = api;
})();
