// ============================================================
// Unit Converter — 9 Categories, 50+ Units, ~480 Conversion Pairs
// THE single source of truth for all unit conversion pages
// ============================================================

/* ──── Locale type ──── */
export type Locale = 'en' | 'zh' | 'ja' | 'ko' | 'es' | 'pt' | 'fr' | 'de' | 'ru' | 'ar' | 'hi' | 'it';

export const LOCALES: Locale[] = ['en', 'zh', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'ru', 'ar', 'hi', 'it'];

/* ──── Unit Definition ──── */
export interface UnitDef {
  key: string;
  name: Record<Locale, string>;
  symbol: string;
  system: 'metric' | 'imperial' | 'other';
}

/* ──── Conversion Category ──── */
export interface ConversionCategory {
  key: string;
  name: Record<Locale, string>;
  icon: string;          // emoji icon
  baseUnit: string;      // key of base unit for internal calculation
  units: UnitDef[];
}

/* ──── Conversion Pair (for URL slugs) ──── */
export interface ConversionPair {
  slug: string;           // 'cm-to-inch'
  from: UnitDef;
  to: UnitDef;
  categoryKey: string;
  categoryName: Record<Locale, string>;
  formula: string;        // e.g. '× 0.393701'
  formulaReverse: string; // e.g. '× 2.54'
}

// ──── ALL CATEGORIES ────

