/* =========================================================================
   Escudo Privado — app.js
   100% client-side. Images are processed with the Canvas API, links are
   analysed with the URL API and regular expressions. Nothing is uploaded.
   ========================================================================= */

(() => {
  'use strict';

  /* =======================================================================
   * 1. TRANSLATIONS (ES default · UR · EN)
   * ======================================================================= */
  const DICT = {
    es: {
      appName: 'Escudo Privado',
      appSub: 'Kit de privacidad 100% local',
      privacyTitle: 'Privacidad total en tu dispositivo',
      privacyText: 'Cero archivos y cero enlaces salen de tu teléfono. Todo se procesa dentro de tu navegador. No subimos, no guardamos y no rastreamos nada.',
      tabDni: 'Marca de agua DNI',
      tabLink: 'Inspector de enlaces',
      langLabel: 'Idioma',
      themeToggle: 'Cambiar tema claro/oscuro',
      footer: 'Sin servidores · Sin rastreadores · Sin cuentas',
      updateText: 'Hay una nueva versión disponible.',
      updateBtn: 'Actualizar',

      dniTitle: 'Protege tu documento',
      dniHelp: 'Sube una foto de tu DNI o pasaporte. Se añadirá una marca de agua antifraude antes de compartirla.',
      pickGallery: 'Elegir de la galería',
      pickCamera: 'Usar la cámara',
      noImage: 'Aún no has seleccionado ninguna imagen.',
      wmText: 'Texto de la marca de agua',
      wmDefault: 'COPIA NO VÁLIDA - SOLO TRÁMITE',
      opacity: 'Opacidad',
      fontSize: 'Tamaño de letra',
      color: 'Color del texto',
      customColor: 'Color personalizado',
      colorRed: 'Rojo',
      colorWhite: 'Blanco',
      colorBlack: 'Negro',
      grayscale: 'Convertir a blanco y negro (recomendado)',
      download: 'Descargar imagen protegida',
      metaNote: 'La imagen se redibuja en un lienzo, así se eliminan los metadatos (GPS, fecha, modelo de cámara).',
      errorImage: 'No se pudo leer esa imagen. Prueba con otra.',
      downloadError: 'No se pudo generar la imagen protegida.',

      linkTitle: 'Revisa un enlace sospechoso',
      linkHelp: 'Pega el enlace o el mensaje completo recibido por SMS o WhatsApp. El análisis se hace aquí mismo.',
      linkLabel: 'Enlace o mensaje',
      linkPlaceholder: 'Pega aquí el enlace...',
      paste: 'Pegar',
      analyze: 'Analizar',
      clear: 'Borrar',
      pasteUnsupported: 'Tu navegador no permite leer el portapapeles. Pega el enlace manualmente.',
      pasteEmpty: 'El portapapeles está vacío.',
      pasteDone: 'Enlace pegado y analizado.',
      noUrl: 'No se encontró ningún enlace en el texto.',
      riskTitle: 'Nivel de riesgo',
      riskLow: 'Riesgo bajo',
      riskMedium: 'Riesgo medio',
      riskHigh: 'Riesgo alto',
      flagsTitle: 'Señales detectadas',
      noFlags: 'No se detectaron señales de alerta. Aun así, no introduzcas datos personales sin verificar.',
      host: 'Dominio',
      protocol: 'Protocolo',
      normalizedUrl: 'URL normalizada',
      advice: 'Consejo: ningún banco, Correos, la DGT o la Seguridad Social piden contraseñas, códigos OTP o datos de tarjeta a través de enlaces. Ante la duda, escribe tú mismo la dirección oficial.',

      flagNoProtocol: 'El enlace no indica protocolo (https). No es posible confirmar que la conexión esté cifrada.',
      flagHttp: 'Conexión sin cifrar (HTTP): los datos pueden ser vistos o alterados.',
      flagUserinfo: 'Contiene el símbolo "@": truco para ocultar el dominio real.',
      flagIp: 'Usa una dirección IP ({host}) en lugar de un nombre de dominio.',
      flagShortener: 'Acortador de enlaces ({host}): oculta el destino real.',
      flagPunycode: 'Dominio con caracteres especiales (punycode): posible suplantación visual.',
      flagTld: 'Extensión de dominio sospechosa (.{tld}), muy usada en fraudes.',
      flagSubdomains: 'Demasiados subdominios ({count}): típico de páginas falsas.',
      flagHyphens: 'Muchos guiones en el dominio ({count}), común en webs fraudulentas.',
      flagBrand: 'Parece ser de {brand}, pero el dominio no es oficial.',
      flagTypo: 'El dominio imita a {brand} (letras cambiadas o añadidas).',
      flagKeywords: 'Palabras de urgencia o verificación en el enlace: {words}.'
    },

    ur: {
      appName: 'Escudo Privado',
      appSub: 'مقامی طور پر 100% محفوظ ٹول کٹ',
      privacyTitle: 'آپ کے آلے پر مکمل رازداری',
      privacyText: 'کوئی فائل اور کوئی لنک آپ کے فون سے باہر نہیں جاتا۔ سب کچھ آپ کے براؤزر کے اندر ہوتا ہے۔ ہم کچھ اپلوڈ، محفوظ یا ٹریک نہیں کرتے۔',
      tabDni: 'شناختی کارڈ واٹر مارک',
      tabLink: 'مشکوک لنک چیکر',
      langLabel: 'زبان',
      themeToggle: 'روشن/تاریک موڈ تبدیل کریں',
      footer: 'کوئی سرور نہیں · کوئی ٹریکر نہیں · کوئی اکاؤنٹ نہیں',
      updateText: 'نئی نسخہ دستیاب ہے۔',
      updateBtn: 'اپ ڈیٹ کریں',

      dniTitle: 'اپنے دستاویز کی حفاظت کریں',
      dniHelp: 'اپنے شناختی کارڈ یا پاسپورٹ کی تصویر منتخب کریں۔ شیئر کرنے سے پہلے اس پر دھوکہ دہی سے بچاؤ کا واٹر مارک لگ جائے گا۔',
      pickGallery: 'گیلری سے منتخب کریں',
      pickCamera: 'کیمرہ استعمال کریں',
      noImage: 'ابھی تک کوئی تصویر منتخب نہیں کی گئی۔',
      wmText: 'واٹر مارک کا متن',
      wmDefault: 'غیر مجاز کاپی - صرف تصدیق کے لیے',
      opacity: 'شفافیت',
      fontSize: 'فونٹ کا سائز',
      color: 'متن کا رنگ',
      customColor: 'اپنی مرضی کا رنگ',
      colorRed: 'سرخ',
      colorWhite: 'سفید',
      colorBlack: 'سیاہ',
      grayscale: 'سیاہ و سفید کریں (تجویز کردہ)',
      download: 'محفوظ تصویر ڈاؤن لوڈ کریں',
      metaNote: 'تصویر دوبارہ کینوس پر بنائی جاتی ہے، اس لیے مقام (GPS)، وقت اور کیمرے کی معلومات حذف ہو جاتی ہیں۔',
      errorImage: 'یہ تصویر پڑھی نہیں جا سکی۔ کوئی اور تصویر آزمائیں۔',
      downloadError: 'محفوظ تصویر تیار نہیں ہو سکی۔',

      linkTitle: 'مشکوک لنک کی جانچ کریں',
      linkHelp: 'SMS یا WhatsApp پر ملا ہوا لنک یا پورا پیغام یہاں چسپاں کریں۔ جانچ آپ کے آلے پر ہی ہوتی ہے۔',
      linkLabel: 'لنک یا پیغام',
      linkPlaceholder: 'یہاں لنک چسپاں کریں...',
      paste: 'چسپاں کریں',
      analyze: 'جانچیں',
      clear: 'صاف کریں',
      pasteUnsupported: 'آپ کا براؤزر کلپ بورڈ پڑھنے کی اجازت نہیں دیتا۔ لنک دستی طور پر چسپاں کریں۔',
      pasteEmpty: 'کلپ بورڈ خالی ہے۔',
      pasteDone: 'لنک چسپاں ہوا اور جانچ لیا گیا۔',
      noUrl: 'متن میں کوئی لنک نہیں ملا۔',
      riskTitle: 'خطرے کی سطح',
      riskLow: 'کم خطرہ',
      riskMedium: 'درمیانہ خطرہ',
      riskHigh: 'زیادہ خطرہ',
      flagsTitle: 'ملی ہوئی علامات',
      noFlags: 'خطرے کی کوئی واضح علامت نہیں ملی۔ پھر بھی ذاتی معلومات ڈالنے سے پہلے تصدیق کریں۔',
      host: 'ڈومین',
      protocol: 'پروٹوکول',
      normalizedUrl: 'مکمل URL',
      advice: 'مشورہ: کوئی بینک، Correos، DGT یا سوشل سیکیورٹی لنک کے ذریعے پاس ورڈ، OTP یا کارڈ کی تفصیلات نہیں مانگتا۔ شک ہو تو سرکاری پتہ خود براؤزر میں لکھ کر کھولیں۔',

      flagNoProtocol: 'لنک میں پروٹوکول (https) نہیں لکھا گیا۔ کنکشن کے محفوظ ہونے کی تصدیق ممکن نہیں۔',
      flagHttp: 'کنکشن غیر محفوظ ہے (HTTP)۔ ڈیٹا دیکھا یا بدلا جا سکتا ہے۔',
      flagUserinfo: 'لنک میں "@" کی علامت ہے، جو اصل ڈومین چھپانے کی ترکیب ہے۔',
      flagIp: 'ڈومین کی جگہ براہ راست IP پتہ ({host}) استعمال ہوا ہے۔',
      flagShortener: 'یہ شارٹنر سروس ({host}) ہے، اس سے اصل منزل چھپ جاتی ہے۔',
      flagPunycode: 'ڈومین خاص حروف (punycode) استعمال کرتا ہے جو ملتے جلتے حروف سے دھوکہ دے سکتے ہیں۔',
      flagTld: 'مشکوک ڈومین ایکسٹینشن (.{tld}) استعمال ہوئی ہے، جو فراڈ میں عام ہے۔',
      flagSubdomains: 'بہت زیادہ ذیلی ڈومین ({count}) ہیں، جو جعلی سائٹس میں عام ہے۔',
      flagHyphens: 'ڈومین میں بہت سے ہائفن ({count}) ہیں، جو جعلی ویب سائٹس کی علامت ہو سکتی ہے۔',
      flagBrand: 'یہ {brand} کا لنک لگتا ہے، مگر ڈومین سرکاری نہیں ہے۔',
      flagTypo: 'ڈومین {brand} سے ملتا جلتا ہے (حروف بدلے یا بڑھائے گئے)، ممکنہ نقل۔',
      flagKeywords: 'لنک میں دباؤ ڈالنے والے الفاظ ہیں: {words}۔'
    },

    en: {
      appName: 'Escudo Privado',
      appSub: 'Privacy toolkit · 100% local',
      privacyTitle: 'Total privacy on your device',
      privacyText: 'Zero files and zero links ever leave your phone. Everything runs inside your browser. We do not upload, store or track anything.',
      tabDni: 'ID Watermark',
      tabLink: 'Link Inspector',
      langLabel: 'Language',
      themeToggle: 'Toggle light/dark theme',
      footer: 'No servers · No trackers · No accounts',
      updateText: 'A new version is available.',
      updateBtn: 'Update',

      dniTitle: 'Protect your document',
      dniHelp: 'Upload a photo of your ID card or passport. An anti-fraud watermark is added before you share it.',
      pickGallery: 'Choose from gallery',
      pickCamera: 'Use camera',
      noImage: 'No image selected yet.',
      wmText: 'Watermark text',
      wmDefault: 'INVALID COPY - VERIFICATION ONLY',
      opacity: 'Opacity',
      fontSize: 'Font size',
      color: 'Text color',
      customColor: 'Custom color',
      colorRed: 'Red',
      colorWhite: 'White',
      colorBlack: 'Black',
      grayscale: 'Convert to grayscale (recommended)',
      download: 'Download protected image',
      metaNote: 'The image is redrawn on a canvas, which strips metadata (GPS, date, camera model).',
      errorImage: 'That image could not be read. Try another one.',
      downloadError: 'The protected image could not be generated.',

      linkTitle: 'Check a suspicious link',
      linkHelp: 'Paste the link or the full message you received by SMS or WhatsApp. The analysis happens right here.',
      linkLabel: 'Link or message',
      linkPlaceholder: 'Paste the link here...',
      paste: 'Paste',
      analyze: 'Analyze',
      clear: 'Clear',
      pasteUnsupported: 'Your browser does not allow reading the clipboard. Paste the link manually.',
      pasteEmpty: 'The clipboard is empty.',
      pasteDone: 'Link pasted and analyzed.',
      noUrl: 'No link was found in the text.',
      riskTitle: 'Risk level',
      riskLow: 'Low risk',
      riskMedium: 'Medium risk',
      riskHigh: 'High risk',
      flagsTitle: 'Red flags found',
      noFlags: 'No warning signs detected. Still, do not enter personal data without verifying.',
      host: 'Domain',
      protocol: 'Protocol',
      normalizedUrl: 'Normalized URL',
      advice: 'Tip: no bank, postal service, traffic authority or social security office asks for passwords, OTP codes or card details through a link. When in doubt, type the official address yourself.',

      flagNoProtocol: 'The link does not specify a protocol (https). It is not possible to confirm the connection is encrypted.',
      flagHttp: 'Unencrypted connection (HTTP): data can be read or altered.',
      flagUserinfo: 'Contains "@": a trick used to hide the real domain.',
      flagIp: 'Uses a raw IP address ({host}) instead of a domain name.',
      flagShortener: 'Link shortener ({host}): hides the real destination.',
      flagPunycode: 'Domain uses special characters (punycode): possible visual spoofing.',
      flagTld: 'Suspicious domain extension (.{tld}), frequently used in scams.',
      flagSubdomains: 'Too many subdomains ({count}): typical of fake pages.',
      flagHyphens: 'Many hyphens in the domain ({count}), common in fraudulent sites.',
      flagBrand: 'Appears to belong to {brand}, but the domain is not official.',
      flagTypo: 'The domain imitates {brand} (letters changed or added).',
      flagKeywords: 'Urgency or verification wording in the link: {words}.'
    }
  };

  const LANGS = ['es', 'ur', 'en'];
  const DEFAULT_LANG = 'es';
  const MAX_SIDE = 4096; // longest exported side in px: keeps mobile memory safe
  const FONT_STACK = "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, Tahoma, sans-serif";

  /* =======================================================================
   * 2. THREAT DATA FOR LINK INSPECTOR
   * ======================================================================= */
  const SHORTENERS = [
    'bit.ly', 'tinyurl.com', 'cutt.ly', 't.co', 'goo.gl', 'ow.ly', 'is.gd',
    'rebrand.ly', 'shorturl.at', 'tiny.cc', 'rb.gy', 's.id', 'v.gd', 'lnkd.in',
    't.ly', 'bl.ink', 'buff.ly', 'shorte.st'
  ];

  const SUSPICIOUS_TLDS = [
    'xyz', 'top', 'info', 'click', 'icu', 'cfd', 'buzz', 'sbs', 'rest', 'monster',
    'cam', 'zip', 'mov', 'tk', 'ml', 'ga', 'cf', 'gq', 'work', 'live', 'online', 'site', 'link'
  ];

  // keywords: how the brand appears in a hostname. official: the only domains that belong to it.
  const BRANDS = [
    { name: 'Correos', keywords: ['correos'], official: ['correos.es', 'correos.com'] },
    { name: 'DGT', keywords: ['dgt'], official: ['dgt.es', 'dgt.gob.es'] },
    { name: 'Agencia Tributaria', keywords: ['agenciatributaria', 'aeat'], official: ['agenciatributaria.gob.es', 'agenciatributaria.es'] },
    { name: 'Seguridad Social', keywords: ['seg-social', 'seguridadsocial'], official: ['seg-social.es', 'seguridadsocial.es'] },
    { name: 'BBVA', keywords: ['bbva'], official: ['bbva.es', 'bbva.com'] },
    { name: 'Santander', keywords: ['santander'], official: ['santander.com', 'santander.es', 'bancosantander.es'] },
    { name: 'CaixaBank', keywords: ['caixabank'], official: ['caixabank.es', 'caixabank.com'] },
    { name: 'Iberdrola', keywords: ['iberdrola'], official: ['iberdrola.es', 'iberdrola.com'] },
    { name: 'Endesa', keywords: ['endesa'], official: ['endesa.com', 'endesa.es'] },
    { name: 'WhatsApp', keywords: ['whatsapp'], official: ['whatsapp.com', 'whatsapp.net'] },
    { name: 'PayPal', keywords: ['paypal'], official: ['paypal.com', 'paypal.me'] }
  ];

  const PRESSURE_WORDS = [
    'verif', 'confirm', 'login', 'signin', 'secure', 'update', 'actualiz', 'suspend',
    'bloque', 'urgent', 'unlock', 'reembolso', 'refund', 'paquete', 'aduana', 'multa',
    'pago', 'factura', 'cuenta', 'otp', 'valida'
  ];

  const RISK_KEY = { low: 'riskLow', medium: 'riskMedium', high: 'riskHigh' };

  /* =======================================================================
   * 3. STATE & HELPERS
   * ======================================================================= */
  const state = {
    lang: DEFAULT_LANG,
    theme: 'light',
    tab: 'dni',
    lastRaw: '',
    dni: {
      original: null,   // full-res (capped) source canvas, never modified
      base: null,       // original or grayscale copy used for drawing
      w: 0,
      h: 0,
      grayscale: false,
      color: '#e11d48'
    }
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function t(key, vars = {}) {
    const dict = DICT[state.lang] || DICT[DEFAULT_LANG];
    const str = dict[key] ?? DICT[DEFAULT_LANG][key] ?? key;
    return str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
  }

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else node.setAttribute(k, v);
    }
    for (const child of children) node.append(child);
    return node;
  }

  function setMsg(id, text) {
    const node = $(id);
    if (node) node.textContent = text || '';
  }

  /* =======================================================================
   * 4. LANGUAGE, DIRECTION & THEME
   * ======================================================================= */
  function applyLang(lang) {
    state.lang = LANGS.includes(lang) ? lang : DEFAULT_LANG;
    const root = document.documentElement;
    root.lang = state.lang;
    root.dir = state.lang === 'ur' ? 'rtl' : 'ltr';
    document.body.classList.toggle('font-urdu', state.lang === 'ur');

    $$('[data-i18n]').forEach((n) => { n.textContent = t(n.dataset.i18n); });
    $$('[data-i18n-placeholder]').forEach((n) => { n.placeholder = t(n.dataset.i18nPlaceholder); });
    $$('[data-i18n-aria]').forEach((n) => { n.setAttribute('aria-label', t(n.dataset.i18nAria)); });
    $$('[data-i18n-title]').forEach((n) => { n.title = t(n.dataset.i18nTitle); });

    $$('.lang-switch button').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang));
    });

    document.title = t('appName');
    try { localStorage.setItem('ep-lang', state.lang); } catch (_) { /* storage may be blocked */ }

    // Re-render dynamic content in the new language.
    if (state.lastRaw.trim()) renderLinkFromState();
    if (state.dni.base) scheduleRedraw();
    updateOutputs();
  }

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = state.theme;
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = state.theme === 'dark' ? '#0b1412' : '#0f766e';
    try { localStorage.setItem('ep-theme', state.theme); } catch (_) { /* ignore */ }
  }

  function showTab(name) {
    state.tab = name;
    $$('.tab').forEach((b) => {
      const on = b.dataset.tab === name;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    $('#panel-dni').hidden = name !== 'dni';
    $('#panel-link').hidden = name !== 'link';
  }

  /* =======================================================================
   * 5. MODULE 1 — DNI / DOCUMENT WATERMARKER (Canvas API)
   * ======================================================================= */
  let rafId = 0;

  function scheduleRedraw() {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      drawPreview();
    });
  }

  function loadImageFile(file) {
    if (!file) return;
    if (!file.type || !file.type.startsWith('image/')) {
      setMsg('#dniMsg', t('errorImage'));
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      setImage(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      setMsg('#dniMsg', t('errorImage'));
    };
    img.src = objectUrl;
  }

  function setImage(img) {
    const nw = img.naturalWidth;
    const nh = img.naturalHeight;
    if (!nw || !nh) {
      setMsg('#dniMsg', t('errorImage'));
      return;
    }

    const scale = Math.min(1, MAX_SIDE / Math.max(nw, nh));
    const w = Math.max(1, Math.round(nw * scale));
    const h = Math.max(1, Math.round(nh * scale));

    const original = document.createElement('canvas');
    original.width = w;
    original.height = h;
    original.getContext('2d').drawImage(img, 0, 0, w, h);

    Object.assign(state.dni, { original, w, h });
    setMsg('#dniMsg', '');
    $('#dniEmpty').hidden = true;
    $('#previewCanvas').hidden = false;
    $('#controls').hidden = false;
    $('#downloadBtn').disabled = false;

    buildBase();
    drawPreview();
  }

  /* Grayscale via luminance (ITU-R BT.601). Done per pixel so it works
     on every browser, including older Safari without ctx.filter. */
  function buildBase() {
    const { original, w, h, grayscale } = state.dni;
    if (!original) return;

    if (!grayscale) {
      state.dni.base = original;
      return;
    }

    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const cx = c.getContext('2d');
    cx.drawImage(original, 0, 0);
    const imageData = cx.getImageData(0, 0, w, h);
    const d = imageData.data;
    for (let i = 0; i < d.length; i += 4) {
      const y = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      d[i] = y;
      d[i + 1] = y;
      d[i + 2] = y;
    }
    cx.putImageData(imageData, 0, 0);
    state.dni.base = c;
  }

  function readControls() {
    return {
      text: $('#wmText').value.trim() || t('wmDefault'),
      opacity: Number($('#opacity').value) / 100,
      sizePct: Number($('#fontSize').value),
      color: state.dni.color
    };
  }

  function updateOutputs() {
    $('#opacityOut').textContent = `${$('#opacity').value}%`;
    $('#sizeOut').textContent = `${$('#fontSize').value}%`;
  }

  function contrastStroke(hex) {
    const n = parseInt(hex.slice(1), 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    return luma > 140 ? '#000000' : '#ffffff';
  }

  /* Repeated diagonal watermark covering the whole image. */
  function drawWatermark(ctx, w, h, opts) {
    const size = Math.max(12, Math.round((Math.min(w, h) * opts.sizePct) / 100));

    ctx.save();
    ctx.font = `700 ${size}px ${FONT_STACK}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.globalAlpha = opts.opacity;

    const textWidth = ctx.measureText(opts.text).width;
    const stepX = textWidth + size * 1.6;
    const stepY = size * 3.2;
    const reach = Math.hypot(w, h);
    const rows = Math.ceil(reach / stepY) + 1;
    const cols = Math.ceil(reach / stepX) + 2;

    ctx.translate(w / 2, h / 2);
    ctx.rotate(-Math.PI / 6);

    ctx.fillStyle = opts.color;
    ctx.strokeStyle = contrastStroke(opts.color);
    ctx.lineWidth = Math.max(1, size / 14);
    ctx.lineJoin = 'round';

    for (let r = -rows; r <= rows; r++) {
      const y = r * stepY;
      const offset = (Math.abs(r) % 2) * (stepX / 2); // staggered rows
      for (let c = -cols; c <= cols; c++) {
        const x = c * stepX + offset;
        ctx.strokeText(opts.text, x, y);
        ctx.fillText(opts.text, x, y);
      }
    }
    ctx.restore();
  }

  function drawPreview() {
    const { base, w, h } = state.dni;
    if (!base) return;

    const canvas = $('#previewCanvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(base, 0, 0, w, h);
    drawWatermark(ctx, w, h, readControls());
  }

  function downloadProtectedImage() {
    const canvas = $('#previewCanvas');
    if (!state.dni.base) return;

    canvas.toBlob((blob) => {
      if (!blob) {
        setMsg('#dniMsg', t('downloadError'));
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `escudo-protegido-${Date.now()}.jpg`;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      logUsage('dni_watermark');
    }, 'image/jpeg', 0.92);
  }

  /* =======================================================================
   * 6. MODULE 2 — SCAM & PHISHING LINK INSPECTOR (URL API + RegExp)
   * ======================================================================= */

  /* Pull the first link out of a pasted message (SMS, WhatsApp text...). */
  function extractCandidate(raw) {
    const text = raw.trim();
    const match =
      text.match(/https?:\/\/[^\s<>"']+/i) ||
      text.match(/\bwww\.[^\s<>"']+/i) ||
      text.match(/(?:^|\s)((?:(?:[a-z0-9-]+\.)+[a-z]{2,}|(?:\d{1,3}\.){3}\d{1,3})(?:[\/?#][^\s<>"']*)?)/i);
    if (!match) return null;
    const candidate = (match[1] || match[0]).trim();
    return candidate.replace(/[.,;:!?)\]}]+$/, '');
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(
          prev[j] + 1,
          cur[j - 1] + 1,
          prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
      prev = cur;
    }
    return prev[b.length];
  }

  function matchesBrandKeyword(host, labels, kw) {
    if (kw.length <= 4) {
      const tokens = host.split(/[.\-_]+/);
      return tokens.includes(kw);
    }
    const compact = host.replace(/[.\-_]/g, '');
    return compact.includes(kw.replace(/-/g, ''));
  }

  function checkBrands(host, labels, add) {
    for (const brand of BRANDS) {
      const official = brand.official.some((d) => host === d || host.endsWith(`.${d}`));
      if (official) return; // genuine domain of a known service

      if (brand.keywords.some((kw) => matchesBrandKeyword(host, labels, kw))) {
        add('flagBrand', 'high', { brand: brand.name });
        return;
      }
    }

    // Typosquatting: second-level label is 1-2 edits away from a brand name.
    const sld = labels.length >= 2 ? labels[labels.length - 2] : '';
    for (const brand of BRANDS) {
      const primary = brand.keywords[0].replace(/-/g, '');
      if (primary.length < 5 || sld.length < 4) continue;
      const dist = levenshtein(sld, primary);
      const maxDist = primary.length <= 6 ? 1 : 2;
      if (dist > 0 && dist <= maxDist) {
        add('flagTypo', 'high', { brand: brand.name });
        return;
      }
    }
  }

  function analyzeLink(raw) {
    const candidate = extractCandidate(raw);
    if (!candidate) return null;

    const hasProtocol = /^https?:\/\//i.test(candidate);
    let url;
    try {
      url = new URL(hasProtocol ? candidate : `https://${candidate}`);
    } catch (_) {
      return null;
    }

    const host = url.hostname.toLowerCase();
    const labels = host.split('.').filter(Boolean);
    const isIP = /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.startsWith('[');
    const flags = [];
    const add = (key, level, vars = {}) => flags.push({ key, level, vars });

    if (!hasProtocol) add('flagNoProtocol', 'low');
    if (url.protocol === 'http:') add('flagHttp', 'medium');
    if (url.username || url.password) add('flagUserinfo', 'high');

    if (isIP) {
      add('flagIp', 'high', { host });
    } else {
      if (SHORTENERS.some((s) => host === s || host.endsWith(`.${s}`))) {
        add('flagShortener', 'medium', { host });
      }
      if (host.includes('xn--')) add('flagPunycode', 'medium');

      const tld = labels[labels.length - 1] || '';
      if (SUSPICIOUS_TLDS.includes(tld)) add('flagTld', 'medium', { tld });

      const effective = labels[0] === 'www' ? labels.length - 1 : labels.length;
      const subs = Math.max(0, effective - 2);
      if (subs >= 3) add('flagSubdomains', 'medium', { count: subs });

      const hyphens = (host.match(/-/g) || []).length;
      if (hyphens >= 3) add('flagHyphens', 'low', { count: hyphens });

      checkBrands(host, labels, add);
    }

    let haystack = `${url.pathname}${url.search}`;
    try { haystack = decodeURIComponent(haystack); } catch (_) { /* keep raw */ }
    haystack = haystack.toLowerCase();
    const words = PRESSURE_WORDS.filter((w) => haystack.includes(w));
    if (words.length) add('flagKeywords', 'low', { words: words.slice(0, 4).join(', ') });

    const count = (lvl) => flags.filter((f) => f.level === lvl).length;
    let risk = 'low';
    if (count('high') > 0 || count('medium') >= 2) risk = 'high';
    else if (count('medium') === 1 || count('low') >= 2) risk = 'medium';

    return { url: url.href, host, protocol: url.protocol, flags, risk };
  }

  function renderLinkResult(res) {
    const box = $('#linkResult');
    box.hidden = false;

    const flagItems = res.flags.map((f) =>
      el('li', {}, [
        el('span', { class: `dot dot-${f.level}`, 'aria-hidden': 'true' }),
        el('span', { text: t(f.key, f.vars) })
      ])
    );

    box.replaceChildren(
      el('div', { class: 'result-head' }, [
        el('h2', { text: t('riskTitle') }),
        el('span', { class: `risk risk-${res.risk}`, text: t(RISK_KEY[res.risk]) })
      ]),
      el('dl', { class: 'details' }, [
        el('dt', { text: t('host') }),
        el('dd', { class: 'ltr mono wrap', dir: 'ltr', text: res.host }),
        el('dt', { text: t('protocol') }),
        el('dd', { class: 'ltr mono', dir: 'ltr', text: res.protocol.replace(':', '').toUpperCase() }),
        el('dt', { text: t('normalizedUrl') }),
        el('dd', { class: 'ltr mono wrap', dir: 'ltr', text: res.url })
      ]),
      el('h3', { text: t('flagsTitle') }),
      flagItems.length
        ? el('ul', { class: 'flags' }, flagItems)
        : el('p', { class: 'muted', text: t('noFlags') }),
      el('p', { class: 'advice', text: t('advice') })
    );
  }

  function renderLinkFromState() {
    const res = analyzeLink(state.lastRaw);
    if (!res) {
      const box = $('#linkResult');
      box.hidden = true;
      setMsg('#linkMsg', t('noUrl'));
      return;
    }
    setMsg('#linkMsg', '');
    renderLinkResult(res);
  }

  function runLinkAnalysis() {
    const raw = $('#linkInput').value;
    state.lastRaw = raw;

    if (!raw.trim()) {
      $('#linkResult').hidden = true;
      setMsg('#linkMsg', t('noUrl'));
      return;
    }
    const res = analyzeLink(raw);
    if (!res) {
      $('#linkResult').hidden = true;
      setMsg('#linkMsg', t('noUrl'));
      return;
    }
    setMsg('#linkMsg', '');
    renderLinkResult(res);
    logUsage('link_inspector');
  }

  async function pasteFromClipboard() {
    if (!navigator.clipboard || typeof navigator.clipboard.readText !== 'function') {
      setMsg('#linkMsg', t('pasteUnsupported'));
      return;
    }
    try {
      const text = (await navigator.clipboard.readText()).trim();
      if (!text) {
        setMsg('#linkMsg', t('pasteEmpty'));
        return;
      }
      $('#linkInput').value = text;
      runLinkAnalysis();
      setMsg('#linkMsg', t('pasteDone'));
    } catch (_) {
      setMsg('#linkMsg', t('pasteUnsupported'));
    }
  }

  function clearLinkPanel() {
    $('#linkInput').value = '';
    state.lastRaw = '';
    $('#linkResult').hidden = true;
    setMsg('#linkMsg', '');
    $('#linkInput').focus();
  }

  /* =======================================================================
   * 7. INIT & EVENT WIRING
   * ======================================================================= */
  function init() {
    // Theme: saved choice, otherwise follow the system.
    let savedTheme = null;
    try { savedTheme = localStorage.getItem('ep-theme'); } catch (_) { /* ignore */ }
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

    // Language: saved choice, default Spanish.
    let savedLang = null;
    try { savedLang = localStorage.getItem('ep-lang'); } catch (_) { /* ignore */ }
    applyLang(LANGS.includes(savedLang) ? savedLang : DEFAULT_LANG);

    showTab('dni');

    // Language switcher
    $$('.lang-switch button').forEach((b) => {
      b.addEventListener('click', () => applyLang(b.dataset.lang));
    });

    $('#themeToggle').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Tabs
    $$('.tab').forEach((b) => {
      b.addEventListener('click', () => showTab(b.dataset.tab));
    });

    // DNI: file inputs (reset value so the same file can be picked again)
    ['#fileGallery', '#fileCamera'].forEach((sel) => {
      $(sel).addEventListener('change', (e) => {
        const input = e.currentTarget;
        loadImageFile(input.files && input.files[0]);
        input.value = '';
      });
    });

    // DNI: live controls
    const liveInputs = ['#wmText', '#opacity', '#fontSize'];
    liveInputs.forEach((sel) => {
      $(sel).addEventListener('input', () => {
        updateOutputs();
        scheduleRedraw();
      });
    });

    $$('.swatch').forEach((b) => {
      b.addEventListener('click', () => {
        state.dni.color = b.dataset.color;
        $$('.swatch').forEach((s) => s.setAttribute('aria-pressed', String(s === b)));
        $('#customColor').value = b.dataset.color;
        scheduleRedraw();
      });
    });

    $('#customColor').addEventListener('input', (e) => {
      state.dni.color = e.target.value;
      $$('.swatch').forEach((s) => s.setAttribute('aria-pressed', 'false'));
      scheduleRedraw();
    });

    $('#grayscale').addEventListener('change', (e) => {
      state.dni.grayscale = e.target.checked;
      buildBase();
      scheduleRedraw();
    });

    $('#downloadBtn').addEventListener('click', downloadProtectedImage);

    // Link inspector
    $('#pasteBtn').addEventListener('click', pasteFromClipboard);
    $('#analyzeBtn').addEventListener('click', runLinkAnalysis);
    $('#clearBtn').addEventListener('click', clearLinkPanel);
    $('#linkInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') runLinkAnalysis();
    });

    // Offline support and update prompt (only where service workers are allowed)
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      setupServiceWorker();
    }
  }

  /* Registers the service worker, offers an update banner when a new version
     is waiting, and reloads once the user accepts it. The new worker is never
     activated on its own, so the user is not interrupted mid-task. */
  function setupServiceWorker() {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let reloading = false;

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      // Skip the first install (no previous version to replace).
      if (!hadController || reloading) return;
      reloading = true;
      location.reload();
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').then((reg) => {
        const banner = $('#updateBanner');
        const updateBtn = $('#updateBtn');

        const offerUpdate = () => {
          if (!navigator.serviceWorker.controller) return; // first install
          banner.hidden = false;
        };

        if (reg.waiting) offerUpdate();

        reg.addEventListener('updatefound', () => {
          const worker = reg.installing;
          if (!worker) return;
          worker.addEventListener('statechange', () => {
            if (worker.state === 'installed') offerUpdate();
          });
        });

        updateBtn.addEventListener('click', () => {
          if (!reg.waiting) return;
          updateBtn.disabled = true;
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        });
      }).catch(() => { /* app still works online */ });
    });
  }

  function updateInitialOutputs() { updateOutputs(); }

  /* =======================================================================
   * 8. OPTIONAL: ANONYMOUS USAGE COUNTER (SUPABASE) — MODULAR
   * -----------------------------------------------------------------------
   * Sends ONLY anonymous counts: { tool_used, language, created_at }.
   * Never sends images, links, watermark text, IP addresses or identifiers.
   *
   * Leave both constants empty to keep the app 100% offline (no requests).
   *
   * To enable:
   *   1. In Supabase, open the SQL editor and run:
   *        create table usage_events (
   *          id bigint generated always as identity primary key,
   *          tool_used text not null,
   *          language text not null,
   *          created_at timestamptz not null default now()
   *        );
   *        alter table usage_events enable row level security;
   *        create policy "anon can insert counts" on usage_events
   *          for insert to anon with check (true);
   *   2. Paste your Project URL and the public anon key below.
   *      Never use the service_role key in a client app.
   * ======================================================================= */
  const SUPABASE_URL = '';        // e.g. 'https://your-project-ref.supabase.co'
  const SUPABASE_ANON_KEY = '';   // e.g. 'eyJhbGciOi...' (public anon key)

  function logUsage(toolUsed) {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return; // unconfigured: stay offline
    try {
      fetch(`${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/usage_events`, {
        method: 'POST',
        keepalive: true,
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({
          tool_used: toolUsed,
          language: state.lang,
          created_at: new Date().toISOString()
        })
      }).catch(() => { /* analytics must never break the app */ });
    } catch (_) { /* ignore */ }
  }

  /* ----------------------------------------------------------------------- */
  init();
  updateInitialOutputs();
})();
