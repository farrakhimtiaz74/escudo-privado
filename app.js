/* =========================================================================
   Escudo Privado — app.js
   100% client-side: Canvas, URL, FileReader, Web Crypto (PBKDF2 + AES-GCM)
   and a pure-JS JPEG/EXIF reader. Nothing is uploaded.
   The optional anonymous usage counter is at the bottom of this file.
   ========================================================================= */

(() => {
  'use strict';

  /* =======================================================================
   * 1. TRANSLATIONS — ES (default) · UR · EN  (single dictionary)
   * ======================================================================= */
  const DICT = {
    es: {
      appName: 'Escudo Privado',
      appSub: 'Kit de privacidad 100% local',
      privacyTitle: 'Privacidad total en tu dispositivo',
      privacyText: 'Cero archivos y cero enlaces salen de tu teléfono. Todo se procesa en tu navegador. No subimos, no guardamos y no rastreamos nada.',
      langLabel: 'Idioma',
      themeToggle: 'Cambiar tema claro/oscuro',
      footer: 'Sin servidores · Sin rastreadores · Sin cuentas',
      updateText: 'Hay una nueva versión disponible.',
      updateBtn: 'Actualizar',
      pickGallery: 'Elegir de la galería',
      pickCamera: 'Usar la cámara',
      pickPhoto: 'Elegir foto',
      download: 'Descargar',
      errorImage: 'No se pudo leer esa imagen. Prueba con otra.',
      downloadError: 'No se pudo generar el archivo.',
      share: 'Compartir',
      copy: 'Copiar',
      copied: '¡Copiado!',

      tabDni: 'Marca DNI',
      tabLink: 'Enlaces',
      tabMeta: 'Metadatos',
      tabStash: 'Secretos',
      tabCrack: 'Contraseña',
      tabRedact: 'Difuminar',
      tabScore: 'Mi score',

      dniTitle: 'Protege tu documento',
      dniHelp: 'Sube una foto de tu DNI o pasaporte. Se estampa una marca antifraude y una etiqueta de rastreo antes de compartirla.',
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
      metaNote: 'La imagen se redibuja en un lienzo, así se eliminan los metadatos (GPS, fecha, modelo de cámara).',
      canaryLabel: 'Etiqueta de rastreo (destinatario o uso)',
      canaryPlaceholder: 'Ej.: Banco Santander, alquiler del piso',
      canaryHelp: 'Se estampa un código único con el destinatario y la fecha. Si el documento se filtra, sabrás de dónde salió.',
      canaryId: 'ID',
      chipBank: 'Banco',
      chipRent: 'Alquiler',
      chipJob: 'Empleo',
      chipProcedure: 'Trámite',

      linkTitle: 'Revisa un mensaje o enlace sospechoso',
      linkHelp: 'Pega el mensaje completo o el enlace recibido por SMS o WhatsApp. El análisis se hace aquí mismo.',
      linkLabel: 'Mensaje o enlace',
      linkPlaceholder: 'Pega aquí el mensaje o el enlace...',
      paste: 'Pegar',
      analyze: 'Analizar',
      clear: 'Borrar',
      pasteUnsupported: 'Tu navegador no permite leer el portapapeles. Pega el texto manualmente.',
      pasteEmpty: 'El portapapeles está vacío.',
      pasteDone: 'Texto pegado y analizado.',
      noUrl: 'No hay nada que analizar: pega un mensaje o un enlace.',
      sampleLabel: 'Prueba con un ejemplo:',
      sampleBank: 'Banco',
      sampleDelivery: 'Paquete',
      sampleIp: 'Premio',
      sampleSafe: 'Factura',
      sampleBankText: 'BBVA: tu cuenta será bloqueada hoy. Verifica tus datos urgentemente: http://bbva-seguridad.xyz/login',
      sampleDeliveryText: 'Correos: tu paquete está retenido. Paga 1,99 € para liberarlo: https://correos-envio.top/pago',
      sampleIpText: 'Felicidades, has ganado un premio gratis. Reclámalo ya: http://185.23.11.9/gana',
      sampleSafeText: 'Iberdrola: tu factura de luz ya está disponible: https://www.iberdrola.es/facturas',
      riskTitle: 'Nivel de riesgo',
      riskLow: 'Riesgo bajo',
      riskMedium: 'Riesgo medio',
      riskHigh: 'Riesgo alto',
      noFlags: 'No se detectaron señales de alerta. Aun así, no introduzcas datos personales sin verificar.',
      flagsTitle: 'Señales detectadas',
      highlightTitle: 'Texto analizado',
      highlightLegend: 'Enlace · Palabras de presión',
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
      flagKeywords: 'Palabras de urgencia o verificación en la dirección: {words}.',
      flagTrigger: 'Frase típica de estafa ({cat}): «{word}».',
      trigUrgency: 'urgencia',
      trigThreat: 'amenaza',
      trigMoney: 'dinero',
      trigData: 'datos sensibles',
      cardBtn: 'Crear tarjeta de alerta',
      cardTitle: 'Alerta de estafa',
      cardRiskLabel: 'Nivel de riesgo',
      cardReasons: 'Motivos',
      cardNoReasons: 'Sin señales claras, pero verifica siempre.',
      cardFooter: 'Analizado en el dispositivo con Escudo Privado',
      counterDisclosure: 'Se envían recuentos anónimos de uso (solo el nombre de la herramienta y el idioma). Tus fotos, textos y contraseñas nunca se envían.',
      cardTitleLow: 'Revisión de seguridad',
      useLast: 'Usar la última foto',
      clearAll: 'Borrar todo',
      clearAllConfirm: 'Se borrarán las fotos, textos y contraseñas de esta página. ¿Continuar?',
      clearedMsg: 'Todo borrado de la memoria de esta página.',
      verifyTitle: 'Compruébalo tú mismo',
      verifyStep1: 'Abre las herramientas de desarrollador de tu navegador y ve a la pestaña «Red» (Network).',
      verifyStep2: 'Usa las herramientas: sube una foto, analiza un mensaje, cifra un texto.',
      verifyStep3: 'No debe aparecer ninguna petición nueva. Solo verás los archivos de esta página y, la primera vez, la fuente de Google Fonts.',
      howDni: 'Qué hace: estampa una marca y una etiqueta de rastreo en tu foto. Qué no hace: no impide copiarla, y la marca puede recortarse.',
      howLink: 'Qué hace: busca señales típicas de estafa en el texto y el enlace. Qué no hace: nunca abre el enlace, y un resultado «bajo» no prueba que sea seguro.',
      howMeta: 'Qué hace: lee los datos EXIF de una foto JPEG y crea una copia sin ellos. La copia se redibuja, así que su tamaño puede cambiar.',
      howStash: 'Qué hace: cifra con tu contraseña (AES-GCM). Qué no hace: si olvidas la contraseña, nadie puede recuperar el texto, tampoco nosotros.',
      howCrack: 'Qué hace: calcula una estimación en tu dispositivo. Qué no hace: no prueba la contraseña en ningún sitio ni la guarda.',
      howRedact: 'Qué hace: pixela o tapa las zonas que tú señalas. Qué no hace: no detecta datos sensibles por sí solo; decides tú qué tapar.',
      howScore: 'Qué hace: calcula tu puntuación con 8 preguntas sobre tus hábitos. Qué no hace: no revisa tus dispositivos ni tus cuentas.',
      cardCopy: 'Copiar texto',
      copyError: 'No se pudo copiar. Selecciónalo manualmente.',

      metaTitle: 'Qué revela tu foto',
      metaHelp: 'Lee los datos ocultos (EXIF) de una foto JPEG sin subirla, y elimínalos antes de compartir.',
      metaNoExif: 'Esta foto no contiene datos EXIF.',
      metaNotJpeg: 'Este archivo no es JPEG, así que no tiene EXIF estándar.',
      metaReadError: 'No se pudieron leer los metadatos.',
      metaMake: 'Fabricante',
      metaModel: 'Modelo',
      metaDate: 'Fecha de captura',
      metaGps: 'Ubicación GPS',
      metaNoGps: 'Sin ubicación GPS. ✔',
      metaMap: 'Ver en el mapa',
      metaWarnGps: 'Esta foto revela dónde estabas. Elimínalo antes de compartirla.',
      metaStrip: 'Eliminar metadatos y generar copia',
      metaSizeBefore: 'Antes',
      metaSizeAfter: 'Después',
      metaStripDownload: 'Descargar copia limpia',

      stashTitle: 'Caja fuerte de texto',
      stashHelp: 'Cifra una nota (PIN, clave Wi-Fi) con una contraseña tuya. Usa AES-GCM con PBKDF2. Sin la contraseña no se puede leer.',
      modeEncrypt: 'Cifrar',
      modeDecrypt: 'Descifrar',
      formatText: 'Texto',
      formatEmoji: 'Emoji 😀',
      passLabel: 'Contraseña (passphrase)',
      passPlaceholder: 'Mínimo 6 caracteres',
      inputLabelEnc: 'Texto a cifrar',
      inputLabelDec: 'Texto cifrado o emojis',
      inputPlaceholderEnc: 'Ej.: PIN de la tarjeta 4821',
      inputPlaceholderDec: 'Pega aquí el texto cifrado',
      outputLabel: 'Resultado',
      runEnc: 'Cifrar',
      runDec: 'Descifrar',
      stashNeedPass: 'La contraseña debe tener al menos 6 caracteres.',
      stashNoInput: 'Escribe un texto primero.',
      stashDecryptFail: 'No se pudo descifrar: contraseña incorrecta o texto dañado.',
      stashBadEmoji: 'Este texto de emojis no es válido.',

      crackTitle: 'Medidor de fuerza de contraseñas',
      crackWarn: 'No escribas contraseñas reales que uses. Prueba muestras o genera una nueva. Nada se guarda ni se envía.',
      crackLabel: 'Contraseña de prueba',
      crackPlaceholder: 'Ej.: Tr3s-Gatos!',
      crackGen: 'Generar segura',
      crackClear: 'Borrar',
      crackTimeLabel: 'Tiempo estimado para descifrarla',
      crackEntropyLabel: 'Combinaciones posibles',
      crackRateNote: 'Supone 100 mil millones de intentos por segundo (GPU con hash rápido). Cifras aproximadas.',
      crackInstant: 'Instantáneo',
      crackCommon: 'Está en la lista de contraseñas más usadas: se descifra al instante.',
      unitSec: 'segundos',
      unitMin: 'minutos',
      unitHour: 'horas',
      unitDay: 'días',
      unitYear: 'años',
      unitCentury: 'siglos',
      crackTipsTitle: 'Consejos',
      tipLength: 'Usa al menos 14 caracteres; la longitud pesa más que los símbolos.',
      tipMix: 'Mezcla mayúsculas, minúsculas, números y símbolos.',
      tipCommon: 'Evita palabras y patrones famosos (123456, password, nombres).',
      tipPhrase: 'Una frase de 4-5 palabras aleatorias es fácil de recordar y muy fuerte.',
      tipManager: 'Usa un gestor de contraseñas y una distinta para cada cuenta.',
      tipTwoFactor: 'Activa la verificación en dos pasos en las cuentas importantes.',

      redactTitle: 'Tapa datos sensibles',
      redactHelp: 'Arrastra sobre el rostro, el teléfono, el IBAN o el DNI para pixelarlo o taparlo. Todo ocurre en tu dispositivo.',
      redactNeedImage: 'Carga una foto primero.',
      redactModePixel: 'Pixelar',
      redactModeBar: 'Barra negra',
      redactCompare: 'Ver original',
      redactCompareBack: 'Ver censurado',
      redactUndo: 'Deshacer',
      redactClear: 'Quitar todo',
      redactHint: 'Consejo: cubre con holgura; a veces una zona pequeña pixelada se puede leer.',
      redactDownload: 'Descargar imagen censurada',

      scoreTitle: 'Tu puntuación de privacidad',
      scoreHelp: '8 preguntas sobre tus hábitos. Solo tú ves el resultado.',
      scoreQuestion: 'Pregunta {n} de {total}',
      scoreOf: 'de 100',
      scoreRestart: 'Repetir el test',
      scoreTipsTitle: 'Mejoras para ti',
      scoreTipsNone: '¡Excelente! Mantén estos hábitos.',
      rankNovice: 'Novato',
      rankApprentice: 'Aprendiz',
      rankGuardian: 'Guardián',
      rankMaster: 'Escudo Maestro',
      scoreCardCaption: 'Mi puntuación de privacidad',
      quiz: [
        { q: '¿Cómo compartes una foto de tu DNI?', o: ['Por WhatsApp, sin marca ni etiqueta', 'Solo para un trámite concreto, sin marca', 'Con marca de agua y etiqueta de rastreo'], tip: 'Pon marca de agua y una etiqueta de destinatario antes de enviar tu DNI.' },
        { q: '¿Reutilizas contraseñas entre cuentas?', o: ['Sí, casi siempre', 'A veces', 'No, cada cuenta tiene la suya'], tip: 'Un gestor de contraseñas te permite tener una distinta para cada cuenta.' },
        { q: 'Recibes un SMS urgente con un enlace. ¿Qué haces?', o: ['Hago clic enseguida', 'Lo pregunto a alguien', 'Reviso el dominio y llamo al número oficial'], tip: 'Ante un enlace urgente, escribe la web oficial tú mismo y no hagas clic.' },
        { q: '¿Usas verificación en dos pasos?', o: ['No', 'En algunas cuentas', 'Sí, en las importantes'], tip: 'Activa la verificación en dos pasos en correo, banca y redes.' },
        { q: '¿Sabes que las fotos pueden guardar tu ubicación?', o: ['No lo sabía', 'Lo sé, pero no lo reviso', 'Quito los metadatos antes de compartir'], tip: 'Elimina los metadatos EXIF de las fotos antes de publicarlas.' },
        { q: '¿Dónde guardas PINs y claves?', o: ['En notas sin cifrar o en papel visible', 'En el móvil con bloqueo', 'En un gestor o en texto cifrado'], tip: 'Guarda PINs y claves en una caja fuerte cifrada, no en notas sin proteger.' },
        { q: '¿Qué haces en una red Wi-Fi pública?', o: ['Entro a la banca sin pensarlo', 'Uso datos móviles a veces', 'Uso VPN o evito la banca'], tip: 'En Wi-Fi público, evita la banca o usa una VPN.' },
        { q: '¿Revisas los permisos de tus apps?', o: ['Nunca', 'A veces', 'Sí, periódicamente'], tip: 'Revisa los permisos de cámara, ubicación y micrófono cada cierto tiempo.' }
      ]
    },

    ur: {
      appName: 'Escudo Privado',
      appSub: 'مقامی طور پر 100% محفوظ ٹول کٹ',
      privacyTitle: 'آپ کے آلے پر مکمل رازداری',
      privacyText: 'کوئی فائل اور کوئی لنک آپ کے فون سے باہر نہیں جاتا۔ سب کچھ آپ کے براؤزر میں ہوتا ہے۔ ہم کچھ اپلوڈ، محفوظ یا ٹریک نہیں کرتے۔',
      langLabel: 'زبان',
      themeToggle: 'روشن/تاریک موڈ تبدیل کریں',
      footer: 'کوئی سرور نہیں · کوئی ٹریکر نہیں · کوئی اکاؤنٹ نہیں',
      updateText: 'نئی نسخہ دستیاب ہے۔',
      updateBtn: 'اپ ڈیٹ کریں',
      pickGallery: 'گیلری سے منتخب کریں',
      pickCamera: 'کیمرہ استعمال کریں',
      pickPhoto: 'تصویر منتخب کریں',
      download: 'ڈاؤن لوڈ کریں',
      errorImage: 'یہ تصویر پڑھی نہیں جا سکی۔ کوئی اور تصویر آزمائیں۔',
      downloadError: 'فائل تیار نہیں ہو سکی۔',
      share: 'شیئر کریں',
      copy: 'کاپی کریں',
      copied: 'کاپی ہو گیا!',

      tabDni: 'شناختی کارڈ',
      tabLink: 'لنکس',
      tabMeta: 'میٹاڈیٹا',
      tabStash: 'راز',
      tabCrack: 'پاس ورڈ',
      tabRedact: 'دھندلا کریں',
      tabScore: 'میرا اسکور',

      dniTitle: 'اپنے دستاویز کی حفاظت کریں',
      dniHelp: 'شناختی کارڈ یا پاسپورٹ کی تصویر منتخب کریں۔ شیئر کرنے سے پہلے اس پر دھوکہ دہی سے بچاؤ کا واٹر مارک اور رہنمائی کا ٹیگ لگ جائے گا۔',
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
      metaNote: 'تصویر دوبارہ کینوس پر بنائی جاتی ہے، اس لیے مقام (GPS)، وقت اور کیمرے کی معلومات حذف ہو جاتی ہیں۔',
      canaryLabel: 'ٹریکنگ ٹیگ (وصول کنندہ یا مقصد)',
      canaryPlaceholder: 'مثلاً: بینک، کرایہ کا فلیٹ',
      canaryHelp: 'ایک منفرد کوڈ، وصول کنندہ اور تاریخ شامل کی جاتی ہے۔ دستاویز لیک ہو تو معلوم ہو جائے گا کہ کہاں سے آئی۔',
      canaryId: 'ID',
      chipBank: 'بینک',
      chipRent: 'کرایہ',
      chipJob: 'ملازمت',
      chipProcedure: 'کارروائی',

      linkTitle: 'مشکوک پیغام یا لنک کی جانچ کریں',
      linkHelp: 'SMS یا WhatsApp پر ملا ہوا پورا پیغام یا لنک یہاں چسپاں کریں۔ جانچ آپ کے آلے پر ہی ہوتی ہے۔',
      linkLabel: 'پیغام یا لنک',
      linkPlaceholder: 'یہاں پیغام یا لنک چسپاں کریں...',
      paste: 'چسپاں کریں',
      analyze: 'جانچیں',
      clear: 'صاف کریں',
      pasteUnsupported: 'آپ کا براؤزر کلپ بورڈ پڑھنے کی اجازت نہیں دیتا۔ متن دستی طور پر چسپاں کریں۔',
      pasteEmpty: 'کلپ بورڈ خالی ہے۔',
      pasteDone: 'متن چسپاں ہوا اور جانچ لیا گیا۔',
      noUrl: 'جانچنے کے لیے کچھ نہیں: کوئی پیغام یا لنک چسپاں کریں۔',
      sampleLabel: 'مثال آزمائیں:',
      sampleBank: 'بینک',
      sampleDelivery: 'پارسل',
      sampleIp: 'انعام',
      sampleSafe: 'بل',
      sampleBankText: 'BBVA: آپ کا اکاؤنٹ آج بلاک ہو جائے گا۔ فوری طور پر تصدیق کریں: http://bbva-seguridad.xyz/login',
      sampleDeliveryText: 'Correos: آپ کا پارسل روکا گیا ہے۔ اسے چھڑانے کے لیے 1.99 یورو ادا کریں: https://correos-envio.top/pago',
      sampleIpText: 'مبارک ہو! آپ نے مفت انعام جیتا ہے۔ ابھی حاصل کریں: http://185.23.11.9/gana',
      sampleSafeText: 'Iberdrola: آپ کا بجلی کا بل دستیاب ہے: https://www.iberdrola.es/facturas',
      riskTitle: 'خطرے کی سطح',
      riskLow: 'کم خطرہ',
      riskMedium: 'درمیانہ خطرہ',
      riskHigh: 'زیادہ خطرہ',
      noFlags: 'خطرے کی کوئی واضح علامت نہیں ملی۔ پھر بھی ذاتی معلومات ڈالنے سے پہلے تصدیق کریں۔',
      flagsTitle: 'ملی ہوئی علامات',
      highlightTitle: 'تجزیہ کردہ متن',
      highlightLegend: 'لنک · دباؤ ڈالنے والے الفاظ',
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
      flagKeywords: 'لنک میں دباؤ ڈالنے والے الفاظ ہیں: {words}۔',
      flagTrigger: 'عام فراڈ والا جملہ ({cat}): «{word}»۔',
      trigUrgency: 'جلدی',
      trigThreat: 'دھمکی',
      trigMoney: 'رقم',
      trigData: 'حساس معلومات',
      cardBtn: 'انتباہی کارڈ بنائیں',
      cardTitle: 'فراڈ کی انتباہ',
      cardRiskLabel: 'خطرے کی سطح',
      cardReasons: 'وجوہات',
      cardNoReasons: 'کوئی واضح علامت نہیں، پھر بھی تصدیق کریں۔',
      cardFooter: 'Escudo Privado کے ذریعے آلے پر جانچا گیا',
      counterDisclosure: 'گمنام استعمال کے اعداد و شمار بھیجے جاتے ہیں (صرف ٹول کا نام اور زبان)۔ آپ کی تصاویر، متن اور پاس ورڈز کبھی نہیں بھیجے جاتے۔',
      cardTitleLow: 'حفاظتی جانچ',
      useLast: 'پچھلی تصویر استعمال کریں',
      clearAll: 'سب کچھ صاف کریں',
      clearAllConfirm: 'اس صفحے کی تصاویر، متن اور پاس ورڈز ہٹا دیے جائیں گے۔ جاری رکھیں؟',
      clearedMsg: 'اس صفحے کی میموری سے سب کچھ صاف ہو گیا۔',
      verifyTitle: 'خود جانچیں',
      verifyStep1: 'اپنے براؤزر کے ڈویلپر ٹولز کھولیں اور «Network» (نیٹ ورک) ٹیب پر جائیں۔',
      verifyStep2: 'ٹولز استعمال کریں: تصویر اپلوڈ کریں، پیغام جانچیں، متن خفیہ کریں۔',
      verifyStep3: 'کوئی نئی درخواست نظر نہیں آنی چاہیے۔ صرف اسی صفحے کی فائلیں دکھائی دیں گی اور پہلی بار Google Fonts کی فونٹ فائل۔',
      howDni: 'یہ کیا کرتا ہے: تصویر پر نشان اور ٹریکنگ ٹیگ لگاتا ہے۔ یہ کیا نہیں کرتا: کاپی نہیں روکتا، اور نشان کاٹا جا سکتا ہے۔',
      howLink: 'یہ کیا کرتا ہے: متن اور لنک میں فراڈ کی عام علامات تلاش کرتا ہے۔ یہ کیا نہیں کرتا: لنک نہیں کھولتا، اور «کم خطرہ» کا مطلب یہ نہیں کہ لنک محفوظ ہے۔',
      howMeta: 'یہ JPEG تصویر کا EXIF ڈیٹا پڑھتا ہے اور اس کے بغیر نقل بناتا ہے۔ نقل دوبارہ بنائی جاتی ہے، اس لیے سائز بدل سکتا ہے۔',
      howStash: 'یہ آپ کے پاس فریز سے AES-GCM کے ساتھ خفیہ کرتا ہے۔ پاس فریز بھول جائیں تو متن کوئی بھی بحال نہیں کر سکتا، ہم بھی نہیں۔',
      howCrack: 'یہ آپ کے آلے پر اندازہ لگاتا ہے۔ یہ پاس ورڈ کہیں آزماتا نہیں اور نہ ہی اسے محفوظ کرتا ہے۔',
      howRedact: 'یہ آپ کی نشان زد کردہ جگہوں کو پکسلیٹ یا ڈھانپتا ہے۔ یہ حساس معلومات خود نہیں ڈھونڈتا؛ کیا چھپانا ہے یہ آپ طے کرتے ہیں۔',
      howScore: 'یہ آپ کی عادات کے بارے میں 8 سوالات سے آپ کا اسکور بناتا ہے۔ یہ آپ کے آلات یا اکاؤنٹس کا جائزہ نہیں لیتا۔',
      cardCopy: 'متن کاپی کریں',
      copyError: 'کاپی نہیں ہو سکا۔ دستی طور پر منتخب کریں۔',

      metaTitle: 'آپ کی تصویر کیا ظاہر کرتی ہے',
      metaHelp: 'JPEG تصویر کا پوشیدہ (EXIF) ڈیٹا بغیر اپلوڈ کیے پڑھیں، اور شیئر کرنے سے پہلے اسے حذف کریں۔',
      metaNoExif: 'اس تصویر میں EXIF ڈیٹا نہیں ہے۔',
      metaNotJpeg: 'یہ فائل JPEG نہیں ہے، اس لیے اس میں معیاری EXIF نہیں ہوتا۔',
      metaReadError: 'میٹاڈیٹا پڑھا نہیں جا سکا۔',
      metaMake: 'ساز',
      metaModel: 'ماڈل',
      metaDate: 'تصویر کھینچنے کی تاریخ',
      metaGps: 'GPS مقام',
      metaNoGps: 'GPS مقام موجود نہیں۔ ✔',
      metaMap: 'نقشے پر دیکھیں',
      metaWarnGps: 'یہ تصویر بتاتی ہے کہ آپ کہاں تھے۔ شیئر کرنے سے پہلے اسے حذف کریں۔',
      metaStrip: 'میٹاڈیٹا حذف کریں اور نقل بنائیں',
      metaSizeBefore: 'پہلے',
      metaSizeAfter: 'بعد میں',
      metaStripDownload: 'صاف نقل ڈاؤن لوڈ کریں',

      stashTitle: 'ٹیکسٹ کی محفوظ تجوری',
      stashHelp: 'ایک نوٹ (PIN، وائی فائی کی) اپنے پاس فریز سے خفیہ کریں۔ AES-GCM اور PBKDF2 استعمال ہوتے ہیں۔ پاس فریز کے بغیر اسے پڑھا نہیں جا سکتا۔',
      modeEncrypt: 'خفیہ کریں',
      modeDecrypt: 'کھولیں',
      formatText: 'متن',
      formatEmoji: 'ایموجی 😀',
      passLabel: 'پاس فریز',
      passPlaceholder: 'کم از کم 6 حروف',
      inputLabelEnc: 'خفیہ کرنے والا متن',
      inputLabelDec: 'خفیہ متن یا ایموجی',
      inputPlaceholderEnc: 'مثلاً: کارڈ PIN 4821',
      inputPlaceholderDec: 'خفیہ متن یہاں چسپاں کریں',
      outputLabel: 'نتیجہ',
      runEnc: 'خفیہ کریں',
      runDec: 'کھولیں',
      stashNeedPass: 'پاس فریز کم از کم 6 حروف کا ہونا چاہیے۔',
      stashNoInput: 'پہلے متن لکھیں۔',
      stashDecryptFail: 'کھولا نہیں جا سکا: پاس فریز غلط ہے یا متن خراب ہے۔',
      stashBadEmoji: 'یہ ایموجی متن درست نہیں۔',

      crackTitle: 'پاس ورڈ کی مضبوطی کا میٹر',
      crackWarn: 'اپنا اصلی پاس ورڈ نہ لکھیں۔ نمونے آزمائیں یا نیا بنائیں۔ کچھ محفوظ یا ارسال نہیں ہوتا۔',
      crackLabel: 'آزمائشی پاس ورڈ',
      crackPlaceholder: 'مثلاً: Tr3s-Gatos!',
      crackGen: 'مضبوط پاس ورڈ بنائیں',
      crackClear: 'صاف کریں',
      crackTimeLabel: 'اندازاً کریک ہونے کا وقت',
      crackEntropyLabel: 'ممکنہ امتزاج',
      crackRateNote: 'فرض کیا گیا: ایک سیکنڈ میں 100 ارب کوششیں (GPU)۔ اعداد اندازاً ہیں۔',
      crackInstant: 'فوری',
      crackCommon: 'یہ سب سے عام پاس ورڈز میں شامل ہے: فوراً کریک ہو جائے گا۔',
      unitSec: 'سیکنڈ',
      unitMin: 'منٹ',
      unitHour: 'گھنٹے',
      unitDay: 'دن',
      unitYear: 'سال',
      unitCentury: 'صدیاں',
      crackTipsTitle: 'مشورے',
      tipLength: 'کم از کم 14 حروف رکھیں؛ لمبائی علامات سے زیادہ اہم ہے۔',
      tipMix: 'بڑے، چھوٹے حروف، اعداد اور علامات ملائیں۔',
      tipCommon: 'مشہور الفاظ اور نمونوں سے بچیں (123456، password، نام)۔',
      tipPhrase: 'چار پانچ بے ترتیب الفاظ کا جملہ یاد رکھنا آسان اور بہت مضبوط ہوتا ہے۔',
      tipManager: 'پاس ورڈ مینیجر استعمال کریں اور ہر اکاؤنٹ کا الگ پاس ورڈ رکھیں۔',
      tipTwoFactor: 'اہم اکاؤنٹس پر دو مرحلہ تصدیق فعال کریں۔',

      redactTitle: 'حساس معلومات چھپائیں',
      redactHelp: 'چہرہ، فون نمبر، IBAN یا شناختی نمبر پر گھسیٹیں تاکہ وہ دھندلا یا ڈھک جائے۔ سب کچھ آپ کے آلے پر ہوتا ہے۔',
      redactNeedImage: 'پہلے تصویر منتخب کریں۔',
      redactModePixel: 'پکسلیٹ',
      redactModeBar: 'سیاہ پٹی',
      redactCompare: 'اصل دیکھیں',
      redactCompareBack: 'حذف شدہ دیکھیں',
      redactUndo: 'واپس',
      redactClear: 'سب ہٹائیں',
      redactHint: 'مشورہ: کافی بڑا حصہ ڈھانپیں؛ چھوٹا پکسلیٹ کیا ہوا حصہ کبھی پڑھا جا سکتا ہے۔',
      redactDownload: 'حذف شدہ تصویر ڈاؤن لوڈ کریں',

      scoreTitle: 'آپ کا پرائیویسی اسکور',
      scoreHelp: '8 سوالات آپ کی عادات کے بارے میں۔ نتیجہ صرف آپ دیکھتے ہیں۔',
      scoreQuestion: 'سوال {n} از {total}',
      scoreOf: '100 میں سے',
      scoreRestart: 'دوبارہ کریں',
      scoreTipsTitle: 'آپ کے لیے بہتری',
      scoreTipsNone: 'شاباش! یہ عادات جاری رکھیں۔',
      rankNovice: 'نوآموز',
      rankApprentice: 'زیرِ تربیت',
      rankGuardian: 'محافظ',
      rankMaster: 'ماسٹر ڈھال',
      scoreCardCaption: 'میرا پرائیویسی اسکور',
      quiz: [
        { q: 'اپنے شناختی کارڈ کی تصویر آپ کیسے شیئر کرتے ہیں؟', o: ['واٹس ایپ پر، بغیر کسی نشان کے', 'صرف کسی مخصوص کارروائی کے لیے، بغیر نشان کے', 'واٹر مارک اور ٹریکنگ ٹیگ کے ساتھ'], tip: 'شناختی کارڈ بھیجنے سے پہلے واٹر مارک اور وصول کنندہ کا ٹیگ لگائیں۔' },
        { q: 'کیا آپ مختلف اکاؤنٹس پر ایک ہی پاس ورڈ استعمال کرتے ہیں؟', o: ['ہاں، تقریباً ہمیشہ', 'کبھی کبھی', 'نہیں، ہر اکاؤنٹ کا اپنا پاس ورڈ ہے'], tip: 'پاس ورڈ مینیجر سے ہر اکاؤنٹ کا الگ پاس ورڈ رکھا جا سکتا ہے۔' },
        { q: 'آپ کو فوری لنک والا SMS ملتا ہے۔ آپ کیا کرتے ہیں؟', o: ['فوراً کلک کرتا ہوں', 'کسی سے پوچھتا ہوں', 'ڈومین چیک کرتا ہوں اور سرکاری نمبر پر کال کرتا ہوں'], tip: 'فوری لنک پر کلک نہ کریں؛ سرکاری ویب سائٹ خود لکھ کر کھولیں۔' },
        { q: 'کیا آپ دو مرحلہ تصدیق استعمال کرتے ہیں؟', o: ['نہیں', 'کچھ اکاؤنٹس پر', 'ہاں، اہم اکاؤنٹس پر'], tip: 'ای میل، بینک اور سوشل اکاؤنٹس پر دو مرحلہ تصدیق فعال کریں۔' },
        { q: 'کیا آپ جانتے ہیں کہ تصاویر میں آپ کا مقام محفوظ ہو سکتا ہے؟', o: ['مجھے معلوم نہیں تھا', 'معلوم ہے، مگر چیک نہیں کرتا', 'شیئر کرنے سے پہلے میٹاڈیٹا ہٹا دیتا ہوں'], tip: 'تصاویر شائع کرنے سے پہلے EXIF میٹاڈیٹا حذف کریں۔' },
        { q: 'PIN اور کلیدیں آپ کہاں محفوظ کرتے ہیں؟', o: ['غیر خفیہ نوٹس یا نظر آنے والے کاغذ پر', 'لاک والے فون میں', 'پاس ورڈ مینیجر یا خفیہ متن میں'], tip: 'PIN اور کلیدیں خفیہ تجوری میں رکھیں، غیر محفوظ نوٹس میں نہیں۔' },
        { q: 'عوامی وائی فائی پر آپ کیا کرتے ہیں؟', o: ['بغیر سوچے بینکنگ کھولتا ہوں', 'کبھی کبھی موبائل ڈیٹا استعمال کرتا ہوں', 'VPN استعمال کرتا ہوں یا بینکنگ سے گریز کرتا ہوں'], tip: 'عوامی وائی فائی پر بینکنگ سے گریز کریں یا VPN استعمال کریں۔' },
        { q: 'کیا آپ ایپس کی اجازتیں (permissions) چیک کرتے ہیں؟', o: ['کبھی نہیں', 'کبھی کبھی', 'ہاں، باقاعدگی سے'], tip: 'کیمرہ، مقام اور مائیک کی اجازتیں وقتاً فوقتاً چیک کریں۔' }
      ]
    },

    en: {
      appName: 'Escudo Privado',
      appSub: 'Privacy toolkit · 100% local',
      privacyTitle: 'Total privacy on your device',
      privacyText: 'Zero files and zero links ever leave your phone. Everything runs in your browser. We do not upload, store or track anything.',
      langLabel: 'Language',
      themeToggle: 'Toggle light/dark theme',
      footer: 'No servers · No trackers · No accounts',
      updateText: 'A new version is available.',
      updateBtn: 'Update',
      pickGallery: 'Choose from gallery',
      pickCamera: 'Use camera',
      pickPhoto: 'Choose photo',
      download: 'Download',
      errorImage: 'That image could not be read. Try another one.',
      downloadError: 'The file could not be generated.',
      share: 'Share',
      copy: 'Copy',
      copied: 'Copied!',

      tabDni: 'ID Mark',
      tabLink: 'Links',
      tabMeta: 'Metadata',
      tabStash: 'Secrets',
      tabCrack: 'Password',
      tabRedact: 'Redact',
      tabScore: 'My score',

      dniTitle: 'Protect your document',
      dniHelp: 'Upload a photo of your ID card or passport. An anti-fraud watermark and a tracking tag are stamped on it before you share.',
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
      metaNote: 'The image is redrawn on a canvas, which removes metadata (GPS, date, camera model).',
      canaryLabel: 'Tracking tag (recipient or purpose)',
      canaryPlaceholder: 'e.g. Bank, apartment rental',
      canaryHelp: 'A unique code, the recipient and the date are stamped on the image. If the document leaks, you can trace where it came from.',
      canaryId: 'ID',
      chipBank: 'Bank',
      chipRent: 'Rental',
      chipJob: 'Job',
      chipProcedure: 'Procedure',

      linkTitle: 'Check a suspicious message or link',
      linkHelp: 'Paste the full message or the link you received by SMS or WhatsApp. The analysis happens right here.',
      linkLabel: 'Message or link',
      linkPlaceholder: 'Paste the message or link here...',
      paste: 'Paste',
      analyze: 'Analyze',
      clear: 'Clear',
      pasteUnsupported: 'Your browser does not allow reading the clipboard. Paste the text manually.',
      pasteEmpty: 'The clipboard is empty.',
      pasteDone: 'Text pasted and analyzed.',
      noUrl: 'Nothing to analyze: paste a message or a link.',
      sampleLabel: 'Try an example:',
      sampleBank: 'Bank',
      sampleDelivery: 'Parcel',
      sampleIp: 'Prize',
      sampleSafe: 'Bill',
      sampleBankText: 'BBVA: your account will be blocked today. Verify your details urgently: http://bbva-seguridad.xyz/login',
      sampleDeliveryText: 'Correos: your parcel is held. Pay 1.99 € to release it: https://correos-envio.top/pago',
      sampleIpText: 'Congratulations, you won a free prize. Claim it now: http://185.23.11.9/gana',
      sampleSafeText: 'Iberdrola: your electricity bill is ready: https://www.iberdrola.es/facturas',
      riskTitle: 'Risk level',
      riskLow: 'Low risk',
      riskMedium: 'Medium risk',
      riskHigh: 'High risk',
      noFlags: 'No warning signs detected. Still, do not enter personal data without verifying.',
      flagsTitle: 'Red flags found',
      highlightTitle: 'Analyzed text',
      highlightLegend: 'Link · Pressure words',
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
      flagKeywords: 'Urgency or verification wording in the address: {words}.',
      flagTrigger: 'Typical scam wording ({cat}): "{word}".',
      trigUrgency: 'urgency',
      trigThreat: 'threat',
      trigMoney: 'money',
      trigData: 'sensitive data',
      cardBtn: 'Create warning card',
      cardTitle: 'Scam alert',
      cardRiskLabel: 'Risk level',
      cardReasons: 'Reasons',
      cardNoReasons: 'No clear signs, but always verify.',
      cardFooter: 'Checked on-device with Escudo Privado',
      counterDisclosure: 'Anonymous usage counts are sent (only the tool name and language). Your photos, text and passwords are never sent.',
      cardTitleLow: 'Safety check',
      useLast: 'Use last photo',
      clearAll: 'Clear everything',
      clearAllConfirm: 'This removes the photos, text and passwords from this page. Continue?',
      clearedMsg: 'Everything cleared from this page\'s memory.',
      verifyTitle: 'Check it yourself',
      verifyStep1: 'Open your browser\'s developer tools and go to the Network tab.',
      verifyStep2: 'Use the tools: upload a photo, analyze a message, encrypt some text.',
      verifyStep3: 'No new requests should appear. You will only see this page\'s own files and, the first time, the Google Fonts font file.',
      howDni: 'What it does: stamps a mark and a tracking tag on your photo. What it does not do: it does not stop copying, and the mark can be cropped out.',
      howLink: 'What it does: looks for common scam signs in the text and link. What it does not do: it never opens the link, and a Low result does not prove it is safe.',
      howMeta: 'What it does: reads the EXIF data of a JPEG photo and makes a copy without it. The copy is redrawn, so its file size can change.',
      howStash: 'What it does: encrypts with your passphrase (AES-GCM). What it does not do: if you forget the passphrase, nobody can recover the text, including us.',
      howCrack: 'What it does: calculates a local estimate. What it does not do: it never tests the password anywhere and never stores it.',
      howRedact: 'What it does: pixelates or covers the areas you mark. What it does not do: it does not detect sensitive data by itself; you choose what to cover.',
      howScore: 'What it does: calculates your score from 8 questions about your habits. What it does not do: it does not check your devices or accounts.',
      cardCopy: 'Copy text',
      copyError: 'Could not copy. Select it manually.',

      metaTitle: 'What your photo reveals',
      metaHelp: 'Read the hidden data (EXIF) in a JPEG photo without uploading it, and remove it before sharing.',
      metaNoExif: 'This photo has no EXIF data.',
      metaNotJpeg: 'This file is not a JPEG, so it has no standard EXIF.',
      metaReadError: 'The metadata could not be read.',
      metaMake: 'Maker',
      metaModel: 'Model',
      metaDate: 'Capture date',
      metaGps: 'GPS location',
      metaNoGps: 'No GPS location. ✔',
      metaMap: 'View on map',
      metaWarnGps: 'This photo reveals where you were. Remove it before sharing.',
      metaStrip: 'Remove metadata and create copy',
      metaSizeBefore: 'Before',
      metaSizeAfter: 'After',
      metaStripDownload: 'Download clean copy',

      stashTitle: 'Text vault',
      stashHelp: 'Encrypt a note (PIN, Wi-Fi key) with your own passphrase, using AES-GCM with PBKDF2. Without the passphrase it cannot be read.',
      modeEncrypt: 'Encrypt',
      modeDecrypt: 'Decrypt',
      formatText: 'Text',
      formatEmoji: 'Emoji 😀',
      passLabel: 'Passphrase',
      passPlaceholder: 'At least 6 characters',
      inputLabelEnc: 'Text to encrypt',
      inputLabelDec: 'Encrypted text or emojis',
      inputPlaceholderEnc: 'e.g. Card PIN 4821',
      inputPlaceholderDec: 'Paste the encrypted text here',
      outputLabel: 'Result',
      runEnc: 'Encrypt',
      runDec: 'Decrypt',
      stashNeedPass: 'The passphrase must be at least 6 characters.',
      stashNoInput: 'Type some text first.',
      stashDecryptFail: 'Could not decrypt: wrong passphrase or damaged text.',
      stashBadEmoji: 'This emoji text is not valid.',

      crackTitle: 'Password strength meter',
      crackWarn: 'Do not type real passwords you use. Try samples or generate a new one. Nothing is stored or sent.',
      crackLabel: 'Test password',
      crackPlaceholder: 'e.g. Tr3s-Gatos!',
      crackGen: 'Generate strong',
      crackClear: 'Clear',
      crackTimeLabel: 'Estimated time to crack',
      crackEntropyLabel: 'Possible combinations',
      crackRateNote: 'Assumes 100 billion guesses per second (GPU with a fast hash). Figures are approximate.',
      crackInstant: 'Instant',
      crackCommon: 'It is on the list of most common passwords: it would be cracked instantly.',
      unitSec: 'seconds',
      unitMin: 'minutes',
      unitHour: 'hours',
      unitDay: 'days',
      unitYear: 'years',
      unitCentury: 'centuries',
      crackTipsTitle: 'Tips',
      tipLength: 'Use at least 14 characters; length matters more than symbols.',
      tipMix: 'Mix upper and lower case, numbers and symbols.',
      tipCommon: 'Avoid famous words and patterns (123456, password, names).',
      tipPhrase: 'A phrase of 4-5 random words is easy to remember and very strong.',
      tipManager: 'Use a password manager and a different password for each account.',
      tipTwoFactor: 'Turn on two-step verification for important accounts.',

      redactTitle: 'Cover sensitive data',
      redactHelp: 'Drag over a face, phone number, IBAN or ID number to pixelate or cover it. Everything happens on your device.',
      redactNeedImage: 'Load a photo first.',
      redactModePixel: 'Pixelate',
      redactModeBar: 'Black bar',
      redactCompare: 'View original',
      redactCompareBack: 'View redacted',
      redactUndo: 'Undo',
      redactClear: 'Remove all',
      redactHint: 'Tip: cover generously; a small pixelated area can sometimes be read.',
      redactDownload: 'Download redacted image',

      scoreTitle: 'Your privacy score',
      scoreHelp: '8 questions about your habits. Only you see the result.',
      scoreQuestion: 'Question {n} of {total}',
      scoreOf: 'out of 100',
      scoreRestart: 'Retake the quiz',
      scoreTipsTitle: 'Ways to improve',
      scoreTipsNone: 'Excellent! Keep these habits.',
      rankNovice: 'Novice',
      rankApprentice: 'Apprentice',
      rankGuardian: 'Guardian',
      rankMaster: 'Master Shield',
      scoreCardCaption: 'My privacy score',
      quiz: [
        { q: 'How do you share a photo of your ID card?', o: ['Over WhatsApp, with no mark or tag', 'Only for one specific procedure, no mark', 'With a watermark and a tracking tag'], tip: 'Add a watermark and a recipient tag before sending your ID.' },
        { q: 'Do you reuse passwords across accounts?', o: ['Yes, almost always', 'Sometimes', 'No, every account has its own'], tip: 'A password manager lets you use a different password for every account.' },
        { q: 'You get an urgent SMS with a link. What do you do?', o: ['I click straight away', 'I ask someone', 'I check the domain and call the official number'], tip: 'For urgent links, type the official website yourself and do not click.' },
        { q: 'Do you use two-step verification?', o: ['No', 'On some accounts', 'Yes, on the important ones'], tip: 'Turn on two-step verification for email, banking and social media.' },
        { q: 'Did you know photos can store your location?', o: ['I did not know', 'I know, but I do not check', 'I remove metadata before sharing'], tip: 'Strip EXIF metadata from photos before posting them.' },
        { q: 'Where do you keep PINs and keys?', o: ['In plain notes or on visible paper', 'On a locked phone', 'In a password manager or encrypted text'], tip: 'Keep PINs and keys in an encrypted vault, not in unprotected notes.' },
        { q: 'What do you do on public Wi-Fi?', o: ['I open banking without thinking', 'I use mobile data sometimes', 'I use a VPN or avoid banking'], tip: 'On public Wi-Fi, avoid banking or use a VPN.' },
        { q: 'Do you review your apps\' permissions?', o: ['Never', 'Sometimes', 'Yes, regularly'], tip: 'Review camera, location and microphone permissions from time to time.' }
      ]
    }
  };

  const LANGS = ['es', 'ur', 'en'];
  const DEFAULT_LANG = 'es';
  const LOCALE = { es: 'es-ES', ur: 'ur-PK', en: 'en-US' };
  const MAX_SIDE = 4096; // longest working side in px: keeps mobile memory safe
  const FONT_STACK = "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, Tahoma, sans-serif";
  const URDU_FONT = "'Noto Nastaliq Urdu', 'Segoe UI', Tahoma, sans-serif";

  /* =======================================================================
   * 2. DATA: LINK RULES, SCAM TRIGGERS, EMOJI TABLE, COMMON PASSWORDS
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

  // Scam-message phrases, grouped by category. Matched in the whole pasted text.
  const TRIGGERS = {
    trigUrgency: { level: 'low', words: ['urgente', 'hoy', 'inmediat', 'caduca', 'últimas horas', 'bloquead', 'suspendid', 'urgent', 'immediately', 'expires', 'today', 'blocked', 'suspended', 'فوری', 'آج', 'ابھی', 'معطل', 'بلاک'] },
    trigThreat: { level: 'medium', words: ['multa', 'arresto', 'denuncia', 'demanda', 'policía', 'fine', 'arrest', 'legal action', 'police', 'جرمانہ', 'گرفتار', 'قانونی'] },
    trigMoney: { level: 'low', words: ['premio', 'gratis', 'ganado', 'reembolso', 'cashback', 'prize', 'free', 'refund', 'انعام', 'مفت', 'واپسی'] },
    trigData: { level: 'medium', words: ['contraseña', 'clave', 'otp', 'tarjeta', 'iban', 'password', 'card number', 'verify your', 'پاس ورڈ', 'کارڈ', 'کوڈ'] }
  };

  const EMOJI = ['😀', '😎', '🔥', '🌵', '🍕', '🚀', '🐱', '🌙', '⭐', '🎈', '🍀', '🐢', '🧊', '🎧', '🔑', '🍉'];

  const COMMON_PASSWORDS = [
    '123456', 'password', '123456789', 'qwerty', '111111', '12345678', 'abc123',
    'iloveyou', 'admin', 'letmein', 'contraseña', '1234', '12345', 'dragon', 'welcome',
    'monkey', 'sunshine', 'password1', 'qwerty123', 'princesa'
  ];

  const RISK_KEY = { low: 'riskLow', medium: 'riskMedium', high: 'riskHigh' };
  const GEN_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*-_+=?';
  const RATE = 1e11; // guesses per second assumed for an offline GPU attack
  const YEAR = 31557600;

  /* =======================================================================
   * 3. STATE & SMALL HELPERS
   * ======================================================================= */
  const state = {
    lastPhoto: null, // session-only memory of the last photo; never stored
    lang: DEFAULT_LANG,
    theme: 'light',
    tab: 'dni',
    dni: { original: null, base: null, w: 0, h: 0, grayscale: false, color: '#e11d48', canaryId: '' },
    link: { raw: '', res: null },
    card: null,
    meta: { file: null, exif: null, clean: null },
    stash: { mode: 'encrypt', format: 'text' },
    redact: { original: null, w: 0, h: 0, rects: [], showOriginal: false, mode: 'pixel' },
    score: { index: 0, answers: [], done: false },
    scoreCard: null
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function t(key, vars = {}) {
    const dict = DICT[state.lang] || DICT[DEFAULT_LANG];
    const str = dict[key] ?? DICT[DEFAULT_LANG][key] ?? key;
    return String(str).replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
  }

  function fontFor(weight, size) {
    return `${weight} ${size}px ${state.lang === 'ur' ? URDU_FONT : FONT_STACK}`;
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

  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function fail(key) {
    const err = new Error(key);
    err.key = key;
    throw err;
  }

  function fmtKB(bytes) {
    return bytes >= 1048576 ? `${(bytes / 1048576).toFixed(2)} MB` : `${(bytes / 1024).toFixed(1)} KB`;
  }

  function readBytes(file) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(fr.result);
      fr.onerror = () => reject(fr.error);
      fr.readAsArrayBuffer(file);
    });
  }

  function readFileAsImage(file) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type || !file.type.startsWith('image/')) {
        reject(new Error('type'));
        return;
      }
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('decode')); };
      img.src = url;
    });
  }

  function makeWorkingCanvas(img) {
    const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    c.getContext('2d').drawImage(img, 0, 0, w, h);
    return c;
  }

  function canvasToBlob(canvas, type, quality) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('blob'))), type, quality);
    });
  }

  function downloadBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  // Native share sheet when files can be shared; otherwise a download.
  async function shareOrDownload(blob, name, title) {
    const file = new File([blob], name, { type: blob.type });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title });
        return;
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return; // user closed the share sheet
    }
    downloadBlob(blob, name);
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, maxWidth) {
    const words = String(text).split(/\s+/);
    const lines = [];
    let line = '';
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function contrastStroke(hex) {
    const n = parseInt(hex.slice(1), 16);
    const luma = 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
    return luma > 140 ? '#000000' : '#ffffff';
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

    // Re-render everything that holds translated output.
    if (state.dni.base) scheduleDniRedraw();
    updateOutputs();
    renderLink();
    renderMeta();
    renderCrack();
    updateStashLabels();
    updateRedactLabels();
    if (state.redact.original) drawRedact();
    renderQuiz();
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
    $$('.panel').forEach((p) => { p.hidden = p.id !== `panel-${name}`; });
  }

  /* =======================================================================
   * 5. TOOL 1 — DNI WATERMARK + CANARY TRAP TAG (Canvas API)
   * ======================================================================= */
  let dniRaf = 0;

  function scheduleDniRedraw() {
    if (dniRaf) return;
    dniRaf = requestAnimationFrame(() => {
      dniRaf = 0;
      drawDni();
    });
  }

  function randomCode(len) {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const bytes = crypto.getRandomValues(new Uint8Array(len));
    let out = '';
    for (const b of bytes) out += alphabet[b % alphabet.length];
    return out;
  }

  /* Remembers the last photo in memory so it can move between tools. */
  function setLastPhoto(file) {
    state.lastPhoto = file;
    refreshUseLast();
  }

  /* Shows a "use last photo" button only in tools that have no image yet. */
  function refreshUseLast() {
    const has = !!state.lastPhoto;
    $('#dniUseLast').hidden = !(has && !state.dni.original);
    $('#metaUseLast').hidden = !(has && !state.meta.file);
    $('#redactUseLast').hidden = !(has && !state.redact.original);
  }

  async function loadDniFile(file) {
    try {
      const img = await readFileAsImage(file);
      const original = makeWorkingCanvas(img);
      Object.assign(state.dni, { original, w: original.width, h: original.height, canaryId: randomCode(6) });
      setLastPhoto(file);
      setMsg('#dniMsg', '');
      $('#dniEmpty').hidden = true;
      $('#previewCanvas').hidden = false;
      $('#controls').hidden = false;
      $('#downloadBtn').disabled = false;
      buildDniBase();
      drawDni();
    } catch (_) {
      setMsg('#dniMsg', t('errorImage'));
    }
  }

  /* Grayscale per pixel (BT.601 luminance) so it works in every browser. */
  function buildDniBase() {
    const s = state.dni;
    if (!s.original) return;
    if (!s.grayscale) {
      s.base = s.original;
      return;
    }
    const c = document.createElement('canvas');
    c.width = s.w;
    c.height = s.h;
    const cx = c.getContext('2d');
    cx.drawImage(s.original, 0, 0);
    const data = cx.getImageData(0, 0, s.w, s.h);
    const d = data.data;
    for (let i = 0; i < d.length; i += 4) {
      const y = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      d[i] = d[i + 1] = d[i + 2] = y;
    }
    cx.putImageData(data, 0, 0);
    s.base = c;
  }

  function canaryLine() {
    const name = $('#canaryName').value.trim();
    if (!name) return '';
    const date = new Date().toISOString().slice(0, 10);
    return `${name} · ${date} · ${t('canaryId')} ${state.dni.canaryId}`;
  }

  /* Repeated diagonal watermark; optional second line carries the canary tag. */
  function drawWatermark(ctx, w, h, o) {
    const size = Math.max(12, Math.round((Math.min(w, h) * o.sizePct) / 100));
    const lines = [{ text: o.text, scale: 1 }];
    if (o.canary) lines.push({ text: o.canary, scale: 0.55 });

    ctx.save();
    ctx.globalAlpha = o.opacity;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = o.color;
    ctx.strokeStyle = contrastStroke(o.color);
    ctx.lineJoin = 'round';

    let tw = 0;
    for (const l of lines) {
      ctx.font = fontFor(700, Math.round(size * l.scale));
      tw = Math.max(tw, ctx.measureText(l.text).width);
    }
    const stepX = tw + size * 1.6;
    const stepY = size * 3.4;
    const reach = Math.hypot(w, h);
    const rows = Math.ceil(reach / stepY) + 1;
    const cols = Math.ceil(reach / stepX) + 2;

    ctx.translate(w / 2, h / 2);
    ctx.rotate(-Math.PI / 6);
    for (let r = -rows; r <= rows; r++) {
      const y = r * stepY;
      const offset = (Math.abs(r) % 2) * (stepX / 2); // staggered rows
      for (let c = -cols; c <= cols; c++) {
        const x = c * stepX + offset;
        lines.forEach((l, i) => {
          const fs = Math.round(size * l.scale);
          ctx.font = fontFor(700, fs);
          ctx.lineWidth = Math.max(1, fs / 14);
          const ly = y + (i === 0 ? 0 : size * 0.9);
          ctx.strokeText(l.text, x, ly);
          ctx.fillText(l.text, x, ly);
        });
      }
    }
    ctx.restore();
  }

  function drawDni() {
    const s = state.dni;
    if (!s.base) return;
    const canvas = $('#previewCanvas');
    canvas.width = s.w;
    canvas.height = s.h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(s.base, 0, 0, s.w, s.h);
    drawWatermark(ctx, s.w, s.h, {
      text: $('#wmText').value.trim() || t('wmDefault'),
      canary: canaryLine(),
      opacity: Number($('#opacity').value) / 100,
      sizePct: Number($('#fontSize').value),
      color: s.color
    });
  }

  function updateOutputs() {
    $('#opacityOut').textContent = `${$('#opacity').value}%`;
    $('#sizeOut').textContent = `${$('#fontSize').value}%`;
  }

  async function downloadDni() {
    if (!state.dni.base) return;
    try {
      const blob = await canvasToBlob($('#previewCanvas'), 'image/jpeg', 0.92);
      downloadBlob(blob, `escudo-protegido-${Date.now()}.jpg`);
      logUsage('dni_watermark');
    } catch (_) {
      setMsg('#dniMsg', t('downloadError'));
    }
  }

  /* =======================================================================
   * 6. TOOL 2 — SCAM MESSAGE & LINK INSPECTOR (URL API + RegExp)
   * ======================================================================= */

  /* Finds the first link in a pasted message (SMS, WhatsApp text...). */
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
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }

  function matchesBrandKeyword(host, kw) {
    if (kw.length <= 4) return host.split(/[.\-_]+/).includes(kw);
    return host.replace(/[.\-_]/g, '').includes(kw.replace(/-/g, ''));
  }

  /* The card says 'Scam alert' only when the result is not low risk. */
  function cardTitle(risk) {
    return t(risk === 'low' ? 'cardTitleLow' : 'cardTitle');
  }

  function checkBrands(host, labels, add) {
    for (const brand of BRANDS) {
      const official = brand.official.some((d) => host === d || host.endsWith(`.${d}`));
      if (official) return; // genuine domain of a known service
      if (brand.keywords.some((kw) => matchesBrandKeyword(host, kw))) {
        add('flagBrand', 'high', { brand: brand.name });
        return;
      }
    }
    // Typosquatting: the second-level label is 1-2 edits away from a brand name.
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

  function findTriggers(raw) {
    const hits = [];
    for (const [cat, def] of Object.entries(TRIGGERS)) {
      for (const term of def.words) {
        const isUrdu = /[؀-ۿ]/.test(term);
        // Latin terms match the whole word (e.g. "urgentemente"); Urdu has no \b support.
        const re = isUrdu
          ? new RegExp(escapeRe(term), 'gi')
          : new RegExp(`\\b${escapeRe(term)}\\p{L}*`, 'giu');
        let m;
        while ((m = re.exec(raw)) !== null) {
          hits.push({ cat, level: def.level, word: m[0], index: m.index, length: m[0].length });
        }
      }
    }
    return hits;
  }

  function analyzeText(raw) {
    const candidate = extractCandidate(raw);
    const hits = findTriggers(raw);
    if (!candidate && hits.length === 0) return null;

    const flags = [];
    const add = (key, level, vars = {}) => flags.push({ key, level, vars });
    let url = null;
    let host = '';
    let protocol = '';

    if (candidate) {
      const hasProtocol = /^https?:\/\//i.test(candidate);
      try {
        url = new URL(hasProtocol ? candidate : `https://${candidate}`);
      } catch (_) {
        url = null;
      }
    }

    if (url) {
      host = url.hostname.toLowerCase();
      protocol = url.protocol;
      const labels = host.split('.').filter(Boolean);
      const isIP = /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.startsWith('[');

      if (!/^https?:\/\//i.test(candidate)) add('flagNoProtocol', 'low');
      if (url.protocol === 'http:') add('flagHttp', 'medium');
      if (url.username || url.password) add('flagUserinfo', 'high');

      if (isIP) {
        add('flagIp', 'high', { host });
      } else {
        if (SHORTENERS.some((s) => host === s || host.endsWith(`.${s}`))) add('flagShortener', 'medium', { host });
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

      let path = `${url.pathname}${url.search}`;
      try { path = decodeURIComponent(path); } catch (_) { /* keep raw */ }
      path = path.toLowerCase();
      // Genuine sites of known services use words like 'factura' or 'cuenta' in their own paths.
      const officialSite = BRANDS.some((b) => b.official.some((d) => host === d || host.endsWith(`.${d}`)));
      const words = officialSite ? [] : PRESSURE_WORDS.filter((w) => path.includes(w));
      if (words.length) add('flagKeywords', 'low', { words: words.slice(0, 4).join(', ') });
    }

    // One flag per scam-phrase category (first example shown).
    for (const cat of Object.keys(TRIGGERS)) {
      const hit = hits.find((h) => h.cat === cat);
      if (hit) add('flagTrigger', hit.level, { cat: t(cat), word: hit.word, catKey: cat });
    }

    const count = (lvl) => flags.filter((f) => f.level === lvl).length;
    let risk = 'low';
    if (count('high') > 0 || count('medium') >= 2) risk = 'high';
    else if (count('medium') === 1 || count('low') >= 2) risk = 'medium';

    return { raw, candidate, url: url ? url.href : null, host, protocol, flags, hits, risk };
  }

  /* Builds the message with the link and scam phrases highlighted. */
  function highlightNodes(raw, candidate, hits) {
    const ranges = [];
    if (candidate) {
      const idx = raw.indexOf(candidate);
      if (idx >= 0) ranges.push({ start: idx, end: idx + candidate.length, cls: 'hl-url', title: t('normalizedUrl') });
    }
    for (const h of hits) {
      ranges.push({ start: h.index, end: h.index + h.length, cls: 'hl-term', title: t(h.cat) });
    }
    ranges.sort((a, b) => a.start - b.start);

    const nodes = [];
    let pos = 0;
    for (const r of ranges) {
      if (r.start < pos) continue; // skip overlapping ranges
      if (r.start > pos) nodes.push(raw.slice(pos, r.start));
      nodes.push(el('mark', { class: r.cls, title: r.title, text: raw.slice(r.start, r.end) }));
      pos = r.end;
    }
    if (pos < raw.length) nodes.push(raw.slice(pos));
    return nodes;
  }

  function renderLink() {
    const res = state.link.res;
    const box = $('#linkResult');
    const cardBox = $('#cardBox');
    if (!res) {
      box.hidden = true;
      cardBox.hidden = true;
      return;
    }
    box.hidden = false;
    cardBox.hidden = false;
    $('#cardPreview').hidden = true;
    $('#cardActions').hidden = true;

    const children = [
      el('div', { class: 'result-head' }, [
        el('h2', { text: t('riskTitle') }),
        el('span', { class: `risk risk-${res.risk}`, text: t(RISK_KEY[res.risk]) })
      ])
    ];

    if (res.url) {
      children.push(el('dl', { class: 'details' }, [
        el('dt', { text: t('host') }),
        el('dd', { class: 'ltr mono wrap', dir: 'ltr', text: res.host }),
        el('dt', { text: t('protocol') }),
        el('dd', { class: 'ltr mono', dir: 'ltr', text: res.protocol.replace(':', '').toUpperCase() }),
        el('dt', { text: t('normalizedUrl') }),
        el('dd', { class: 'ltr mono wrap', dir: 'ltr', text: res.url })
      ]));
    }

    children.push(
      el('h3', { text: t('highlightTitle') }),
      el('p', { class: 'muted small', text: t('highlightLegend') }),
      el('div', { class: 'message-box', dir: 'auto' }, highlightNodes(res.raw, res.candidate, res.hits)),
      el('h3', { text: t('flagsTitle') }),
      res.flags.length
        ? el('ul', { class: 'flags' }, res.flags.map((f) => el('li', {}, [
          el('span', { class: `dot dot-${f.level}`, 'aria-hidden': 'true' }),
          el('span', { text: t(f.key, f.vars) })
        ])))
        : el('p', { class: 'muted', text: t('noFlags') }),
      el('p', { class: 'advice', text: t('advice') })
    );

    box.replaceChildren(...children);
  }

  function runLinkAnalysis(logIt = true) {
    const raw = $('#linkInput').value;
    state.link.raw = raw;
    const res = raw.trim() ? analyzeText(raw) : null;
    state.link.res = res;
    if (!res) {
      setMsg('#linkMsg', t('noUrl'));
      renderLink();
      return;
    }
    setMsg('#linkMsg', '');
    renderLink();
    if (logIt) logUsage('link_inspector');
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
    state.link = { raw: '', res: null };
    setMsg('#linkMsg', '');
    renderLink();
    $('#linkInput').focus();
  }

  /* Canvas draws text with whatever font is loaded at that moment. Wait for the
     Urdu Nastaliq face first so cards do not fall back to a Latin font. */
  async function ensureCanvasFont() {
    if (state.lang !== 'ur' || !document.fonts || !document.fonts.load) return;
    try {
      await document.fonts.load('700 40px "Noto Nastaliq Urdu"');
      await document.fonts.load('500 40px "Noto Nastaliq Urdu"');
    } catch (_) { /* offline: the system fallback is used */ }
  }

  /* -------- Shareable warning card (Canvas, 1080×1080) -------- */
  /* Emojis chosen from the flag that produced each reason. */
  const FLAG_EMOJI = {
    flagBrand: '🏦', flagTypo: '🔤', flagIp: '🔢', flagHttp: '🔓', flagNoProtocol: '🔗',
    flagUserinfo: '👤', flagShortener: '✂️', flagPunycode: '🌐', flagTld: '🌍',
    flagSubdomains: '🧩', flagHyphens: '➖', flagKeywords: '⏰', flagTrigger: '🚨'
  };
  const TRIGGER_EMOJI = { trigUrgency: '⏰', trigThreat: '🚔', trigMoney: '🎁', trigData: '🔑' };
  const RISK_EMOJI = { low: '✅', medium: '⚠️', high: '🚨' };

  /* Emojis chosen from the words in the message itself (max 6). */
  const TEXT_EMOJI = [
    { re: /banco|bank|bbva|santander|caixa|cuenta|account|بینک/i, e: '🏦' },
    { re: /paquete|env[ií]o|parcel|package|correos|پارسل/i, e: '📦' },
    { re: /factura|bill|invoice|recibo|انوائس/i, e: '🧾' },
    { re: /multa|fine|polic[ií]a|police|جرمانہ/i, e: '🚔' },
    { re: /premio|prize|gratis|free|انعام/i, e: '🎁' },
    { re: /contrase[ñn]a|password|clave|\botp\b|pin\b|پاس ورڈ/i, e: '🔑' },
    { re: /luz|electricidad|iberdrola|endesa|bijli/i, e: '💡' },
    { re: /impuesto|hacienda|aeat|tax|ٹیکس/i, e: '🏛️' },
    { re: /whatsapp|sms|mensaje|message|پیغام/i, e: '💬' },
    { re: /urgente|urgent|hoy|today|فوری/i, e: '⏰' },
    { re: /trabajo|empleo|job|ملازمت/i, e: '💼' },
    { re: /coche|tr[áa]fico|dgt|car\b|گاڑی/i, e: '🚗' }
  ];
  const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';

  function textEmojis(raw) {
    const found = [];
    // Spanish flag for links on .es domains or messages about Spain
    if (/https?:\/\/[^\s/]*\.es(?=[\/\s:?#]|$)|espa[ñn]a|spain|hispania|\bdgt\b|hacienda|seg-social|correos/i.test(raw)) {
      found.push('🇪🇸');
    }
    for (const { re, e } of TEXT_EMOJI) {
      if (found.length >= 6) break;
      if (re.test(raw) && !found.includes(e)) found.push(e);
    }
    return found;
  }

  function flagEmoji(f) {
    if (f.key === 'flagTrigger') return TRIGGER_EMOJI[f.vars.catKey] || FLAG_EMOJI.flagTrigger;
    return FLAG_EMOJI[f.key] || '⚠️';
  }

  /* Largest emoji size (<= maxSize) at which the whole row fits maxW. */
  function fitEmojiRow(ctx, list, maxW, maxSize) {
    if (!list.length) return maxSize;
    let size = maxSize;
    while (size > 28) {
      ctx.font = `${size}px ${EMOJI_FONT}`;
      const gap = size * 0.25;
      const w = list.reduce((a, e) => a + ctx.measureText(e).width, 0) + gap * (list.length - 1);
      if (w <= maxW) break;
      size -= 4;
    }
    return size;
  }

  /* Lays out the reasons at one font size. Returns the lines and the height used. */
  function layoutReasons(ctx, items, size, textW, lineH) {
    ctx.font = `500 ${size}px ${state.lang === 'ur' ? URDU_FONT : FONT_STACK}`;
    const rows = [];
    let height = 0;
    for (const it of items) {
      const lines = wrapText(ctx, it.text, textW);
      rows.push({ emoji: it.emoji, lines });
      height += lines.length * lineH + 18;
    }
    return { rows, height };
  }

  function buildWarningCard(res, raw = state.link.raw || '') {
    const W = 1080;
    const H = 1080;
    const M = 80;
    const rtl = state.lang === 'ur';
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');

    const palette = { low: ['#15803d', '#064e3b'], medium: ['#d97706', '#78350f'], high: ['#dc2626', '#7f1d1d'] }[res.risk];
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, palette[0]);
    grad.addColorStop(1, palette[1]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const L = rtl ? W - M : M;
    const CONTENT_W = W - 2 * M;
    const dir = rtl ? -1 : 1;
    ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = rtl ? 'right' : 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#ffffff';

    ctx.font = fontFor(800, 84);
    ctx.fillText(cardTitle(res.risk), L, 90);

    // Risk pill with a matching emoji
    ctx.font = fontFor(800, 46);
    const pillText = `${RISK_EMOJI[res.risk]} ${t('cardRiskLabel')}: ${t(RISK_KEY[res.risk])}`;
    const pw = Math.min(ctx.measureText(pillText).width + 56, CONTENT_W);
    const px = rtl ? L - pw : L;
    ctx.fillStyle = '#ffffff';
    roundRectPath(ctx, px, 220, pw, 84, 42);
    ctx.fill();
    ctx.fillStyle = palette[1];
    ctx.textAlign = 'center';
    ctx.fillText(pillText, px + pw / 2, 240);
    ctx.textAlign = rtl ? 'right' : 'left';
    ctx.fillStyle = '#ffffff';

    // Emoji row chosen from the message text; shrinks to fit the card width
    const emojis = textEmojis(raw);
    let y = 350;
    if (emojis.length) {
      const size = fitEmojiRow(ctx, emojis, CONTENT_W, 84);
      ctx.font = `${size}px ${EMOJI_FONT}`;
      const gap = size * 0.25;
      let x = L;
      for (const e of emojis) {
        ctx.fillText(e, x, y);
        x += dir * (ctx.measureText(e).width + gap);
      }
      y += size + 40;
    }

    // Reasons: each gets the emoji of its flag; text steps down until all fit
    ctx.font = fontFor(700, 48);
    ctx.fillText(t('cardReasons'), L, y);
    y += 74;
    const items = res.flags.slice(0, 6).map((f) => ({ emoji: flagEmoji(f), text: t(f.key, f.vars) }));
    if (!items.length) items.push({ emoji: '✅', text: t('cardNoReasons') });

    const bottom = H - 190;
    let chosen = null;
    for (let size = 46; size >= 24; size -= 2) {
      ctx.font = `500 ${size}px ${EMOJI_FONT}`;
      const emojiW = Math.max(...items.map((it) => ctx.measureText(it.emoji).width));
      const textW = CONTENT_W - emojiW - 20;
      const lineH = Math.round(size * 1.3);
      const laid = layoutReasons(ctx, items, size, textW, lineH);
      if (y + laid.height <= bottom) { chosen = { ...laid, size, lineH, emojiW, textW }; break; }
    }
    if (!chosen) { // smallest size; keep as many reasons as fit and say how many were left out
      const size = 24;
      ctx.font = `500 ${size}px ${EMOJI_FONT}`;
      const emojiW = Math.max(...items.map((it) => ctx.measureText(it.emoji).width));
      const textW = CONTENT_W - emojiW - 20;
      const lineH = Math.round(size * 1.3);
      const laid = layoutReasons(ctx, items, size, textW, lineH);
      const fit = [];
      let h = 0;
      for (const row of laid.rows) {
        if (y + h + row.lines.length * lineH > bottom) break;
        fit.push(row);
        h += row.lines.length * lineH + 18;
      }
      chosen = { rows: fit, size, lineH, emojiW, textW, height: h };
      chosen.more = laid.rows.length - fit.length;
    }

    ctx.font = `500 ${chosen.size}px ${state.lang === 'ur' ? URDU_FONT : FONT_STACK}`;
    for (const row of chosen.rows) {
      ctx.font = `500 ${chosen.size}px ${EMOJI_FONT}`;
      const ex = rtl ? L : L;
      ctx.fillText(row.emoji, ex, y);
      ctx.font = `500 ${chosen.size}px ${state.lang === 'ur' ? URDU_FONT : FONT_STACK}`;
      const tx = rtl ? L - chosen.emojiW - 20 : L + chosen.emojiW + 20;
      for (const line of row.lines) {
        ctx.fillText(line, tx, y);
        y += chosen.lineH;
      }
      y += 18;
    }
    if (chosen.more > 0) {
      ctx.font = `500 ${chosen.size}px ${state.lang === 'ur' ? URDU_FONT : FONT_STACK}`;
      ctx.globalAlpha = 0.85;
      ctx.fillText(`+${chosen.more}`, L, y);
      ctx.globalAlpha = 1;
    }

    // Footer
    ctx.font = fontFor(500, 34);
    ctx.globalAlpha = 0.9;
    ctx.fillText(t('cardFooter'), L, H - 130);
    ctx.globalAlpha = 1;
    return c;
  }

  async function onCardBuild() {
    if (!state.link.res) return;
    await ensureCanvasFont();
    const canvas = buildWarningCard(state.link.res);
    state.card = canvas;
    const preview = $('#cardPreview');
    preview.width = canvas.width;
    preview.height = canvas.height;
    preview.getContext('2d').drawImage(canvas, 0, 0);
    preview.hidden = false;
    $('#cardActions').hidden = false;
    logUsage('warning_card');
  }

  async function onCardShare() {
    if (!state.card) return;
    const blob = await canvasToBlob(state.card, 'image/png');
    await shareOrDownload(blob, 'escudo-alerta.png', cardTitle(state.link.res ? state.link.res.risk : 'high'));
  }

  /* Plain-text version of the alert, ready to paste into a chat. */
  async function onCardCopy() {
    const res = state.link.res;
    if (!res) return;
    const reasons = res.flags.slice(0, 4).map((f) => `• ${t(f.key, f.vars)}`);
    const text = [
      cardTitle(res.risk),
      `${t('cardRiskLabel')}: ${t(RISK_KEY[res.risk])}`,
      ...(reasons.length ? reasons : [t('cardNoReasons')]),
      t('cardFooter')
    ].join('\n');
    const msg = $('#linkMsg');
    try {
      await navigator.clipboard.writeText(text);
      msg.className = 'msg ok';
      msg.textContent = t('copied');
    } catch (_) {
      msg.className = 'msg';
      msg.textContent = t('copyError');
    }
  }

  async function onCardDownload() {
    if (!state.card) return;
    const blob = await canvasToBlob(state.card, 'image/png');
    downloadBlob(blob, 'escudo-alerta.png');
  }

  /* =======================================================================
   * 7. TOOL 3 — PHOTO SPY REPORT + METADATA STRIPPER (pure JS EXIF reader)
   * ======================================================================= */
  const TYPE_SIZE = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };

  function parseExif(buffer) {
    const v = new DataView(buffer);
    if (v.byteLength < 4 || v.getUint16(0) !== 0xffd8) return { notJpeg: true };
    let off = 2;
    try {
      while (off + 4 <= v.byteLength) {
        if (v.getUint8(off) !== 0xff) break;
        const marker = v.getUint8(off + 1);
        if (marker === 0xda || marker === 0xd9) break; // start of scan / end of image
        const len = v.getUint16(off + 2);
        // APP1 segment whose payload begins with "Exif\0\0"
        if (marker === 0xe1 && off + 10 <= v.byteLength &&
            v.getUint32(off + 4) === 0x45786966 && v.getUint16(off + 8) === 0) {
          return readTiff(v, off + 10, off + 2 + len);
        }
        off += 2 + len;
      }
      return { none: true };
    } catch (_) {
      return { error: true };
    }
  }

  function readTiff(v, base, end) {
    const le = v.getUint16(base) === 0x4949; // "II" = little-endian
    const u16 = (o) => v.getUint16(base + o, le);
    const u32 = (o) => v.getUint32(base + o, le);

    function readIfd(ifdOff) {
      const tags = {};
      if (!ifdOff || base + ifdOff + 2 > end) return tags;
      const n = u16(ifdOff);
      for (let i = 0; i < n; i++) {
        const e = ifdOff + 2 + i * 12;
        if (base + e + 12 > end) break;
        const type = u16(e + 2);
        const count = u32(e + 4);
        const size = (TYPE_SIZE[type] || 0) * count;
        const dataOff = size <= 4 ? e + 8 : u32(e + 8);
        tags[u16(e)] = { type, count, off: dataOff };
      }
      return tags;
    }

    function readAscii(tag) {
      if (!tag) return '';
      let s = '';
      for (let i = 0; i < tag.count; i++) {
        const c = v.getUint8(base + tag.off + i);
        if (!c) break;
        s += String.fromCharCode(c);
      }
      return s.trim();
    }

    function readRational(tag, i) {
      const num = u32(tag.off + i * 8);
      const den = u32(tag.off + i * 8 + 4);
      return den ? num / den : 0;
    }

    const ifd0 = readIfd(u32(4));
    const exif = ifd0[0x8769] ? readIfd(u32(ifd0[0x8769].off)) : {};
    const gpsIfd = ifd0[0x8825] ? readIfd(u32(ifd0[0x8825].off)) : {};
    const dateTag = exif[0x9003] || ifd0[0x0132];

    let gps = null;
    if (gpsIfd[2] && gpsIfd[4]) {
      const dms = (tg) => readRational(tg, 0) + readRational(tg, 1) / 60 + readRational(tg, 2) / 3600;
      let lat = dms(gpsIfd[2]);
      let lon = dms(gpsIfd[4]);
      if (readAscii(gpsIfd[1]).toUpperCase().startsWith('S')) lat = -lat;
      if (readAscii(gpsIfd[3]).toUpperCase().startsWith('W')) lon = -lon;
      if (Number.isFinite(lat) && Number.isFinite(lon) && (lat !== 0 || lon !== 0)) gps = { lat, lon };
    }

    const make = readAscii(ifd0[0x010f]);
    const model = readAscii(ifd0[0x0110]);
    const date = readAscii(dateTag).replace(/^(\d{4}):(\d{2}):(\d{2})/, '$1-$2-$3');
    return { make, model, date, gps, hasAny: Boolean(make || model || date || gps) };
  }

  async function loadMetaFile(file) {
    state.meta = { file, exif: null, clean: null };
    setLastPhoto(file);
    setMsg('#metaMsg', '');
    $('#metaStripBox').hidden = false;
    $('#metaDownload').hidden = true;
    $('#metaBefore').textContent = fmtKB(file.size);
    $('#metaAfter').textContent = '—';
    try {
      state.meta.exif = parseExif(await readBytes(file));
    } catch (_) {
      state.meta.exif = { error: true };
    }
    renderMeta();
    logUsage('spy_report');
  }

  function renderMeta() {
    const box = $('#metaResult');
    const data = state.meta.exif;
    if (!state.meta.file || !data) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    const kids = [el('h2', { text: t('metaTitle') })];

    if (data.notJpeg) {
      kids.push(el('p', { class: 'muted', text: t('metaNotJpeg') }));
    } else if (data.error) {
      kids.push(el('p', { class: 'msg', text: t('metaReadError') }));
    } else if (!data.hasAny) {
      kids.push(el('p', { class: 'muted', text: t('metaNoExif') }));
    } else {
      const rows = [];
      if (data.make) rows.push(el('dt', { text: t('metaMake') }), el('dd', { text: data.make }));
      if (data.model) rows.push(el('dt', { text: t('metaModel') }), el('dd', { text: data.model }));
      if (data.date) rows.push(el('dt', { text: t('metaDate') }), el('dd', { class: 'ltr', dir: 'ltr', text: data.date }));
      rows.push(el('dt', { text: t('metaGps') }));
      if (data.gps) {
        const { lat, lon } = data.gps;
        rows.push(el('dd', { class: 'ltr', dir: 'ltr' }, [
          el('span', { text: `${lat.toFixed(5)}, ${lon.toFixed(5)}` }),
          el('br'),
          el('a', {
            href: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=16/${lat}/${lon}`,
            target: '_blank',
            rel: 'noopener noreferrer',
            text: t('metaMap')
          })
        ]));
      } else {
        rows.push(el('dd', { text: t('metaNoGps') }));
      }
      kids.push(el('dl', { class: 'details' }, rows));
      if (data.gps) kids.push(el('p', { class: 'alert', text: t('metaWarnGps') }));
    }
    box.replaceChildren(...kids);
  }

  /* Re-draws the photo on a canvas: the re-encoded file carries no EXIF/GPS. */
  async function stripMetadata() {
    const file = state.meta.file;
    if (!file) return;
    const btn = $('#metaStrip');
    btn.disabled = true;
    try {
      const img = await readFileAsImage(file);
      const c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      c.getContext('2d').drawImage(img, 0, 0);
      const blob = await canvasToBlob(c, 'image/jpeg', 0.92);
      state.meta.clean = blob;
      $('#metaAfter').textContent = fmtKB(blob.size);
      $('#metaDownload').hidden = false;
      setMsg('#metaMsg', '');
      logUsage('metadata_strip');
    } catch (_) {
      setMsg('#metaMsg', t('errorImage'));
    } finally {
      btn.disabled = false;
    }
  }

  /* =======================================================================
   * 8. TOOL 4 — ENCRYPTED SECRET STASH (PBKDF2 + AES-GCM, optional emoji)
   * ======================================================================= */
  const te = new TextEncoder();
  const td = new TextDecoder();
  const PBKDF2_ITER = 250000;

  async function deriveKey(pass, salt) {
    const base = await crypto.subtle.importKey('raw', te.encode(pass), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: PBKDF2_ITER, hash: 'SHA-256' },
      base,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  // Layout: salt (16 bytes) | iv (12 bytes) | AES-GCM ciphertext + tag
  async function encryptBytes(pass, text) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(pass, salt);
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, te.encode(text)));
    const out = new Uint8Array(28 + ct.length);
    out.set(salt, 0);
    out.set(iv, 16);
    out.set(ct, 28);
    return out;
  }

  async function decryptBytes(pass, bytes) {
    if (bytes.length < 29) fail('stashDecryptFail');
    const salt = bytes.slice(0, 16);
    const iv = bytes.slice(16, 28);
    const ct = bytes.slice(28);
    const key = await deriveKey(pass, salt);
    try {
      return td.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct));
    } catch (_) {
      fail('stashDecryptFail');
    }
    return '';
  }

  function bytesToBase64(bytes) {
    let s = '';
    for (const b of bytes) s += String.fromCharCode(b);
    return btoa(s);
  }

  function base64ToBytes(b64) {
    let s;
    try {
      s = atob(b64.trim());
    } catch (_) {
      fail('stashDecryptFail');
    }
    return Uint8Array.from(s, (c) => c.charCodeAt(0));
  }

  // Each byte becomes two emojis (high nibble, low nibble).
  function bytesToEmoji(bytes) {
    let out = '';
    for (const b of bytes) out += EMOJI[b >> 4] + EMOJI[b & 15];
    return out;
  }

  function emojiToBytes(text) {
    const chars = Array.from(text.replace(/\s+/g, ''));
    if (!chars.length || chars.length % 2 !== 0) fail('stashBadEmoji');
    const index = new Map(EMOJI.map((e, i) => [e, i]));
    const out = new Uint8Array(chars.length / 2);
    for (let i = 0; i < chars.length; i += 2) {
      const hi = index.get(chars[i]);
      const lo = index.get(chars[i + 1]);
      if (hi === undefined || lo === undefined) fail('stashBadEmoji');
      out[i / 2] = (hi << 4) | lo;
    }
    return out;
  }

  function updateStashLabels() {
    const enc = state.stash.mode === 'encrypt';
    $('#stashInputLabel').textContent = t(enc ? 'inputLabelEnc' : 'inputLabelDec');
    $('#stashInput').placeholder = t(enc ? 'inputPlaceholderEnc' : 'inputPlaceholderDec');
    $('#stashRun').textContent = t(enc ? 'runEnc' : 'runDec');
    $('#formatSeg').hidden = !enc;
    $$('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === state.stash.mode)));
    $$('[data-format]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.format === state.stash.format)));
  }

  async function runStash() {
    const pass = $('#stashPass').value;
    const input = $('#stashInput').value;
    const msg = $('#stashMsg');
    msg.className = 'msg';
    msg.textContent = '';
    if (pass.length < 6) {
      msg.textContent = t('stashNeedPass');
      return;
    }
    if (!input.trim()) {
      msg.textContent = t('stashNoInput');
      return;
    }
    const btn = $('#stashRun');
    btn.disabled = true;
    try {
      if (state.stash.mode === 'encrypt') {
        const bytes = await encryptBytes(pass, input);
        $('#stashOutput').value = state.stash.format === 'emoji'
          ? bytesToEmoji(bytes)
          : `ESC1:${bytesToBase64(bytes)}`;
        logUsage(state.stash.format === 'emoji' ? 'secret_encrypt_emoji' : 'secret_encrypt');
      } else {
        const text = input.trim();
        const bytes = text.startsWith('ESC1:') ? base64ToBytes(text.slice(5)) : emojiToBytes(text);
        $('#stashOutput').value = await decryptBytes(pass, bytes);
        logUsage('secret_decrypt');
      }
    } catch (e) {
      msg.textContent = t(e.key || 'stashDecryptFail');
      $('#stashOutput').value = '';
    } finally {
      btn.disabled = false;
    }
  }

  async function copyStashOutput() {
    const value = $('#stashOutput').value;
    if (!value) return;
    const msg = $('#stashMsg');
    try {
      await navigator.clipboard.writeText(value);
      msg.className = 'msg ok';
      msg.textContent = t('copied');
    } catch (_) {
      $('#stashOutput').select();
    }
  }

  /* =======================================================================
   * 9. TOOL 5 — PASSWORD CRACK-TIME VISUALIZER (math only, nothing stored)
   * ======================================================================= */
  function estimateCrack(pw) {
    const hasLower = /[a-z]/.test(pw);
    const hasUpper = /[A-Z]/.test(pw);
    const hasDigit = /[0-9]/.test(pw);
    const hasSymbol = /[^a-zA-Z0-9]/.test(pw);
    const classes = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;
    const pool = (hasLower ? 26 : 0) + (hasUpper ? 26 : 0) + (hasDigit ? 10 : 0) + (hasSymbol ? 33 : 0);
    const bits = pw.length * Math.log2(Math.max(pool, 2));
    const common = COMMON_PASSWORDS.includes(pw.toLowerCase());
    // On average the attacker finds the password after half the space.
    const seconds = common ? 0 : Math.pow(2, bits - 1) / RATE;
    return { classes, bits, seconds, common };
  }

  function formatNumber(n) {
    const loc = LOCALE[state.lang];
    if (n >= 1e9) return n.toExponential(1).replace('e+', ' × 10^');
    return n >= 10
      ? Math.round(n).toLocaleString(loc)
      : n.toLocaleString(loc, { maximumFractionDigits: 1 });
  }

  function humanTime(sec) {
    if (!Number.isFinite(sec) || sec < 1) return { instant: true };
    const years = sec / YEAR;
    if (years >= 100) return { text: `${formatNumber(years / 100)} ${t('unitCentury')}` };
    const units = [[YEAR, 'unitYear'], [86400, 'unitDay'], [3600, 'unitHour'], [60, 'unitMin'], [1, 'unitSec']];
    for (const [size, key] of units) {
      if (sec >= size) return { text: `${formatNumber(sec / size)} ${t(key)}` };
    }
    return { instant: true };
  }

  function renderCrack() {
    const pw = $('#crackInput').value;
    const fill = $('#meterFill');
    const tips = $('#crackTips');
    const common = $('#crackCommonNote');
    if (!pw) {
      fill.style.width = '0%';
      fill.dataset.level = '';
      $('#crackTime').textContent = '—';
      $('#crackEntropy').textContent = '—';
      common.hidden = true;
      tips.replaceChildren();
      return;
    }
    const r = estimateCrack(pw);
    const time = r.common ? { instant: true } : humanTime(r.seconds);
    const instant = Boolean(time.instant);
    $('#crackTime').textContent = instant ? t('crackInstant') : time.text;
    $('#crackEntropy').textContent = `2^${Math.round(r.bits)}`;

    const pct = instant ? 3 : Math.min(100, Math.max(3, (Math.log10(Math.max(r.seconds, 1)) / 11.5) * 100));
    fill.style.width = `${pct}%`;
    fill.dataset.level = pct < 35 ? 'weak' : pct < 70 ? 'fair' : 'strong';
    common.hidden = !r.common;

    const list = [];
    if (r.common) list.push('tipCommon');
    if (pw.length < 14) list.push('tipLength');
    if (r.classes < 3) list.push('tipMix');
    list.push('tipPhrase', 'tipManager', 'tipTwoFactor');
    tips.replaceChildren(...[...new Set(list)].map((k) => el('li', { text: t(k) })));
  }

  function randInt(n) {
    const max = 0x100000000 - (0x100000000 % n); // rejection sampling: no modulo bias
    let x;
    do {
      x = crypto.getRandomValues(new Uint32Array(1))[0];
    } while (x >= max);
    return x % n;
  }

  function generatePassword(len = 20) {
    let out = '';
    for (let i = 0; i < len; i++) out += GEN_CHARS[randInt(GEN_CHARS.length)];
    return out;
  }

  /* =======================================================================
   * 10. TOOL 6 — SENSITIVE INFO REDACTOR (pixelate or solid bar)
   * ======================================================================= */
  let redactDrag = null;

  async function loadRedactFile(file) {
    try {
      const img = await readFileAsImage(file);
      const original = makeWorkingCanvas(img);
      Object.assign(state.redact, { original, w: original.width, h: original.height, rects: [], showOriginal: false });
      setLastPhoto(file);
      setMsg('#redactMsg', '');
      $('#redactEmpty').hidden = true;
      $('#redactCanvas').hidden = false;
      ['#redactCompare', '#redactDownload'].forEach((s) => { $(s).disabled = false; });
      updateRedactLabels();
      drawRedact();
    } catch (_) {
      setMsg('#redactMsg', t('errorImage'));
    }
  }

  function normRect(a, b) {
    return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) };
  }

  function pixelateRect(ctx, r, block) {
    const sw = Math.max(1, Math.round(r.w / block));
    const sh = Math.max(1, Math.round(r.h / block));
    const tmp = document.createElement('canvas');
    tmp.width = sw;
    tmp.height = sh;
    tmp.getContext('2d').drawImage(ctx.canvas, r.x, r.y, r.w, r.h, 0, 0, sw, sh);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(tmp, 0, 0, sw, sh, r.x, r.y, r.w, r.h);
    ctx.restore();
  }

  function paintRedacted(ctx, s) {
    ctx.drawImage(s.original, 0, 0, s.w, s.h);
    // Coarse blocks: fine pixelation can leave text or faces readable on large photos.
    const block = Math.max(12, Math.round(Math.min(s.w, s.h) / 28));
    for (const r of s.rects) {
      if (r.mode === 'bar') {
        ctx.fillStyle = '#000000';
        ctx.fillRect(r.x, r.y, r.w, r.h);
      } else {
        pixelateRect(ctx, r, block);
      }
    }
  }

  function drawRedact(preview) {
    const s = state.redact;
    if (!s.original) return;
    const c = $('#redactCanvas');
    c.width = s.w;
    c.height = s.h;
    const ctx = c.getContext('2d');
    if (s.showOriginal) ctx.drawImage(s.original, 0, 0, s.w, s.h);
    else paintRedacted(ctx, s);

    if (preview) {
      const r = normRect(preview.start, preview.cur);
      ctx.save();
      ctx.setLineDash([Math.max(8, s.w / 80), Math.max(6, s.w / 110)]);
      ctx.lineWidth = Math.max(3, s.w / 400);
      ctx.strokeStyle = '#facc15';
      ctx.strokeRect(r.x, r.y, r.w, r.h);
      ctx.restore();
    }
    $('#redactUndo').disabled = s.rects.length === 0 || s.showOriginal;
    $('#redactClear').disabled = s.rects.length === 0 || s.showOriginal;
  }

  function updateRedactLabels() {
    $('#redactCompare').textContent = t(state.redact.showOriginal ? 'redactCompareBack' : 'redactCompare');
    $$('[data-rmode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.rmode === state.redact.mode)));
  }

  async function downloadRedact() {
    const s = state.redact;
    if (!s.original) return;
    const c = document.createElement('canvas');
    c.width = s.w;
    c.height = s.h;
    paintRedacted(c.getContext('2d'), s); // always export the redacted version
    try {
      const blob = await canvasToBlob(c, 'image/jpeg', 0.92);
      downloadBlob(blob, `escudo-difuminada-${Date.now()}.jpg`);
      logUsage('redactor');
    } catch (_) {
      setMsg('#redactMsg', t('downloadError'));
    }
  }

  /* =======================================================================
   * 11. TOOL 7 — PRIVACY SCORE QUIZ + SHAREABLE SCORE CARD
   * ======================================================================= */
  function rankKey(score) {
    if (score >= 85) return 'rankMaster';
    if (score >= 65) return 'rankGuardian';
    if (score >= 40) return 'rankApprentice';
    return 'rankNovice';
  }

  function quizScore() {
    const sum = state.score.answers.reduce((a, b) => a + b, 0);
    const max = DICT.es.quiz.length * 2; // each answer is worth 0, 1 or 2 points
    return Math.round((sum / max) * 100);
  }

  function renderQuiz() {
    const quiz = DICT[state.lang].quiz;
    const s = state.score;
    if (s.done) {
      $('#quizCard').hidden = true;
      $('#scoreResult').hidden = false;
      renderScoreResult();
      return;
    }
    $('#quizCard').hidden = false;
    $('#scoreResult').hidden = true;
    const q = quiz[s.index];
    $('#quizProgress').style.width = `${(s.index / quiz.length) * 100}%`;
    $('#quizCount').textContent = t('scoreQuestion', { n: s.index + 1, total: quiz.length });
    $('#quizQuestion').textContent = q.q;
    $('#quizOptions').replaceChildren(...q.o.map((label, k) => {
      const b = el('button', { type: 'button', class: 'quiz-opt', text: label });
      b.addEventListener('click', () => answerQuiz(k));
      return b;
    }));
  }

  function answerQuiz(k) {
    const s = state.score;
    s.answers[s.index] = k;
    s.index += 1;
    if (s.index >= DICT.es.quiz.length) s.done = true;
    renderQuiz();
  }

  function renderScoreResult() {
    const quiz = DICT[state.lang].quiz;
    const score = quizScore();
    $('#scoreNumber').textContent = String(score);
    const rankEl = $('#scoreRank');
    rankEl.textContent = t(rankKey(score));
    rankEl.className = `risk ${score >= 65 ? 'risk-low' : score >= 40 ? 'risk-medium' : 'risk-high'}`;

    const tips = [];
    state.score.answers.forEach((k, i) => { if (k < 2) tips.push(quiz[i].tip); });
    const items = tips.length ? tips : [t('scoreTipsNone')];
    $('#scoreTips').replaceChildren(...items.map((txt) => el('li', { text: txt })));
    state.scoreCard = null;
  }

  function buildScoreCard(score, rank) {
    const W = 1080;
    const H = 1080;
    const M = 90;
    const rtl = state.lang === 'ur';
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#0f766e');
    grad.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const L = rtl ? W - M : M;
    const align = rtl ? 'right' : 'left';
    ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.fillStyle = '#ffffff';
    ctx.textBaseline = 'top';

    ctx.textAlign = align;
    ctx.font = fontFor(800, 56);
    ctx.fillText(t('appName'), L, 90);
    ctx.globalAlpha = 0.9;
    ctx.font = fontFor(500, 44);
    ctx.fillText(t('scoreCardCaption'), L, 166);
    ctx.globalAlpha = 1;

    ctx.textAlign = 'center';
    ctx.font = fontFor(800, 300);
    ctx.fillText(String(score), W / 2, 300);
    ctx.font = fontFor(500, 48);
    ctx.fillText(t('scoreOf'), W / 2, 620);

    ctx.font = fontFor(800, 60);
    const pw = ctx.measureText(rank).width + 90;
    ctx.fillStyle = '#ffffff';
    roundRectPath(ctx, W / 2 - pw / 2, 720, pw, 120, 60);
    ctx.fill();
    ctx.fillStyle = '#0f766e';
    ctx.textBaseline = 'middle';
    ctx.fillText(rank, W / 2, 780);

    ctx.fillStyle = '#ffffff';
    ctx.textBaseline = 'top';
    ctx.textAlign = align;
    ctx.globalAlpha = 0.9;
    ctx.font = fontFor(500, 34);
    ctx.fillText(t('cardFooter'), L, H - 130);
    ctx.globalAlpha = 1;
    return c;
  }

  async function getScoreCard() {
    if (!state.scoreCard) {
      await ensureCanvasFont();
      const score = quizScore();
      state.scoreCard = buildScoreCard(score, t(rankKey(score)));
    }
    return state.scoreCard;
  }

  async function onScoreShare() {
    const blob = await canvasToBlob(await getScoreCard(), 'image/png');
    await shareOrDownload(blob, 'escudo-puntuacion.png', t('scoreCardCaption'));
    logUsage('privacy_score');
  }

  async function onScoreDownload() {
    const blob = await canvasToBlob(await getScoreCard(), 'image/png');
    downloadBlob(blob, 'escudo-puntuacion.png');
    logUsage('privacy_score');
  }

  /* Removes every photo, text, password and result from this page, and frees
     canvas memory. Nothing is stored, so there is nothing to clear on disk. */
  function clearEverything() {
    if (!window.confirm(t('clearAllConfirm'))) return;

    state.dni = { ...state.dni, original: null, base: null, w: 0, h: 0, canaryId: '' };
    const dni = $('#previewCanvas');
    dni.width = 1; dni.height = 1; dni.hidden = true;
    $('#dniEmpty').hidden = false;
    $('#controls').hidden = true;
    $('#downloadBtn').disabled = true;
    $('#wmText').value = '';
    $('#canaryName').value = '';
    setMsg('#dniMsg', '');

    $('#linkInput').value = '';
    state.link = { raw: '', res: null };
    state.card = null;
    const card = $('#cardPreview');
    card.width = 1; card.height = 1; card.hidden = true;
    setMsg('#linkMsg', '');
    renderLink();

    state.meta = { file: null, exif: null, clean: null };
    $('#metaFile').value = '';
    $('#metaResult').hidden = true;
    $('#metaStripBox').hidden = true;
    $('#metaBefore').textContent = '—';
    $('#metaAfter').textContent = '—';
    setMsg('#metaMsg', '');

    $('#stashPass').value = '';
    $('#stashInput').value = '';
    $('#stashOutput').value = '';
    const stashMsg = $('#stashMsg');
    stashMsg.className = 'msg';
    stashMsg.textContent = '';

    $('#crackInput').value = '';
    renderCrack();

    state.redact = { ...state.redact, original: null, w: 0, h: 0, rects: [], showOriginal: false };
    const red = $('#redactCanvas');
    red.width = 1; red.height = 1; red.hidden = true;
    $('#redactEmpty').hidden = false;
    ['#redactCompare', '#redactUndo', '#redactClear', '#redactDownload'].forEach((sel) => { $(sel).disabled = true; });
    updateRedactLabels();
    setMsg('#redactMsg', '');

    state.scoreCard = null;
    state.lastPhoto = null;
    refreshUseLast();
    restartQuiz();

    const g = $('#globalMsg');
    g.textContent = t('clearedMsg');
    setTimeout(() => { g.textContent = ''; }, 4000);
  }

  function restartQuiz() {
    state.score = { index: 0, answers: [], done: false };
    renderQuiz();
  }

  /* =======================================================================
   * 12. SERVICE WORKER UPDATE PROMPT (offline support)
   * The new worker is never activated on its own: the user taps "Update".
   * ======================================================================= */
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

  /* =======================================================================
   * 13. EVENT WIRING
   * ======================================================================= */
  function bindEvents() {
    // Language & theme
    $$('.lang-switch button').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));
    $('#themeToggle').addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));

    // Tabs
    $$('.tab').forEach((b) => b.addEventListener('click', () => showTab(b.dataset.tab)));

    // 1. DNI watermark + canary tag
    ['#fileGallery', '#fileCamera'].forEach((sel) => {
      $(sel).addEventListener('change', (e) => {
        const input = e.currentTarget;
        const file = input.files && input.files[0];
        input.value = ''; // allow picking the same file again
        if (file) loadDniFile(file);
      });
    });
    ['#wmText', '#canaryName', '#opacity', '#fontSize'].forEach((sel) => {
      $(sel).addEventListener('input', () => {
        updateOutputs();
        scheduleDniRedraw();
      });
    });
    $$('.chip[data-chip]').forEach((b) => b.addEventListener('click', () => {
      $('#canaryName').value = t(b.dataset.chip);
      scheduleDniRedraw();
    }));
    $$('.swatch').forEach((b) => b.addEventListener('click', () => {
      state.dni.color = b.dataset.color;
      $$('.swatch').forEach((s) => s.setAttribute('aria-pressed', String(s === b)));
      $('#customColor').value = b.dataset.color;
      scheduleDniRedraw();
    }));
    $('#customColor').addEventListener('input', (e) => {
      state.dni.color = e.target.value;
      $$('.swatch').forEach((s) => s.setAttribute('aria-pressed', 'false'));
      scheduleDniRedraw();
    });
    $('#grayscale').addEventListener('change', (e) => {
      state.dni.grayscale = e.target.checked;
      buildDniBase();
      scheduleDniRedraw();
    });
    $('#downloadBtn').addEventListener('click', downloadDni);

    // 2. Message & link inspector + warning card
    $('#pasteBtn').addEventListener('click', pasteFromClipboard);
    $('#analyzeBtn').addEventListener('click', () => runLinkAnalysis(true));
    $('#clearBtn').addEventListener('click', clearLinkPanel);
    $$('.chip[data-sample]').forEach((b) => b.addEventListener('click', () => {
      $('#linkInput').value = t(b.dataset.sample);
      runLinkAnalysis(true);
    }));
    $('#cardBtn').addEventListener('click', onCardBuild);
    $('#cardShare').addEventListener('click', onCardShare);
    $('#cardDownload').addEventListener('click', onCardDownload);
    $('#cardCopy').addEventListener('click', onCardCopy);

    // 3. Photo spy report + metadata stripper
    $('#metaFile').addEventListener('change', (e) => {
      const input = e.currentTarget;
      const file = input.files && input.files[0];
      input.value = '';
      if (file) loadMetaFile(file);
    });
    $('#metaStrip').addEventListener('click', stripMetadata);
    $('#dniUseLast').addEventListener('click', () => { if (state.lastPhoto) loadDniFile(state.lastPhoto); });
    $('#metaUseLast').addEventListener('click', () => { if (state.lastPhoto) loadMetaFile(state.lastPhoto); });
    $('#redactUseLast').addEventListener('click', () => { if (state.lastPhoto) loadRedactFile(state.lastPhoto); });
    $('#metaDownload').addEventListener('click', () => {
      if (state.meta.clean) downloadBlob(state.meta.clean, `escudo-sin-metadatos-${Date.now()}.jpg`);
    });

    // 4. Encrypted secret stash
    $$('[data-mode]').forEach((b) => b.addEventListener('click', () => {
      state.stash.mode = b.dataset.mode;
      $('#stashOutput').value = '';
      updateStashLabels();
    }));
    $$('[data-format]').forEach((b) => b.addEventListener('click', () => {
      state.stash.format = b.dataset.format;
      updateStashLabels();
    }));
    $('#stashRun').addEventListener('click', runStash);
    $('#stashCopy').addEventListener('click', copyStashOutput);

    // 5. Password crack-time visualizer
    $('#crackInput').addEventListener('input', renderCrack);
    $('#crackGen').addEventListener('click', () => {
      $('#crackInput').value = generatePassword();
      renderCrack();
      logUsage('crack_check');
    });
    $('#crackClear').addEventListener('click', () => {
      $('#crackInput').value = '';
      renderCrack();
    });

    // 6. Sensitive info redactor
    $('#redactFile').addEventListener('change', (e) => {
      const input = e.currentTarget;
      const file = input.files && input.files[0];
      input.value = '';
      if (file) loadRedactFile(file);
    });
    $$('[data-rmode]').forEach((b) => b.addEventListener('click', () => {
      state.redact.mode = b.dataset.rmode;
      updateRedactLabels();
    }));
    const rc = $('#redactCanvas');
    const pointAt = (e) => {
      const r = rc.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (rc.width / r.width), y: (e.clientY - r.top) * (rc.height / r.height) };
    };
    rc.addEventListener('pointerdown', (e) => {
      if (!state.redact.original || state.redact.showOriginal) return;
      rc.setPointerCapture(e.pointerId);
      const p = pointAt(e);
      redactDrag = { start: p, cur: p };
    });
    rc.addEventListener('pointermove', (e) => {
      if (!redactDrag) return;
      redactDrag.cur = pointAt(e);
      drawRedact(redactDrag);
    });
    const endRedactDrag = (e) => {
      if (!redactDrag) return;
      const r = normRect(redactDrag.start, pointAt(e));
      redactDrag = null;
      if (r.w > 6 && r.h > 6) {
        state.redact.rects.push({ x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.w), h: Math.round(r.h), mode: state.redact.mode });
      }
      drawRedact();
    };
    rc.addEventListener('pointerup', endRedactDrag);
    rc.addEventListener('pointercancel', () => { redactDrag = null; drawRedact(); });
    $('#redactCompare').addEventListener('click', () => {
      state.redact.showOriginal = !state.redact.showOriginal;
      updateRedactLabels();
      drawRedact();
    });
    $('#redactUndo').addEventListener('click', () => {
      state.redact.rects.pop();
      drawRedact();
    });
    $('#redactClear').addEventListener('click', () => {
      state.redact.rects = [];
      drawRedact();
    });
    $('#redactDownload').addEventListener('click', downloadRedact);

    // 7. Privacy score
    $('#scoreRestart').addEventListener('click', restartQuiz);
    $('#clearAllBtn').addEventListener('click', clearEverything);
    $('#scoreShare').addEventListener('click', onScoreShare);
    $('#scoreDownload').addEventListener('click', onScoreDownload);
  }

  function init() {
    let savedTheme = null;
    let savedLang = null;
    try {
      savedTheme = localStorage.getItem('ep-theme');
      savedLang = localStorage.getItem('ep-lang');
    } catch (_) { /* storage may be blocked */ }

    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
    bindEvents();
    showTab('dni');
    applyLang(LANGS.includes(savedLang) ? savedLang : DEFAULT_LANG);

    // Offline support (only where service workers are allowed: https or localhost)
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      setupServiceWorker();
    }
  }

  /* =======================================================================
   * 14. OPTIONAL: ANONYMOUS USAGE COUNTER (SUPABASE) — MODULAR
   * -----------------------------------------------------------------------
   * Sends ONLY anonymous aggregate events: { tool_used, language, created_at }.
   * Never sends images, links, messages, passphrases, passwords, IP addresses
   * or identifiers. Leave both constants empty to stay 100% offline.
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
  const SUPABASE_URL = 'https://ulfpreulwbemamgrefqp.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVsZnByZXVsd2JlbWFtZ3JlZnFwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczMjA2NTksImV4cCI6MjExMjg5NjY1OX0.-1nk-0wFXORDE9uRiHpNOBPjX22S-jZi5aUTetdLJ6s';  // public anon key (safe in the browser)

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
})();