export const CATEGORIES: ConversionCategory[] = [
  {
    key: 'length',
    name: { en: 'Length', zh: '长度', ja: '長さ', ko: '길이', es: 'Longitud', pt: 'Comprimento', fr:'Longueur', de:'Länge', ru:'Длина', ar:'الطول', hi:'लंबाई', it:'Lunghezza' },
    icon: '📏',
    baseUnit: 'm',
    units: [
      { key: 'mm',     name: { en:'Millimeter', zh:'毫米', ja:'ミリメートル', ko:'밀리미터', es:'Milímetro', pt:'Milímetro', fr:'Millimètre', de:'Millimeter', ru:'Миллиметр', ar:'مليمتر', hi:'मिलीमीटर', it:'Millimetro' }, symbol:'mm', system:'metric' },
      { key: 'cm',     name: { en:'Centimeter', zh:'厘米', ja:'センチメートル', ko:'센티미터', es:'Centímetro', pt:'Centímetro', fr:'Centimètre', de:'Zentimeter', ru:'Сантиметр', ar:'سنتيمتر', hi:'सेंटीमीटर', it:'Centimetro' }, symbol:'cm', system:'metric' },
      { key: 'm',      name: { en:'Meter', zh:'米', ja:'メートル', ko:'미터', es:'Metro', pt:'Metro', fr:'Mètre', de:'Meter', ru:'Метр', ar:'متر', hi:'मीटर', it:'Metro' }, symbol:'m', system:'metric' },
      { key: 'km',     name: { en:'Kilometer', zh:'千米', ja:'キロメートル', ko:'킬로미터', es:'Kilómetro', pt:'Quilômetro', fr:'Kilomètre', de:'Kilometer', ru:'Километр', ar:'كيلومتر', hi:'किलोमीटर', it:'Chilometro' }, symbol:'km', system:'metric' },
      { key: 'inch',   name: { en:'Inch', zh:'英寸', ja:'インチ', ko:'인치', es:'Pulgada', pt:'Polegada', fr:'Pouce', de:'Zoll', ru:'Дюйм', ar:'بوصة', hi:'इंच', it:'Pollice' }, symbol:'in', system:'imperial' },
      { key: 'foot',   name: { en:'Foot', zh:'英尺', ja:'フィート', ko:'피트', es:'Pie', pt:'Pé', fr:'Pied', de:'Fuß', ru:'Фут', ar:'قدم', hi:'फुट', it:'Piede' }, symbol:'ft', system:'imperial' },
      { key: 'yard',   name: { en:'Yard', zh:'码', ja:'ヤード', ko:'야드', es:'Yarda', pt:'Jarda', fr:'Yard', de:'Yard', ru:'Ярд', ar:'ياردة', hi:'यार्ड', it:'Iarda' }, symbol:'yd', system:'imperial' },
      { key: 'mile',   name: { en:'Mile', zh:'英里', ja:'マイル', ko:'마일', es:'Milla', pt:'Milha', fr:'Mille', de:'Meile', ru:'Миля', ar:'ميل', hi:'मील', it:'Miglio' }, symbol:'mi', system:'imperial' },
    ]
  },
  {
    key: 'weight',
    name: { en: 'Weight', zh: '重量', ja: '重さ', ko: '무게', es: 'Peso', pt: 'Peso', fr:'Poids', de:'Gewicht', ru:'Вес', ar:'الوزن', hi:'वजन', it:'Peso' },
    icon: '⚖️',
    baseUnit: 'kg',
    units: [
      { key: 'mg',     name: { en:'Milligram', zh:'毫克', ja:'ミリグラム', ko:'밀리그램', es:'Miligramo', pt:'Miligrama', fr:'Milligramme', de:'Milligramm', ru:'Миллиграмм', ar:'ملليغرام', hi:'मिलीग्राम', it:'Milligrammo' }, symbol:'mg', system:'metric' },
      { key: 'g',      name: { en:'Gram', zh:'克', ja:'グラム', ko:'그램', es:'Gramo', pt:'Grama', fr:'Gramme', de:'Gramm', ru:'Грамм', ar:'غرام', hi:'ग्राम', it:'Grammo' }, symbol:'g', system:'metric' },
      { key: 'kg',     name: { en:'Kilogram', zh:'千克', ja:'キログラム', ko:'킬로그램', es:'Kilogramo', pt:'Quilograma', fr:'Kilogramme', de:'Kilogramm', ru:'Килограмм', ar:'كيلوغرام', hi:'किलोग्राम', it:'Chilogrammo' }, symbol:'kg', system:'metric' },
      { key: 'ton',    name: { en:'Metric Ton', zh:'吨', ja:'トン', ko:'톤', es:'Tonelada', pt:'Tonelada', fr:'Tonne métrique', de:'Tonne', ru:'Тонна', ar:'طن متري', hi:'मेट्रिक टन', it:'Tonnellata metrica' }, symbol:'t', system:'metric' },
      { key: 'oz',     name: { en:'Ounce', zh:'盎司', ja:'オンス', ko:'온스', es:'Onza', pt:'Onça', fr:'Once', de:'Unze', ru:'Унция', ar:'أونصة', hi:'औंस', it:'Oncia' }, symbol:'oz', system:'imperial' },
      { key: 'lb',     name: { en:'Pound', zh:'磅', ja:'ポンド', ko:'파운드', es:'Libra', pt:'Libra', fr:'Livre', de:'Pfund', ru:'Фунт', ar:'رطل', hi:'पाउंड', it:'Libbra' }, symbol:'lb', system:'imperial' },
    ]
  },
  {
    key: 'temperature',
    name: { en: 'Temperature', zh: '温度', ja: '温度', ko: '온도', es: 'Temperatura', pt: 'Temperatura', fr:'Température', de:'Temperatur', ru:'Температура', ar:'درجة الحرارة', hi:'तापमान', it:'Temperatura' },
    icon: '🌡️',
    baseUnit: 'celsius',
    units: [
      { key: 'celsius',    name: { en:'Celsius', zh:'摄氏度', ja:'摂氏', ko:'섭씨', es:'Celsius', pt:'Celsius', fr:'Celsius', de:'Celsius', ru:'Цельсий', ar:'سلسيوس', hi:'सेल्सियस', it:'Celsius' }, symbol:'°C', system:'metric' },
      { key: 'fahrenheit', name: { en:'Fahrenheit', zh:'华氏度', ja:'華氏', ko:'화씨', es:'Fahrenheit', pt:'Fahrenheit', fr:'Fahrenheit', de:'Fahrenheit', ru:'Фаренгейт', ar:'فارنهايت', hi:'फ़ारेनहाइट', it:'Fahrenheit' }, symbol:'°F', system:'imperial' },
      { key: 'kelvin',     name: { en:'Kelvin', zh:'开尔文', ja:'ケルビン', ko:'켈빈', es:'Kelvin', pt:'Kelvin', fr:'Kelvin', de:'Kelvin', ru:'Кельвин', ar:'كلفن', hi:'केल्विन', it:'Kelvin' }, symbol:'K', system:'metric' },
    ]
  },
  {
    key: 'area',
    name: { en: 'Area', zh: '面积', ja: '面積', ko: '면적', es: 'Área', pt: 'Área', fr:'Superficie', de:'Fläche', ru:'Площадь', ar:'المساحة', hi:'क्षेत्रफल', it:'Area' },
    icon: '📐',
    baseUnit: 'sqm',
    units: [
      { key: 'sqmm',   name: { en:'Sq Millimeter', zh:'平方毫米', ja:'平方ミリメートル', ko:'제곱밀리미터', es:'Milímetro cuadrado', pt:'Milímetro quadrado', fr:'Millimètre carré', de:'Quadratmillimeter', ru:'Квадратный миллиметр', ar:'مليمتر مربع', hi:'वर्ग मिलीमीटर', it:'Millimetro quadrato' }, symbol:'mm²', system:'metric' },
      { key: 'sqcm',   name: { en:'Sq Centimeter', zh:'平方厘米', ja:'平方センチメートル', ko:'제곱센티미터', es:'Centímetro cuadrado', pt:'Centímetro quadrado', fr:'Centimètre carré', de:'Quadratzentimeter', ru:'Квадратный сантиметр', ar:'سنتيمتر مربع', hi:'वर्ग सेंटीमीटर', it:'Centimetro quadrato' }, symbol:'cm²', system:'metric' },
      { key: 'sqm',    name: { en:'Sq Meter', zh:'平方米', ja:'平方メートル', ko:'제곱미터', es:'Metro cuadrado', pt:'Metro quadrado', fr:'Mètre carré', de:'Quadratmeter', ru:'Квадратный метр', ar:'متر مربع', hi:'वर्ग मीटर', it:'Metro quadrato' }, symbol:'m²', system:'metric' },
      { key: 'sqkm',   name: { en:'Sq Kilometer', zh:'平方公里', ja:'平方キロメートル', ko:'제곱킬로미터', es:'Kilómetro cuadrado', pt:'Quilômetro quadrado', fr:'Kilomètre carré', de:'Quadratkilometer', ru:'Квадратный километр', ar:'كيلومتر مربع', hi:'वर्ग किलोमीटर', it:'Chilometro quadrato' }, symbol:'km²', system:'metric' },
      { key: 'sqinch', name: { en:'Sq Inch', zh:'平方英寸', ja:'平方インチ', ko:'제곱인치', es:'Pulgada cuadrada', pt:'Polegada quadrada', fr:'Pouce carré', de:'Quadratzoll', ru:'Квадратный дюйм', ar:'بوصة مربعة', hi:'वर्ग इंच', it:'Pollice quadrato' }, symbol:'in²', system:'imperial' },
      { key: 'sqft',   name: { en:'Sq Foot', zh:'平方英尺', ja:'平方フィート', ko:'제곱피트', es:'Pie cuadrado', pt:'Pé quadrado', fr:'Pied carré', de:'Quadratfuß', ru:'Квадратный фут', ar:'قدم مربعة', hi:'वर्ग फुट', it:'Piede quadrato' }, symbol:'ft²', system:'imperial' },
      { key: 'sqyard', name: { en:'Sq Yard', zh:'平方码', ja:'平方ヤード', ko:'제곱야드', es:'Yarda cuadrada', pt:'Jarda quadrada', fr:'Yard carré', de:'Quadratyard', ru:'Квадратный ярд', ar:'ياردة مربعة', hi:'वर्ग यार्ड', it:'Iarda quadrata' }, symbol:'yd²', system:'imperial' },
      { key: 'acre',   name: { en:'Acre', zh:'英亩', ja:'エーカー', ko:'에이커', es:'Acre', pt:'Acre', fr:'Acre', de:'Acre', ru:'Акр', ar:'فدان', hi:'एकड़', it:'Acro' }, symbol:'ac', system:'imperial' },
      { key: 'hectare',name: { en:'Hectare', zh:'公顷', ja:'ヘクタール', ko:'헥타르', es:'Hectárea', pt:'Hectare', fr:'Hectare', de:'Hektar', ru:'Гектар', ar:'هكتار', hi:'हेक्टेयर', it:'Ettaro' }, symbol:'ha', system:'metric' },
    ]
  },
  {
    key: 'volume',
    name: { en: 'Volume', zh: '体积/容量', ja: '体積', ko: '부피', es: 'Volumen', pt: 'Volume', fr:'Volume', de:'Volumen', ru:'Объём', ar:'الحجم', hi:'आयतन', it:'Volume' },
    icon: '🧪',
    baseUnit: 'l',
    units: [
      { key: 'ml',      name: { en:'Milliliter', zh:'毫升', ja:'ミリリットル', ko:'밀리리터', es:'Mililitro', pt:'Mililitro', fr:'Millilitre', de:'Milliliter', ru:'Миллилитр', ar:'ملليلتر', hi:'मिलीलीटर', it:'Millilitro' }, symbol:'mL', system:'metric' },
      { key: 'cl',      name: { en:'Centiliter', zh:'厘升', ja:'センチリットル', ko:'센티리터', es:'Centilitro', pt:'Centilitro', fr:'Centilitre', de:'Zentiliter', ru:'Сантилитр', ar:'سنتيلتر', hi:'सेंटीलीटर', it:'Centilitro' }, symbol:'cL', system:'metric' },
      { key: 'l',       name: { en:'Liter', zh:'升', ja:'リットル', ko:'리터', es:'Litro', pt:'Litro', fr:'Litre', de:'Liter', ru:'Литр', ar:'لتر', hi:'लीटर', it:'Litro' }, symbol:'L', system:'metric' },
      { key: 'cubic_m', name: { en:'Cubic Meter', zh:'立方米', ja:'立方メートル', ko:'세제곱미터', es:'m³', pt:'m³', fr:'Mètre cube', de:'Kubikmeter', ru:'Кубический метр', ar:'متر مكعب', hi:'घन मीटर', it:'Metro cubo' }, symbol:'m³', system:'metric' },
      { key: 'tsp',     name: { en:'Teaspoon', zh:'茶匙', ja:'小さじ', ko:'티스푼', es:'Cucharadita', pt:'Colher de chá', fr:'Cuillère à café', de:'Teelöffel', ru:'Чайная ложка', ar:'ملعقة صغيرة', hi:'चाय का चम्मच', it:'Cucchiaino' }, symbol:'tsp', system:'imperial' },
      { key: 'tbsp',    name: { en:'Tablespoon', zh:'汤匙', ja:'大さじ', ko:'테이블스푼', es:'Cucharada', pt:'Colher de sopa', fr:'Cuillère à soupe', de:'Esslöffel', ru:'Столовая ложка', ar:'ملعقة كبيرة', hi:'बड़ा चम्मच', it:'Cucchiaio' }, symbol:'tbsp', system:'imperial' },
      { key: 'cup',     name: { en:'Cup', zh:'杯', ja:'カップ', ko:'컵', es:'Taza', pt:'Xícara', fr:'Tasse', de:'Tasse', ru:'Чашка', ar:'كوب', hi:'कप', it:'Tazza' }, symbol:'cup', system:'imperial' },
      { key: 'fl_oz',   name: { en:'Fluid Ounce', zh:'液盎司', ja:'液量オンス', ko:'액량온스', es:'Onza líquida', pt:'Onça fluida', fr:'Once liquide', de:'Flüssigkeitsunze', ru:'Жидкая унция', ar:'أونصة سائلة', hi:'तरल औंस', it:'Oncia fluida' }, symbol:'fl oz', system:'imperial' },
      { key: 'pint',    name: { en:'Pint', zh:'品脱', ja:'パイント', ko:'파인트', es:'Pinta', pt:'Pint', fr:'Pinte', de:'Pint', ru:'Пинта', ar:'باينت', hi:'पाइंट', it:'Pinta' }, symbol:'pt', system:'imperial' },
      { key: 'quart',   name: { en:'Quart', zh:'夸脱', ja:'クォート', ko:'쿼트', es:'Cuarto', pt:'Quarto', fr:'Quart', de:'Quart', ru:'Кварта', ar:'كوارت', hi:'क्वार्ट', it:'Quarto' }, symbol:'qt', system:'imperial' },
      { key: 'gallon',  name: { en:'Gallon', zh:'加仑', ja:'ガロン', ko:'갤런', es:'Galón', pt:'Galão', fr:'Gallon', de:'Gallone', ru:'Галлон', ar:'جالون', hi:'गैलन', it:'Gallone' }, symbol:'gal', system:'imperial' },
    ]
  },
  {
    key: 'speed',
    name: { en: 'Speed', zh: '速度', ja: '速度', ko: '속도', es: 'Velocidad', pt: 'Velocidade', fr:'Vitesse', de:'Geschwindigkeit', ru:'Скорость', ar:'السرعة', hi:'गति', it:'Velocità' },
    icon: '🚀',
    baseUnit: 'mps',
    units: [
      { key: 'mps',   name: { en:'Meter/sec', zh:'米/秒', ja:'メートル毎秒', ko:'미터/초', es:'Metro por segundo', pt:'Metro por segundo', fr:'Mètre/seconde', de:'Meter/Sekunde', ru:'Метр/секунду', ar:'متر/ثانية', hi:'मीटर/सेकंड', it:'Metro/secondo' }, symbol:'m/s', system:'metric' },
      { key: 'kmh',   name: { en:'Km/hour', zh:'千米/小时', ja:'キロ毎時', ko:'km/h', es:'Kilómetro por hora', pt:'Quilômetro por hora', fr:'Km/heure', de:'km/h', ru:'км/ч', ar:'كم/ساعة', hi:'किमी/घंटा', it:'Km/ora' }, symbol:'km/h', system:'metric' },
      { key: 'mph',   name: { en:'Mile/hour', zh:'英里/小时', ja:'マイル毎時', ko:'마일/시', es:'Milla por hora', pt:'Milha por hora', fr:'Mille/heure', de:'Meile/Stunde', ru:'Миля/час', ar:'ميل/ساعة', hi:'मील/घंटा', it:'Miglio/ora' }, symbol:'mph', system:'imperial' },
      { key: 'knot',  name: { en:'Knot', zh:'节', ja:'ノット', ko:'노트', es:'Nudo', pt:'Nó', fr:'Nœud', de:'Knoten', ru:'Узел', ar:'عقدة', hi:'नॉट', it:'Nodo' }, symbol:'kn', system:'other' },
      { key: 'mach',  name: { en:'Mach', zh:'马赫', ja:'マッハ', ko:'마하', es:'Mach', pt:'Mach', fr:'Mach', de:'Mach', ru:'Мах', ar:'ماخ', hi:'मैक', it:'Mach' }, symbol:'M', system:'other' },
    ]
  },
  {
    key: 'data',
    name: { en: 'Data Storage', zh: '数据存储', ja: 'データ容量', ko: '데이터 저장', es: 'Almacenamiento', pt: 'Armazenamento', fr:'Stockage de données', de:'Datenspeicher', ru:'Хранение данных', ar:'تخزين البيانات', hi:'डेटा संग्रहण', it:'Archiviazione dati' },
    icon: '💾',
    baseUnit: 'byte',
    units: [
      { key: 'bit',  name: { en:'Bit', zh:'位', ja:'ビット', ko:'비트', es:'Bit', pt:'Bit', fr:'Bit', de:'Bit', ru:'Бит', ar:'بت', hi:'बिट', it:'Bit' }, symbol:'b', system:'other' },
      { key: 'byte', name: { en:'Byte', zh:'字节', ja:'バイト', ko:'바이트', es:'Byte', pt:'Byte', fr:'Octet', de:'Byte', ru:'Байт', ar:'بايت', hi:'बाइट', it:'Byte' }, symbol:'B', system:'other' },
      { key: 'kb',   name: { en:'Kilobyte', zh:'千字节', ja:'キロバイト', ko:'킬로바이트', es:'Kilobyte', pt:'Kilobyte', fr:'Kilooctet', de:'Kilobyte', ru:'Килобайт', ar:'كيلوبايت', hi:'किलोबाइट', it:'Kilobyte' }, symbol:'KB', system:'other' },
      { key: 'mb',   name: { en:'Megabyte', zh:'兆字节', ja:'メガバイト', ko:'메가바이트', es:'Megabyte', pt:'Megabyte', fr:'Mégaoctet', de:'Megabyte', ru:'Мегабайт', ar:'ميغابايت', hi:'मेगाबाइट', it:'Megabyte' }, symbol:'MB', system:'other' },
      { key: 'gb',   name: { en:'Gigabyte', zh:'吉字节', ja:'ギガバイト', ko:'기가바이트', es:'Gigabyte', pt:'Gigabyte', fr:'Gigaoctet', de:'Gigabyte', ru:'Гигабайт', ar:'غيغابايت', hi:'गीगाबाइट', it:'Gigabyte' }, symbol:'GB', system:'other' },
      { key: 'tb',   name: { en:'Terabyte', zh:'太字节', ja:'テラバイト', ko:'테라바이트', es:'Terabyte', pt:'Terabyte', fr:'Téraoctet', de:'Terabyte', ru:'Терабайт', ar:'تيرابايت', hi:'टेराबाइट', it:'Terabyte' }, symbol:'TB', system:'other' },
      { key: 'pb',   name: { en:'Petabyte', zh:'拍字节', ja:'ペタバイト', ko:'페타바이트', es:'Petabyte', pt:'Petabyte', fr:'Pétaoctet', de:'Petabyte', ru:'Петабайт', ar:'بيتابايت', hi:'पेटाबाइट', it:'Petabyte' }, symbol:'PB', system:'other' },
    ]
  },
  {
    key: 'time',
    name: { en: 'Time', zh: '时间', ja: '時間', ko: '시간', es: 'Tiempo', pt: 'Tempo', fr:'Temps', de:'Zeit', ru:'Время', ar:'الوقت', hi:'समय', it:'Tempo' },
    icon: '⏱️',
    baseUnit: 'second',
    units: [
      { key: 'ms',      name: { en:'Millisecond', zh:'毫秒', ja:'ミリ秒', ko:'밀리초', es:'Milisegundo', pt:'Milissegundo', fr:'Milliseconde', de:'Millisekunde', ru:'Миллисекунда', ar:'ميلي ثانية', hi:'मिलीसेकंड', it:'Millisecondo' }, symbol:'ms', system:'metric' },
      { key: 'second',  name: { en:'Second', zh:'秒', ja:'秒', ko:'초', es:'Segundo', pt:'Segundo', fr:'Seconde', de:'Sekunde', ru:'Секунда', ar:'ثانية', hi:'सेकंड', it:'Secondo' }, symbol:'s', system:'metric' },
      { key: 'minute',  name: { en:'Minute', zh:'分', ja:'分', ko:'분', es:'Minuto', pt:'Minuto', fr:'Minute', de:'Minute', ru:'Минута', ar:'دقيقة', hi:'मिनट', it:'Minuto' }, symbol:'min', system:'other' },
      { key: 'hour',    name: { en:'Hour', zh:'时', ja:'時', ko:'시간', es:'Hora', pt:'Hora', fr:'Heure', de:'Stunde', ru:'Час', ar:'ساعة', hi:'घंटा', it:'Ora' }, symbol:'h', system:'other' },
      { key: 'day',     name: { en:'Day', zh:'天', ja:'日', ko:'일', es:'Día', pt:'Dia', fr:'Jour', de:'Tag', ru:'День', ar:'يوم', hi:'दिन', it:'Giorno' }, symbol:'d', system:'other' },
      { key: 'week',    name: { en:'Week', zh:'周', ja:'週間', ko:'주', es:'Semana', pt:'Semana', fr:'Semaine', de:'Woche', ru:'Неделя', ar:'أسبوع', hi:'सप्ताह', it:'Settimana' }, symbol:'wk', system:'other' },
      { key: 'month',   name: { en:'Month', zh:'月', ja:'月', ko:'개월', es:'Mes', pt:'Mês', fr:'Mois', de:'Monat', ru:'Месяц', ar:'شهر', hi:'महीना', it:'Mese' }, symbol:'mo', system:'other' },
      { key: 'year',    name: { en:'Year', zh:'年', ja:'年', ko:'년', es:'Año', pt:'Ano', fr:'Année', de:'Jahr', ru:'Год', ar:'سنة', hi:'वर्ष', it:'Anno' }, symbol:'yr', system:'other' },
    ]
  },
  {
    key: 'currency',
    name: { en: 'Currency', zh: '货币', ja: '通貨', ko: '통화', es: 'Moneda', pt: 'Moeda', fr:'Devise', de:'Währung', ru:'Валюта', ar:'العملة', hi:'मुद्रा', it:'Valuta' },
    icon: '💵',
    baseUnit: 'usd',
    units: [
      { key: 'usd', name: { en:'US Dollar', zh:'美元', ja:'米ドル', ko:'미국 달러', es:'Dólar EE.UU.', pt:'Dólar EUA', fr:'Dollar américain', de:'US-Dollar', ru:'Доллар США', ar:'دولار أمريكي', hi:'अमेरिकी डॉलर', it:'Dollaro USA' }, symbol:'$', system:'other' },
      { key: 'eur', name: { en:'Euro', zh:'欧元', ja:'ユーロ', ko:'유로', es:'Euro', pt:'Euro', fr:'Euro', de:'Euro', ru:'Евро', ar:'يورو', hi:'यूरो', it:'Euro' }, symbol:'€', system:'other' },
      { key: 'gbp', name: { en:'British Pound', zh:'英镑', ja:'英ポンド', ko:'영국 파운드', es:'Libra Esterlina', pt:'Libra Esterlina', fr:'Livre sterling', de:'Britisches Pfund', ru:'Фунт стерлингов', ar:'جنيه إسترليني', hi:'ब्रिटिश पाउंड', it:'Sterlina britannica' }, symbol:'£', system:'other' },
      { key: 'jpy', name: { en:'Japanese Yen', zh:'日元', ja:'日本円', ko:'일본 엔', es:'Yen Japonés', pt:'Iene Japonês', fr:'Yen japonais', de:'Japanischer Yen', ru:'Японская иена', ar:'ين ياباني', hi:'जापानी येन', it:'Yen giapponese' }, symbol:'¥', system:'other' },
      { key: 'cny', name: { en:'Chinese Yuan', zh:'人民币', ja:'中国人民元', ko:'중국 위안', es:'Yuan Chino', pt:'Yuan Chinês', fr:'Yuan chinois', de:'Chinesischer Yuan', ru:'Китайский юань', ar:'يوان صيني', hi:'चीनी युआन', it:'Yuan cinese' }, symbol:'¥', system:'other' },
      { key: 'aud', name: { en:'Australian Dollar', zh:'澳元', ja:'豪ドル', ko:'호주 달러', es:'Dólar Australiano', pt:'Dólar Australiano', fr:'Dollar australien', de:'Australischer Dollar', ru:'Австралийский доллар', ar:'دولار أسترالي', hi:'ऑस्ट्रेलियाई डॉलर', it:'Dollaro australiano' }, symbol:'A$', system:'other' },
      { key: 'cad', name: { en:'Canadian Dollar', zh:'加元', ja:'カナダドル', ko:'캐나다 달러', es:'Dólar Canadiense', pt:'Dólar Canadense', fr:'Dollar canadien', de:'Kanadischer Dollar', ru:'Канадский доллар', ar:'دولار كندي', hi:'कनाडाई डॉलर', it:'Dollaro canadese' }, symbol:'C$', system:'other' },
      { key: 'chf', name: { en:'Swiss Franc', zh:'瑞士法郎', ja:'スイスフラン', ko:'스위스 프랑', es:'Franco Suizo', pt:'Franco Suíço', fr:'Franc suisse', de:'Schweizer Franken', ru:'Швейцарский франк', ar:'فرنك سويسري', hi:'स्विस फ्रैंक', it:'Franco svizzero' }, symbol:'CHF', system:'other' },
      { key: 'hkd', name: { en:'Hong Kong Dollar', zh:'港币', ja:'香港ドル', ko:'홍콩 달러', es:'Dólar HK', pt:'Dólar HK', fr:'Dollar de Hong Kong', de:'Hongkong-Dollar', ru:'Гонконгский доллар', ar:'دولار هونغ كونغ', hi:'हांगकांग डॉलर', it:'Dollaro di Hong Kong' }, symbol:'HK$', system:'other' },
      { key: 'krw', name: { en:'Korean Won', zh:'韩元', ja:'韓国ウォン', ko:'한국 원', es:'Won Coreano', pt:'Won Coreano', fr:'Won sud-coréen', de:'Südkoreanischer Won', ru:'Южнокорейская вона', ar:'وون كوري', hi:'कोरियाई वॉन', it:'Won sudcoreano' }, symbol:'₩', system:'other' },
    ]
  },
  {
    key: 'pressure',
    name: { en: 'Pressure', zh: '压力', ja: '圧力', ko: '압력', es: 'Presión', pt: 'Pressão', fr:'Pression', de:'Druck', ru:'Давление', ar:'الضغط', hi:'दबाव', it:'Pressione' },
    icon: '🔧',
    baseUnit: 'pa',
    units: [
      { key: 'pa',   name: { en:'Pascal', zh:'帕斯卡', ja:'パスカル', ko:'파스칼', es:'Pascal', pt:'Pascal', fr:'Pascal', de:'Pascal', ru:'Паскаль', ar:'باسكال', hi:'पास्कल', it:'Pascal' }, symbol:'Pa', system:'metric' },
      { key: 'kpa',  name: { en:'Kilopascal', zh:'千帕', ja:'キロパスカル', ko:'킬로파스칼', es:'Kilopascal', pt:'Kilopascal', fr:'Kilopascal', de:'Kilopascal', ru:'Килопаскаль', ar:'كيلوباسكال', hi:'किलोपास्कल', it:'Kilopascal' }, symbol:'kPa', system:'metric' },
      { key: 'mpa',  name: { en:'Megapascal', zh:'兆帕', ja:'メガパスカル', ko:'메가파스칼', es:'Megapascal', pt:'Megapascal', fr:'Mégapascal', de:'Megapascal', ru:'Мегапаскаль', ar:'ميغاباسكال', hi:'मेगापास्कल', it:'Megapascal' }, symbol:'MPa', system:'metric' },
      { key: 'bar',  name: { en:'Bar', zh:'巴', ja:'バール', ko:'바', es:'Bar', pt:'Bar', fr:'Bar', de:'Bar', ru:'Бар', ar:'بار', hi:'बार', it:'Bar' }, symbol:'bar', system:'metric' },
      { key: 'mbar', name: { en:'Millibar', zh:'毫巴', ja:'ミリバール', ko:'밀리바', es:'Milibar', pt:'Milibar', fr:'Millibar', de:'Millibar', ru:'Миллибар', ar:'ميليبار', hi:'मिलीबार', it:'Millibar' }, symbol:'mbar', system:'metric' },
      { key: 'psi',  name: { en:'PSI', zh:'磅力/平方英寸', ja:'PSI', ko:'PSI', es:'PSI', pt:'PSI', fr:'PSI', de:'PSI', ru:'PSI', ar:'PSI', hi:'PSI', it:'PSI' }, symbol:'psi', system:'imperial' },
      { key: 'atm',  name: { en:'Atmosphere', zh:'标准大气压', ja:'標準大気圧', ko:'표준 대기압', es:'Atmósfera', pt:'Atmosfera', fr:'Atmosphère', de:'Atmosphäre', ru:'Атмосфера', ar:'ضغط جوي', hi:'वायुमंडल', it:'Atmosfera' }, symbol:'atm', system:'other' },
      { key: 'mmhg', name: { en:'mmHg', zh:'毫米汞柱', ja:'ミリ水銀柱', ko:'mmHg', es:'mmHg', pt:'mmHg', fr:'mmHg', de:'mmHg', ru:'мм рт. ст.', ar:'ملم زئبق', hi:'मिमीHg', it:'mmHg' }, symbol:'mmHg', system:'other' },
      { key: 'torr', name: { en:'Torr', zh:'托', ja:'トル', ko:'토르', es:'Torr', pt:'Torr', fr:'Torr', de:'Torr', ru:'Торр', ar:'تور', hi:'टॉर', it:'Torr' }, symbol:'Torr', system:'other' },
    ]
  },
  {
    key: 'energy',
    name: { en: 'Energy', zh: '能量', ja: 'エネルギー', ko: '에너지', es: 'Energía', pt: 'Energia', fr:'Énergie', de:'Energie', ru:'Энергия', ar:'الطاقة', hi:'ऊर्जा', it:'Energia' },
    icon: '⚡',
    baseUnit: 'j',
    units: [
      { key: 'j',    name: { en:'Joule', zh:'焦耳', ja:'ジュール', ko:'줄', es:'Joule', pt:'Joule', fr:'Joule', de:'Joule', ru:'Джоуль', ar:'جول', hi:'जूल', it:'Joule' }, symbol:'J', system:'metric' },
      { key: 'kj',   name: { en:'Kilojoule', zh:'千焦', ja:'キロジュール', ko:'킬로줄', es:'Kilojoule', pt:'Kilojoule', fr:'Kilojoule', de:'Kilojoule', ru:'Килоджоуль', ar:'كيلوجول', hi:'किलोजूल', it:'Kilojoule' }, symbol:'kJ', system:'metric' },
      { key: 'cal',  name: { en:'Calorie', zh:'卡路里', ja:'カロリー', ko:'칼로리', es:'Caloría', pt:'Caloria', fr:'Calorie', de:'Kalorie', ru:'Калория', ar:'سعرة', hi:'कैलोरी', it:'Caloria' }, symbol:'cal', system:'metric' },
      { key: 'kcal', name: { en:'Kilocalorie', zh:'千卡', ja:'キロカロリー', ko:'킬로칼로리', es:'Kilocaloría', pt:'Quilocaloria', fr:'Kilocalorie', de:'Kilokalorie', ru:'Килокалория', ar:'كيلوسعرة', hi:'किलोकैलोरी', it:'Chilocaloria' }, symbol:'kcal', system:'metric' },
      { key: 'wh',   name: { en:'Watt-hour', zh:'瓦时', ja:'ワット時', ko:'와트시', es:'Watio-hora', pt:'Watt-hora', fr:'Watt-heure', de:'Wattstunde', ru:'Ватт-час', ar:'واط-ساعة', hi:'वाट-घंटा', it:'Wattora' }, symbol:'Wh', system:'metric' },
      { key: 'kwh',  name: { en:'Kilowatt-hour', zh:'千瓦时', ja:'キロワット時', ko:'킬로와트시', es:'Kilowatio-hora', pt:'Quilowatt-hora', fr:'Kilowatt-heure', de:'Kilowattstunde', ru:'Киловатт-час', ar:'كيلوواط-ساعة', hi:'किलोवाट-घंटा', it:'Chilowattora' }, symbol:'kWh', system:'metric' },
      { key: 'btu',  name: { en:'BTU', zh:'英热单位', ja:'BTU', ko:'BTU', es:'BTU', pt:'BTU', fr:'BTU', de:'BTU', ru:'БТЕ', ar:'وحدة حرارية بريطانية', hi:'BTU', it:'BTU' }, symbol:'BTU', system:'imperial' },
      { key: 'ftlb', name: { en:'Foot-pound', zh:'英尺磅力', ja:'フィートポンド', ko:'피트파운드', es:'Pie-libra', pt:'Pé-libra', fr:'Pied-livre', de:'Fuß-Pfund', ru:'Фут-фунт', ar:'قدم-رطل', hi:'फुट-पाउंड', it:'Piede-libbra' }, symbol:'ft·lb', system:'imperial' },
      { key: 'ev',   name: { en:'Electronvolt', zh:'电子伏特', ja:'電子ボルト', ko:'전자볼트', es:'Electronvoltio', pt:'Electronvolt', fr:'Électronvolt', de:'Elektronenvolt', ru:'Электронвольт', ar:'إلكترون فولت', hi:'इलेक्ट्रॉनवोल्ट', it:'Elettronvolt' }, symbol:'eV', system:'other' },
    ]
  },
  {
    key: 'power',
    name: { en: 'Power', zh: '功率', ja: '功率', ko: '전력', es: 'Potencia', pt: 'Potência', fr:'Puissance', de:'Leistung', ru:'Мощность', ar:'القدرة', hi:'शक्ति', it:'Potenza' },
    icon: '💡',
    baseUnit: 'w',
    units: [
      { key: 'w',    name: { en:'Watt', zh:'瓦特', ja:'ワット', ko:'와트', es:'Vatio', pt:'Watt', fr:'Watt', de:'Watt', ru:'Ватт', ar:'واط', hi:'वाट', it:'Watt' }, symbol:'W', system:'metric' },
      { key: 'kw',   name: { en:'Kilowatt', zh:'千瓦', ja:'キロワット', ko:'킬로와트', es:'Kilovatio', pt:'Quilowatt', fr:'Kilowatt', de:'Kilowatt', ru:'Киловатт', ar:'كيلوواط', hi:'किलोवाट', it:'Chilowatt' }, symbol:'kW', system:'metric' },
      { key: 'mw',   name: { en:'Megawatt', zh:'兆瓦', ja:'メガワット', ko:'메가와트', es:'Megavatio', pt:'Megawatt', fr:'Mégawatt', de:'Megawatt', ru:'Мегаватт', ar:'ميغاواط', hi:'मेगावाट', it:'Megawatt' }, symbol:'MW', system:'metric' },
      { key: 'hp',   name: { en:'Horsepower', zh:'马力', ja:'馬力', ko:'마력', es:'Caballo de fuerza', pt:'Cavalo-vapor', fr:'Cheval-vapeur', de:'Pferdestärke', ru:'Лошадиная сила', ar:'حصان', hi:'अश्वशक्ति', it:'Cavallo vapore' }, symbol:'hp', system:'imperial' },
      { key: 'btuh', name: { en:'BTU/hour', zh:'英热单位/时', ja:'BTU/時', ko:'BTU/시', es:'BTU/hora', pt:'BTU/hora', fr:'BTU/heure', de:'BTU/Stunde', ru:'БТЕ/час', ar:'وحدة حرارية/ساعة', hi:'BTU/घंटा', it:'BTU/ora' }, symbol:'BTU/h', system:'imperial' },
    ]
  },
  {
    key: 'angle',
    name: { en: 'Angle', zh: '角度', ja: '角度', ko: '각도', es: 'Ángulo', pt: 'Ângulo', fr:'Angle', de:'Winkel', ru:'Угол', ar:'الزاوية', hi:'कोण', it:'Angolo' },
    icon: '📐',
    baseUnit: 'deg',
    units: [
      { key: 'deg', name: { en:'Degree', zh:'度', ja:'度', ko:'도', es:'Grado', pt:'Grau', fr:'Degré', de:'Grad', ru:'Градус', ar:'درجة', hi:'डिग्री', it:'Grado' }, symbol:'°', system:'other' },
      { key: 'rad', name: { en:'Radian', zh:'弧度', ja:'ラジアン', ko:'라디안', es:'Radián', pt:'Radiano', fr:'Radian', de:'Radiant', ru:'Радиан', ar:'راديان', hi:'रेडियन', it:'Radiante' }, symbol:'rad', system:'other' },
      { key: 'grad', name: { en:'Gradian', zh:'梯度', ja:'グラジアン', ko:'그라디안', es:'Gradián', pt:'Grado centesimal', fr:'Grade', de:'Gon', ru:'Град', ar:'غراد', hi:'ग्रेडियन', it:'Grado centesimale' }, symbol:'grad', system:'other' },
      { key: 'moa', name: { en:'Minute of Arc', zh:'角分', ja:'角分', ko:'각분', es:'Minuto de arco', pt:'Minuto de arco', fr:'Minute d\'arc', de:'Bogenminute', ru:'Угловая минута', ar:'دقيقة قوسية', hi:'चाप मिनट', it:'Primo d\'arco' }, symbol:'′', system:'other' },
    ]
  },
  {
    key: 'frequency',
    name: { en: 'Frequency', zh: '频率', ja: '周波数', ko: '주파수', es: 'Frecuencia', pt: 'Frequência', fr:'Fréquence', de:'Frequenz', ru:'Частота', ar:'التردد', hi:'आवृत्ति', it:'Frequenza' },
    icon: '📡',
    baseUnit: 'hz',
    units: [
      { key: 'hz',  name: { en:'Hertz', zh:'赫兹', ja:'ヘルツ', ko:'헤르츠', es:'Hertz', pt:'Hertz', fr:'Hertz', de:'Hertz', ru:'Герц', ar:'هرتز', hi:'हर्ट्ज़', it:'Hertz' }, symbol:'Hz', system:'metric' },
      { key: 'khz', name: { en:'Kilohertz', zh:'千赫', ja:'キロヘルツ', ko:'킬로헤르츠', es:'Kilohertz', pt:'Kilohertz', fr:'Kilohertz', de:'Kilohertz', ru:'Килогерц', ar:'كيلوهرتز', hi:'किलोहर्ट्ज़', it:'Kilohertz' }, symbol:'kHz', system:'metric' },
      { key: 'mhz', name: { en:'Megahertz', zh:'兆赫', ja:'メガヘルツ', ko:'메가헤르츠', es:'Megahertz', pt:'Megahertz', fr:'Mégahertz', de:'Megahertz', ru:'Мегагерц', ar:'ميغاهرتز', hi:'मेगाहर्ट्ज़', it:'Megahertz' }, symbol:'MHz', system:'metric' },
      { key: 'ghz', name: { en:'Gigahertz', zh:'吉赫', ja:'ギガヘルツ', ko:'기가헤르츠', es:'Gigahertz', pt:'Gigahertz', fr:'Gigahertz', de:'Gigahertz', ru:'Гигагерц', ar:'غيغاهرتز', hi:'गीगाहर्ट्ज़', it:'Gigahertz' }, symbol:'GHz', system:'metric' },
      { key: 'rpm', name: { en:'RPM', zh:'转/分', ja:'RPM', ko:'RPM', es:'RPM', pt:'RPM', fr:'tr/min', de:'U/min', ru:'об/мин', ar:'دورة/دقيقة', hi:'RPM', it:'giri/min' }, symbol:'rpm', system:'other' },
    ]
  },
  {
    key: 'fuel',
    name: { en: 'Fuel Consumption', zh: '燃油消耗', ja: '燃費', ko: '연비', es: 'Consumo de Combustible', pt: 'Consumo de Combustível', fr:'Consommation de carburant', de:'Kraftstoffverbrauch', ru:'Расход топлива', ar:'استهلاك الوقود', hi:'ईंधन खपत', it:'Consumo di carburante' },
    icon: '🚗',
    baseUnit: 'kmpl',
    units: [
      { key: 'kmpl',  name: { en:'Km/Liter', zh:'千米/升', ja:'km/L', ko:'km/L', es:'Km/Litro', pt:'Km/Litro', fr:'Km/litre', de:'km/Liter', ru:'км/литр', ar:'كم/لتر', hi:'किमी/लीटर', it:'Km/litro' }, symbol:'km/L', system:'metric' },
      { key: 'l100km', name: { en:'L/100km', zh:'升/百公里', ja:'L/100km', ko:'L/100km', es:'L/100km', pt:'L/100km', fr:'L/100km', de:'l/100km', ru:'л/100км', ar:'لتر/100كم', hi:'लीटर/100किमी', it:'L/100km' }, symbol:'L/100km', system:'metric' },
      { key: 'mpg_us', name: { en:'MPG (US)', zh:'英里/加仑(美)', ja:'マイル/ガロン(米)', ko:'MPG(미국)', es:'MPG (EE.UU.)', pt:'MPG (EUA)', fr:'MPG (US)', de:'Meilen/Gallone (US)', ru:'миль/галлон (США)', ar:'ميل/جالون (أمريكي)', hi:'MPG (अमेरिकी)', it:'MPG (USA)' }, symbol:'mpg', system:'imperial' },
      { key: 'mpg_uk', name: { en:'MPG (UK)', zh:'英里/加仑(英)', ja:'マイル/ガロン(英)', ko:'MPG(영국)', es:'MPG (Reino Unido)', pt:'MPG (Reino Unido)', fr:'MPG (UK)', de:'Meilen/Gallone (UK)', ru:'миль/галлон (Великобритания)', ar:'ميل/جالون (بريطاني)', hi:'MPG (ब्रिटिश)', it:'MPG (UK)' }, symbol:'mpg', system:'imperial' },
      { key: 'mpl',   name: { en:'Mile/Liter', zh:'英里/升', ja:'マイル/リットル', ko:'마일/리터', es:'Milla/Litro', pt:'Milha/Litro', fr:'Mille/litre', de:'Meile/Liter', ru:'Миля/литр', ar:'ميل/لتر', hi:'मील/लीटर', it:'Miglio/litro' }, symbol:'mi/L', system:'imperial' },
    ]
  },
  {
    key: 'force',
    name: { en: 'Force', zh: '力', ja: '力', ko: '힘', es: 'Fuerza', pt: 'Força', fr:'Force', de:'Kraft', ru:'Сила', ar:'القوة', hi:'बल', it:'Forza' },
    icon: '🔧',
    baseUnit: 'n',
    units: [
      { key: 'n',   name: { en:'Newton', zh:'牛顿', ja:'ニュートン', ko:'뉴턴', es:'Newton', pt:'Newton', fr:'Newton', de:'Newton', ru:'Ньютон', ar:'نيوتن', hi:'न्यूटन', it:'Newton' }, symbol:'N', system:'metric' },
      { key: 'kn',  name: { en:'Kilonewton', zh:'千牛', ja:'キロニュートン', ko:'킬로뉴턴', es:'Kilonewton', pt:'Kilonewton', fr:'Kilonewton', de:'Kilonewton', ru:'Килоньютон', ar:'كيلونيوتن', hi:'किलोन्यूटन', it:'Kilonewton' }, symbol:'kN', system:'metric' },
      { key: 'mn',  name: { en:'Meganewton', zh:'兆牛', ja:'メガニュートン', ko:'메가뉴턴', es:'Meganewton', pt:'Meganewton', fr:'Méganewton', de:'Meganewton', ru:'Меганьютон', ar:'ميغانيوتن', hi:'मेगान्यूटन', it:'Meganewton' }, symbol:'MN', system:'metric' },
      { key: 'lbf', name: { en:'Pound-force', zh:'磅力', ja:'ポンド力', ko:'파운드포스', es:'Libra-fuerza', pt:'Libra-força', fr:'Livre-force', de:'Pfund-Kraft', ru:'Фунт-сила', ar:'رطل-قوة', hi:'पाउंड-बल', it:'Libbra-forza' }, symbol:'lbf', system:'imperial' },
      { key: 'kgf', name: { en:'Kilogram-force', zh:'千克力', ja:'キログラム力', ko:'킬로그램포스', es:'Kilogramo-fuerza', pt:'Quilograma-força', fr:'Kilogramme-force', de:'Kilopond', ru:'Килограмм-сила', ar:'كيلوغرام-قوة', hi:'किलोग्राम-बल', it:'Chilogrammo-forza' }, symbol:'kgf', system:'metric' },
      { key: 'dyn', name: { en:'Dyne', zh:'达因', ja:'ダイン', ko:'다인', es:'Dina', pt:'Dina', fr:'Dyne', de:'Dyn', ru:'Дина', ar:'داين', hi:'डाइन', it:'Dina' }, symbol:'dyn', system:'metric' },
    ]
  },
  {
    key: 'torque',
    name: { en: 'Torque', zh: '扭矩', ja: 'トルク', ko: '토크', es: 'Par de fuerza', pt: 'Torque', fr:'Couple', de:'Drehmoment', ru:'Крутящий момент', ar:'عزم الدوران', hi:'बलाघूर्ण', it:'Coppia' },
    icon: '🔄',
    baseUnit: 'nm',
    units: [
      { key: 'nm',    name: { en:'Newton-meter', zh:'牛·米', ja:'ニュートンメートル', ko:'뉴턴미터', es:'Newton-metro', pt:'Newton-metro', fr:'Newton-mètre', de:'Newtonmeter', ru:'Ньютон-метр', ar:'نيوتن-متر', hi:'न्यूटन-मीटर', it:'Newton-metro' }, symbol:'N·m', system:'metric' },
      { key: 'knm',   name: { en:'Kilonewton-meter', zh:'千牛·米', ja:'キロニュートンメートル', ko:'킬로뉴턴미터', es:'Kilonewton-metro', pt:'Kilonewton-metro', fr:'Kilonewton-mètre', de:'Kilonewtonmeter', ru:'Килоньютон-метр', ar:'كيلونيوتن-متر', hi:'किलोन्यूटन-मीटर', it:'Kilonewton-metro' }, symbol:'kN·m', system:'metric' },
      { key: 'ftlb',  name: { en:'Foot-pound', zh:'英尺·磅', ja:'フィートポンド', ko:'피트파운드', es:'Pie-libra', pt:'Pé-libra', fr:'Pied-livre', de:'Fuß-Pfund', ru:'Фут-фунт', ar:'قدم-رطل', hi:'फुट-पाउंड', it:'Piede-libbra' }, symbol:'ft·lb', system:'imperial' },
      { key: 'inlb',  name: { en:'Inch-pound', zh:'英寸·磅', ja:'インチポンド', ko:'인치파운드', es:'Pulgada-libra', pt:'Polegada-libra', fr:'Pouce-livre', de:'Zoll-Pfund', ru:'Дюйм-фунт', ar:'بوصة-رطل', hi:'इंच-पाउंड', it:'Pollice-libbra' }, symbol:'in·lb', system:'imperial' },
      { key: 'kgfm',  name: { en:'Kilogram-meter', zh:'千克力·米', ja:'キログラムメートル', ko:'킬로그램미터', es:'Kilogramo-metro', pt:'Quilograma-metro', fr:'Kilogramme-mètre', de:'Kilogrammmeter', ru:'Килограмм-метр', ar:'كيلوغرام-متر', hi:'किलोग्राम-मीटर', it:'Chilogrammo-metro' }, symbol:'kgf·m', system:'metric' },
    ]
  },
  {
    key: 'density',
    name: { en: 'Density', zh: '密度', ja: '密度', ko: '밀도', es: 'Densidad', pt: 'Densidade', fr:'Densité', de:'Dichte', ru:'Плотность', ar:'الكثافة', hi:'घनत्व', it:'Densità' },
    icon: '🧲',
    baseUnit: 'kgm3',
    units: [
      { key: 'kgm3',  name: { en:'Kg/m³', zh:'千克/立方米', ja:'kg/m³', ko:'kg/m³', es:'Kg/m³', pt:'Kg/m³', fr:'Kg/m³', de:'kg/m³', ru:'кг/м³', ar:'كجم/م³', hi:'किग्रा/मी³', it:'kg/m³' }, symbol:'kg/m³', system:'metric' },
      { key: 'gcm3',  name: { en:'G/cm³', zh:'克/立方厘米', ja:'g/cm³', ko:'g/cm³', es:'G/cm³', pt:'G/cm³', fr:'G/cm³', de:'g/cm³', ru:'г/см³', ar:'جم/سم³', hi:'ग्रा/सेमी³', it:'g/cm³' }, symbol:'g/cm³', system:'metric' },
      { key: 'gml',   name: { en:'G/mL', zh:'克/毫升', ja:'g/mL', ko:'g/mL', es:'G/mL', pt:'G/mL', fr:'G/mL', de:'g/mL', ru:'г/мл', ar:'جم/مل', hi:'ग्रा/मिली', it:'g/mL' }, symbol:'g/mL', system:'metric' },
      { key: 'lbft3', name: { en:'Lb/ft³', zh:'磅/立方英尺', ja:'lb/ft³', ko:'lb/ft³', es:'Lb/pie³', pt:'Lb/pé³', fr:'Lb/pied³', de:'lb/ft³', ru:'фунт/фут³', ar:'رطل/قدم³', hi:'पाउंड/फुट³', it:'lb/piede³' }, symbol:'lb/ft³', system:'imperial' },
      { key: 'lbin3', name: { en:'Lb/in³', zh:'磅/立方英寸', ja:'lb/in³', ko:'lb/in³', es:'Lb/pulgada³', pt:'Lb/polegada³', fr:'Lb/pouce³', de:'lb/in³', ru:'фунт/дюйм³', ar:'رطل/بوصة³', hi:'पाउंड/इंच³', it:'lb/pollice³' }, symbol:'lb/in³', system:'imperial' },
      { key: 'mgl',   name: { en:'Mg/L', zh:'毫克/升', ja:'mg/L', ko:'mg/L', es:'Mg/L', pt:'Mg/L', fr:'Mg/L', de:'mg/L', ru:'мг/л', ar:'ملغم/لتر', hi:'मिग्रा/लीटर', it:'mg/L' }, symbol:'mg/L', system:'metric' },
    ]
  },
];

