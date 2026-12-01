import type { Locale } from './conversions';

// ──── UI Strings ────
export const UI = {
  // Header
  home: { en: 'Home', zh: '首页', ja: 'ホーム', ko: '홈', es: 'Inicio', pt: 'Início', fr: 'Accueil', de: 'Startseite', ru: 'Главная', ar: 'الرئيسية', hi: 'होम', it: 'Home' },
  bookmark: { en: 'Bookmark', zh: '收藏本站', ja: 'ブックマーク', ko: '즐겨찾기', es: 'Marcador', pt: 'Favorito', fr: 'Favoris', de: 'Lesezeichen', ru: 'Закладка', ar: 'إشارة مرجعية', hi: 'बुकमार्क', it: 'Segnalibro' },
  bookmarkTip: { en: 'Press Ctrl+D to bookmark this site', zh: '按 Ctrl+D 收藏本站', ja: 'Ctrl+D でブックマーク', ko: 'Ctrl+D로 즐겨찾기 추가', es: 'Presiona Ctrl+D para marcar', pt: 'Pressione Ctrl+D para favoritar', fr: 'Appuyez sur Ctrl+D pour ajouter aux favoris', de: 'Drücken Sie Ctrl+D für ein Lesezeichen', ru: 'Нажмите Ctrl+D для закладки', ar: 'اضغط Ctrl+D لإضافة إشارة مرجعية', hi: 'Ctrl+D दबाएं बुकमार्क करने के लिए', it: 'Premi Ctrl+D per aggiungere ai preferiti' },
  bookmarkTipMac: { en: 'Press ⌘+D to bookmark this site', zh: '按 ⌘+D 收藏本站', ja: '⌘+D でブックマーク', ko: '⌘+D로 즐겨찾기 추가', es: 'Presiona ⌘+D para marcar', pt: 'Pressione ⌘+D para favoritar', fr: 'Appuyez sur ⌘+D pour ajouter aux favoris', de: 'Drücken Sie ⌘+D für ein Lesezeichen', ru: 'Нажмите ⌘+D для закладки', ar: 'اضغط ⌘+D لإضافة إشارة مرجعية', hi: '⌘+D दबाएं बुकमार्क करने के लिए', it: 'Premi ⌘+D per aggiungere ai preferiti' },

  // Converter Tool
  enterValue: { en: 'Enter Value', zh: '输入数值', ja: '値を入力', ko: '값 입력', es: 'Ingresar valor', pt: 'Digite o valor', fr: 'Entrer la valeur', de: 'Wert eingeben', ru: 'Введите значение', ar: 'أدخل القيمة', hi: 'मान दर्ज करें', it: 'Inserisci valore' },
  from: { en: 'From', zh: '从', ja: '変換元', ko: '변환 전', es: 'De', pt: 'De', fr: 'De', de: 'Von', ru: 'Из', ar: 'من', hi: 'से', it: 'Da' },
  to: { en: 'To', zh: '到', ja: '変換先', ko: '변환 후', es: 'A', pt: 'Para', fr: 'Vers', de: 'Nach', ru: 'В', ar: 'إلى', hi: 'में', it: 'A' },
  result: { en: 'Result', zh: '换算结果', ja: '変換結果', ko: '변환 결과', es: 'Resultado', pt: 'Resultado', fr: 'Résultat', de: 'Ergebnis', ru: 'Результат', ar: 'النتيجة', hi: 'परिणाम', it: 'Risultato' },
  commonConversions: { en: 'Common Conversions', zh: '常用换算', ja: 'よく使う変換', ko: '자주 사용하는 변환', es: 'Conversiones comunes', pt: 'Conversões comuns', fr: 'Conversions courantes', de: 'Häufige Umrechnungen', ru: 'Частые преобразования', ar: 'تحويلات شائعة', hi: 'सामान्य रूपांतरण', it: 'Conversioni comuni' },
  moreConverters: { en: 'More Converters', zh: '更多换算器', ja: '他の変換ツール', ko: '더 많은 변환기', es: 'Más conversores', pt: 'Mais conversores', fr: 'Plus de convertisseurs', de: 'Weitere Umrechner', ru: 'Больше конвертеров', ar: 'المزيد من المحولات', hi: 'अधिक कनवर्टर', it: 'Più convertitori' },
  allConversions: { en: 'All Conversions', zh: '全部换算结果', ja: 'すべての変換結果', ko: '모든 변환 결과', es: 'Todas las conversiones', pt: 'Todas as conversões', fr: 'Toutes les conversions', de: 'Alle Umrechnungen', ru: 'Все преобразования', ar: 'جميع التحويلات', hi: 'सभी रूपांतरण', it: 'Tutte le conversioni' },
  loadingRates: { en: 'Loading live rates...', zh: '正在获取实时汇率...', ja: 'リアルタイムレート取得中...', ko: '실시간 환율 로딩 중...', es: 'Cargando tasas en vivo...', pt: 'Carregando taxas ao vivo...', fr: 'Chargement des taux en direct...', de: 'Laden der Live-Kurse...', ru: 'Загрузка курсов в реальном времени...', ar: 'جاري تحميل الأسعار المباشرة...', hi: 'लाइव दरें लोड हो रही हैं...', it: 'Caricamento tassi in tempo reale...' },
  liveRates: { en: 'Live rates', zh: '实时汇率', ja: 'リアルタイムレート', ko: '실시간 환율', es: 'Tasas en vivo', pt: 'Taxas ao vivo', fr: 'Taux en direct', de: 'Live-Kurse', ru: 'Курсы в реальном времени', ar: 'أسعار مباشرة', hi: 'लाइव दरें', it: 'Tassi in tempo reale' },
  fallbackRates: { en: 'Using approximate rates', zh: '使用近似汇率', ja: '近似レートを使用', ko: '근사 환율 사용', es: 'Usando tasas aproximadas', pt: 'Usando taxas aproximadas', fr: 'Utilisation de taux approximatifs', de: 'Verwendung ungefähre Kurse', ru: 'Использование приблизительных курсов', ar: 'استخدام أسعار تقريبية', hi: 'अनुमानित दरों का उपयोग', it: 'Utilizzo tassi approssimativi' },

  // Homepage
  pairs: { en: 'pairs', zh: '组换算', ja: '変換ペア', ko: '변환 쌍', es: 'pares', pt: 'pares', fr: 'paires', de: 'Paare', ru: 'пары', ar: 'أزواج', hi: 'जोड़े', it: 'coppie' },
  languages: { en: 'languages', zh: '种语言', ja: '言語', ko: '개 언어', es: 'idiomas', pt: 'idiomas', fr: 'langues', de: 'Sprachen', ru: 'языков', ar: 'لغات', hi: 'भाषाएं', it: 'lingue' },
  instant: { en: 'Instant', zh: '即时计算', ja: '即時計算', ko: '즉시 계산', es: 'Instantáneo', pt: 'Instantâneo', fr: 'Instantané', de: 'Sofort', ru: 'Мгновенно', ar: 'فوري', hi: 'तत्काल', it: 'Istantaneo' },
  howToUse: { en: 'How to Use', zh: '如何使用', ja: '使い方', ko: '사용 방법', es: 'Cómo usar', pt: 'Como usar', fr: 'Comment utiliser', de: 'Verwendung', ru: 'Как использовать', ar: 'كيف تستخدم', hi: 'कैसे उपयोग करें', it: 'Come usare' },
  pickCategory: { en: 'Pick a Category', zh: '选择类别', ja: 'カテゴリを選択', ko: '카테고리 선택', es: 'Elegir categoría', pt: 'Escolher categoria', fr: 'Choisir une catégorie', de: 'Kategorie wählen', ru: 'Выберите категорию', ar: 'اختر فئة', hi: 'श्रेणी चुनें', it: 'Scegli categoria' },
  enterValueDesc: { en: 'Type a number, get instant results', zh: '输入数字，即时获得换算结果', ja: '数字を入力すると即座に変換結果が表示', ko: '숫자를 입력하면 즉시 변환 결과 표시', es: 'Escribe un número, obtén resultados instantáneos', pt: 'Digite um número, obtenha resultados instantâneos', fr: 'Tapez un nombre, obtenez des résultats instantanés', de: 'Zahl eingeben, sofortige Ergebnisse', ru: 'Введите число, получите мгновенный результат', ar: 'أدخل رقماً، واحصل على نتائج فورية', hi: 'संख्या दर्ज करें, तत्काल परिणाम प्राप्त करें', it: 'Inserisci un numero, ottieni risultati istantanei' },
  swapUnits: { en: 'Swap Units', zh: '自由切换单位', ja: '単位を切り替え', ko: '단위 전환', es: 'Cambiar unidades', pt: 'Trocar unidades', fr: 'Changer les unités', de: 'Einheiten tauschen', ru: 'Поменять единицы', ar: 'تبديل الوحدات', hi: 'इकाइयां बदलें', it: 'Cambia unità' },
  swapUnitsDesc: { en: 'Switch between any units instantly', zh: '下拉菜单切换任意单位', ja: 'ドロップダウンで任意の単位に切替', ko: '드롭다운으로 모든 단위 전환', es: 'Cambia entre cualquier unidad al instante', pt: 'Alterne entre quaisquer unidades instantaneamente', fr: 'Basculez entre toutes les unités instantanément', de: 'Sofort zwischen allen Einheiten wechseln', ru: 'Мгновенное переключение между единицами', ar: 'التبديل بين أي وحدات فوراً', hi: 'किसी भी इकाई के बीच तुरंत स्विच करें', it: 'Passa istantaneamente tra le unità' },

  // Breadcrumb
  onlineConverter: { en: 'Online Converter', zh: '在线换算器', ja: 'オンライン変換', ko: '온라인 변환기', es: 'Conversor en línea', pt: 'Conversor online', fr: 'Convertisseur en ligne', de: 'Online-Umrechner', ru: 'Онлайн-конвертер', ar: 'محول عبر الإنترنت', hi: 'ऑनलाइन कनवर्टर', it: 'Convertitore online' },
  more: { en: 'More', zh: '更多', ja: 'もっと', ko: '더 많은', es: 'Más', pt: 'Mais', fr: 'Plus', de: 'Mehr', ru: 'Ещё', ar: 'المزيد', hi: 'और', it: 'Altro' },
  conversions: { en: 'Conversions', zh: '换算', ja: '変換', ko: '변환', es: 'Conversiones', pt: 'Conversões', fr: 'Conversions', de: 'Umrechnungen', ru: 'Преобразования', ar: 'تحويلات', hi: 'रूपांतरण', it: 'Conversioni' },

  // Footer
  alsoTry: { en: 'Also try:', zh: '试试这些：', ja: 'こちらも：', ko: '이것도 시도:', es: 'Prueba también:', pt: 'Experimente também:', fr: 'Essayez aussi :', de: 'Probieren Sie auch:', ru: 'Попробуйте также:', ar: 'جرب أيضاً:', hi: 'यह भी आज़माएं:', it: 'Prova anche:' },

  // Share & Growth Features
  copyResult: { en: 'Copy Result', zh: '复制结果', ja: '結果をコピー', ko: '결과 복사', es: 'Copiar resultado', pt: 'Copiar resultado', fr: 'Copier le résultat', de: 'Ergebnis kopieren', ru: 'Копировать результат', ar: 'نسخ النتيجة', hi: 'परिणाम कॉपी करें', it: 'Copia risultato' },
  shareLink: { en: 'Share Link', zh: '分享链接', ja: 'リンクを共有', ko: '링크 공유', es: 'Compartir enlace', pt: 'Compartilhar link', fr: 'Partager le lien', de: 'Link teilen', ru: 'Поделиться ссылкой', ar: 'مشاركة الرابط', hi: 'लिंक साझा करें', it: 'Condividi link' },
  copied: { en: 'Copied!', zh: '已复制！', ja: 'コピーしました！', ko: '복사됨!', es: '¡Copiado!', pt: 'Copiado!', fr: 'Copié !', de: 'Kopiert!', ru: 'Скопировано!', ar: 'تم النسخ!', hi: 'कॉपी हो गया!', it: 'Copiato!' },
  relatedConversions: { en: 'Related Conversions', zh: '相关换算', ja: '関連変換', ko: '관련 변환', es: 'Conversiones relacionadas', pt: 'Conversões relacionadas', fr: 'Conversions associées', de: 'Verwandte Umrechnungen', ru: 'Связанные преобразования', ar: 'تحويلات ذات صلة', hi: 'संबंधित रूपांतरण', it: 'Conversioni correlate' },
  popularIn: { en: 'Popular in', zh: '热门换算', ja: '人気の変換', ko: '인기 변환', es: 'Popular en', pt: 'Popular em', fr: 'Populaire dans', de: 'Beliebt in', ru: 'Популярные в', ar: 'شائع في', hi: 'लोकप्रिय', it: 'Popolare in' },
  embedWidget: { en: 'Embed Widget', zh: '嵌入小组件', ja: 'ウィジェット埋め込み', ko: '위젯 임베드', es: 'Insertar widget', pt: 'Incorporar widget', fr: 'Intégrer le widget', de: 'Widget einbetten', ru: 'Встроить виджет', ar: 'تضمين الأداة', hi: 'विजेट एम्बेड करें', it: 'Incorpora widget' },
  embedCode: { en: 'Embed Code', zh: '嵌入代码', ja: '埋め込みコード', ko: '임베드 코드', es: 'Código de inserción', pt: 'Código de incorporação', fr: 'Code d\'intégration', de: 'Einbettungscode', ru: 'Код встраивания', ar: 'رمز التضمين', hi: 'एम्बेड कोड', it: 'Codice di incorporamento' },
  copyCode: { en: 'Copy Code', zh: '复制代码', ja: 'コードをコピー', ko: '코드 복사', es: 'Copiar código', pt: 'Copiar código', fr: 'Copier le code', de: 'Code kopieren', ru: 'Копировать код', ar: 'نسخ الرمز', hi: 'कोड कॉपी करें', it: 'Copia codice' },
  installApp: { en: 'Install App', zh: '安装应用', ja: 'アプリをインストール', ko: '앱 설치', es: 'Instalar app', pt: 'Instalar app', fr: 'Installer l\'app', de: 'App installieren', ru: 'Установить приложение', ar: 'تثبيت التطبيق', hi: 'ऐप इंस्टॉल करें', it: 'Installa app' },
  offlineReady: { en: 'Works Offline', zh: '支持离线', ja: 'オフライン対応', ko: '오프라인 지원', es: 'Funciona sin conexión', pt: 'Funciona offline', fr: 'Fonctionne hors ligne', de: 'Offline verfügbar', ru: 'Работает офлайн', ar: 'يعمل بدون اتصال', hi: 'ऑफलाइन काम करता है', it: 'Funziona offline' },

  // FAQ Section
  faqTitle: { en: 'Frequently Asked Questions', zh: '常见问题', ja: 'よくある質問', ko: '자주 묻는 질문', es: 'Preguntas frecuentes', pt: 'Perguntas frequentes', fr: 'Questions fréquentes', de: 'Häufig gestellte Fragen', ru: 'Часто задаваемые вопросы', ar: 'الأسئلة الشائعة', hi: 'अक्सर पूछे जाने वाले प्रश्न', it: 'Domande frequenti' },
  conversionTable: { en: 'Conversion Table', zh: '换算表', ja: '換算表', ko: '변환표', es: 'Tabla de conversión', pt: 'Tabela de conversão', fr: 'Table de conversion', de: 'Umrechnungstabelle', ru: 'Таблица преобразований', ar: 'جدول التحويل', hi: 'रूपांतरण सारणी', it: 'Tabella di conversione' },
  formulaSection: { en: 'Conversion Formula', zh: '换算公式', ja: '変換公式', ko: '변환 공식', es: 'Fórmula de conversión', pt: 'Fórmula de conversão', fr: 'Formule de conversion', de: 'Umrechnungsformel', ru: 'Формула преобразования', ar: 'صيغة التحويل', hi: 'रूपांतरण सूत्र', it: 'Formula di conversione' },
  quickAnswer: { en: 'Quick Answer', zh: '快速答案', ja: 'クイック回答', ko: '빠른 답변', es: 'Respuesta rápida', pt: 'Resposta rápida', fr: 'Réponse rapide', de: 'Schnellantwort', ru: 'Быстрый ответ', ar: 'إجابة سريعة', hi: 'त्वरित उत्तर', it: 'Risposta rapida' },
  shareThisTool: { en: 'Share This Tool', zh: '分享此工具', ja: 'このツールを共有', ko: '이 도구 공유', es: 'Compartir esta herramienta', pt: 'Compartilhar esta ferramenta', fr: 'Partager cet outil', de: 'Dieses Tool teilen', ru: 'Поделиться инструментом', ar: 'مشاركة هذه الأداة', hi: 'इस टूल को साझा करें', it: 'Condividi questo strumento' },
} as const;

// ──── Helper Functions ────

/** Get UI string by key and locale */
export function t(key: keyof typeof UI, locale: Locale): string {
  return UI[key][locale] || UI[key].en;
}

/** Format number according to locale */
export function formatNumber(value: number, locale: Locale, options?: Intl.NumberFormatOptions): string {
  const localeMap: Record<Locale, string> = {
    en: 'en-US', zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR', es: 'es-ES', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE', ru: 'ru-RU', ar: 'ar-SA', hi: 'hi-IN', it: 'it-IT',
  };
  return new Intl.NumberFormat(localeMap[locale], options).format(value);
}

/** Format number for display in converter (smart decimal) */
export function formatResult(value: number, locale: Locale): string {
  if (Math.abs(value) < 0.000001 && value !== 0) {
    return value.toExponential(6);
  }
  if (Math.abs(value) >= 1e6) {
    return value.toExponential(6);
  }
  return formatNumber(value, locale, { maximumFractionDigits: 10 });
}