// ──── CONVERSION FACTORS (to base unit) ────

export const CONVERSION_FACTORS: Record<string, Record<string, number>> = {
  // Length → base: meter
  length: { mm:0.001, cm:0.01, m:1, km:1000, inch:0.0254, foot:0.3048, yard:0.9144, mile:1609.344 },
  // Weight → base: kg
  weight: { mg:0.000001, g:0.001, kg:1, ton:1000, oz:0.0283495, lb:0.453592 },
  // Temperature → special (not multiplicative)
  // Area → base: sq meter
  area: { sqmm:0.000001, sqcm:0.0001, sqm:1, sqkm:1000000, sqinch:0.00064516, sqft:0.092903, sqyard:0.836127, acre:4046.86, hectare:10000 },
  // Volume → base: liter
  volume: { ml:0.001, cl:0.01, l:1, cubic_m:1000, tsp:0.00492892, tbsp:0.0147868, cup:0.236588, fl_oz:0.0295735, pint:0.473176, quart:0.946353, gallon:3.78541 },
  // Speed → base: m/s
  speed: { mps:1, kmh:0.277778, mph:0.44704, knot:0.514444, mach:343 },
  // Data → base: byte (binary 1024)
  data: { bit:0.125, byte:1, kb:1024, mb:1048576, gb:1073741824, tb:1099511627776, pb:1.125899906842624e15 },
  // Time → base: second
  time: { ms:0.001, second:1, minute:60, hour:3600, day:86400, week:604800, month:2629800, year:31557600 },
  // Currency → base: usd (placeholder — requires live API)
  currency: { usd:1, eur:1.08, gbp:1.26, jpy:0.0067, cny:0.14, aud:0.65, cad:0.73, chf:1.11, hkd:0.128, krw:0.00075 },
  // Pressure → base: pascal
  pressure: { pa:1, kpa:1000, mpa:1000000, bar:100000, mbar:100, psi:6894.76, atm:101325, mmhg:133.322, torr:133.322 },
  // Energy → base: joule
  energy: { j:1, kj:1000, cal:4.184, kcal:4184, wh:3600, kwh:3600000, btu:1055.06, ftlb:1.35582, ev:1.602176634e-19 },
  // Power → base: watt
  power: { w:1, kw:1000, mw:1000000, hp:745.7, btuh:0.29307107 },
  // Angle → base: degree
  angle: { deg:1, rad:57.2957795, grad:0.9, moa:0.0166667 },
  // Frequency → base: hertz
  frequency: { hz:1, khz:1000, mhz:1000000, ghz:1000000000, rpm:0.0166667 },
  // Fuel Consumption → special (L/100km is inverse, like temperature)
  // NOT in CONVERSION_FACTORS — handled in convert() like temperature
  // Force → base: newton
  force: { n:1, kn:1000, mn:1000000, lbf:4.44822, kgf:9.80665, dyn:0.00001 },
  // Torque → base: newton-meter
  torque: { nm:1, knm:1000, ftlb:1.35582, inlb:0.112985, kgfm:9.80665 },
  // Density → base: kg/m³
  density: { kgm3:1, gcm3:1000, gml:1000, lbft3:16.0185, lbin3:27679.9, mgl:0.001 },
};

// ──── FORMULA DESCRIPTIONS ────

export function getFormula(from: string, to: string, categoryKey: string): { desc: string; descReverse: string } {
  if (categoryKey === 'temperature') {
    const formulas: Record<string, { desc: string; descReverse: string }> = {
      celsius_fahrenheit: { desc: '(°C × 9/5) + 32', descReverse: '(°F − 32) × 5/9' },
      celsius_kelvin:     { desc: '°C + 273.15', descReverse: 'K − 273.15' },
      fahrenheit_kelvin:  { desc: '(°F − 32) × 5/9 + 273.15', descReverse: '(K − 273.15) × 9/5 + 32' },
    };
    const key1 = `${from}_${to}`;
    const key2 = `${to}_${from}`;
    if (formulas[key1]) return formulas[key1];
    if (formulas[key2]) {
      const f = formulas[key2];
      return { desc: f.descReverse, descReverse: f.desc };
    }
    return { desc: '—', descReverse: '—' };
  }

  if (categoryKey === 'fuel') {
    // Fuel conversions involving L/100km are inverse
    // km/L ↔ km/L: simple ratio via intermediate
    // All units convert to km/L first, then to target
    // km/L → L/100km: 100 / val
    // L/100km → km/L: 100 / val
    const toKmpl: Record<string, number> = { kmpl: 1, mpg_us: 0.425144, mpg_uk: 0.354006, mpl: 1.60934 };
    const fromKmpl = from === 'l100km' || to === 'l100km';
    if (from === 'l100km' && to === 'l100km') return { desc: '1:1', descReverse: '1:1' };
    if (from === 'l100km') {
      const ratio = toKmpl[to];
      if (ratio) return { desc: `100 ÷ val × ${ratio}`, descReverse: `val ÷ ${ratio} ÷ 100` };
    }
    if (to === 'l100km') {
      const ratio = toKmpl[from];
      if (ratio) return { desc: `100 ÷ (val × ${ratio})`, descReverse: `100 ÷ val ÷ ${ratio}` };
    }
    // Both are linear (km/L, mpg, mi/L)
    const fFrom = toKmpl[from];
    const fTo = toKmpl[to];
    if (fFrom && fTo) {
      const ratio = fFrom / fTo;
      if (ratio === 1) return { desc: '1:1', descReverse: '1:1' };
      return { desc: `× ${ratio}`, descReverse: `× ${1/ratio}` };
    }
    return { desc: '—', descReverse: '—' };
  }

  const factors = CONVERSION_FACTORS[categoryKey];
  if (!factors) return { desc: '—', descReverse: '—' };
  // ratio = how many "to" units per 1 "from" unit
  // convert() does: val * factors[from] / factors[to]
  // so the multiplier shown to user is factors[from] / factors[to]
  const ratio = factors[from] / factors[to];
  if (ratio === 1) return { desc: '1:1', descReverse: '1:1' };

  if (ratio >= 1000 || ratio <= 0.001) {
    return { desc: `× ${ratio.toExponential(4)}`, descReverse: `× ${(1/ratio).toExponential(4)}` };
  }
  return { desc: `× ${ratio}`, descReverse: `× ${1/ratio}` };
}

// ──── GENERATE ALL PAIRS ────

export function generateAllPairs(): ConversionPair[] {
  const pairs: ConversionPair[] = [];
  for (const cat of CATEGORIES) {
    const units = cat.units;
    for (let i = 0; i < units.length; i++) {
      for (let j = 0; j < units.length; j++) {
        if (i === j) continue;
        const from = units[i];
        const to = units[j];
        const slug = `${from.key}-to-${to.key}`;
        const formulas = getFormula(from.key, to.key, cat.key);
        pairs.push({
          slug,
          from,
          to,
          categoryKey: cat.key,
          categoryName: cat.name,
          formula: formulas.desc,
          formulaReverse: formulas.descReverse,
        });
      }
    }
  }
  return pairs;
}

// Cache for performance
export const ALL_PAIRS: ConversionPair[] = generateAllPairs();

// ──── LOOKUP HELPERS ────

// O(1) lookup map instead of Array.find O(n)
const PAIR_MAP = new Map<string, ConversionPair>(ALL_PAIRS.map(p => [p.slug, p]));

export function findPair(slug: string): ConversionPair | undefined {
  return PAIR_MAP.get(slug);
}

export function findCategory(key: string): ConversionCategory | undefined {
  return CATEGORIES.find(c => c.key === key);
}

export function getPairsByCategory(categoryKey: string): ConversionPair[] {
  return ALL_PAIRS.filter(p => p.categoryKey === categoryKey);
}
