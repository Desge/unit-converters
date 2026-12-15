import { LOCALES, type Locale } from './conversions';

export interface BlogArticle {
  slug: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  date: string;
  body: Record<Locale, string>;
}

export interface LocalizedBlogContent {
  title: string;
  description: string;
  body: string;
  hasLocalizedBody: boolean;
}

function convertLink(locale: Locale, slug: string): string {
  return `https://unit.toolconv.com/${locale}/convert/${slug}/`;
}

export function hasLocalizedBlogBody(article: BlogArticle, locale: Locale): boolean {
  return article.body[locale].trim().length > 0;
}

export function getBlogArticleLocales(article: BlogArticle): Locale[] {
  return LOCALES.filter((locale) => hasLocalizedBlogBody(article, locale));
}

export function getLocalizedBlogContent(article: BlogArticle, locale: Locale): LocalizedBlogContent {
  const hasLocalizedBody = hasLocalizedBlogBody(article, locale);
  return {
    title: article.title[locale] || article.title.en,
    description: article.description[locale] || article.description.en,
    body: hasLocalizedBody ? article.body[locale] : article.body.en,
    hasLocalizedBody,
  };
}

export const BLOG_ARTICLES: BlogArticle[] = [
  // ──────── 1. Temperature Guide ────────
  {
    slug: 'temperature-guide',
    title: {
      en: 'The Complete Guide to Temperature Conversion: Celsius, Fahrenheit, Kelvin',
      zh: '温度换算完全指南：摄氏度、华氏度、开尔文怎么换？',
      ja: '温度変換完全ガイド：摂氏、華氏、ケルビンの変換方法',
      ko: '온도 변환 완벽 가이드: 섭씨, 화씨, 켈빈 변환 방법',
      es: 'Guía Completa de Conversión de Temperatura: Celsius, Fahrenheit, Kelvin',
      pt: 'Guia Completo de Conversão de Temperatura: Celsius, Fahrenheit, Kelvin',
      fr: 'Guide complet de conversion des températures : Celsius, Fahrenheit, Kelvin',
      de: 'Temperaturumrechnung komplett erklärt: Celsius, Fahrenheit, Kelvin',
      ru: 'Полное руководство по переводу температур: Цельсий, Фаренгейт, Кельвин',
      ar: 'الدليل الكامل لتحويل درجات الحرارة: سلسيوس وفارنهايت وكلفن',
      hi: 'तापमान रूपांतरण गाइड: सेल्सियस, फ़ारेनहाइट और केल्विन',
      it: 'Guida completa alla conversione della temperatura: Celsius, Fahrenheit, Kelvin',
    },
    description: {
      en: 'Master temperature conversions between Celsius, Fahrenheit, and Kelvin. Learn the formulas, common reference points, and practical tips for everyday use.',
      zh: '掌握摄氏度、华氏度和开尔文之间的温度换算。学习换算公式、常用参考点和日常实用技巧。',
      ja: '摂氏、華氏、ケルビンの温度変換をマスター。公式、一般的な基準点、日常的な使用のコツを学びます。',
      ko: '섭씨, 화씨, 켈빈 간 온도 변환을 마스터하세요. 공식, 일반적인 기준점 및 일상적인 사용 팁을 배웁니다.',
      es: 'Domina las conversiones de temperatura entre Celsius, Fahrenheit y Kelvin. Aprende las fórmulas, puntos de referencia comunes y consejos prácticos.',
      pt: 'Domine as conversões de temperatura entre Celsius, Fahrenheit e Kelvin. Aprenda as fórmulas, pontos de referência comuns e dicas práticas.',
      fr: 'Maîtrisez les conversions entre Celsius, Fahrenheit et Kelvin avec les formules, repères courants et exemples pratiques.',
      de: 'Lernen Sie die Umrechnung zwischen Celsius, Fahrenheit und Kelvin mit Formeln, Referenzpunkten und praktischen Beispielen.',
      ru: 'Освойте перевод между Цельсием, Фаренгейтом и Кельвином: формулы, ориентиры и практические примеры.',
      ar: 'تعلّم تحويل درجات الحرارة بين سلسيوس وفارنهايت وكلفن مع الصيغ والنقاط المرجعية والأمثلة العملية.',
      hi: 'सेल्सियस, फ़ारेनहाइट और केल्विन के बीच रूपांतरण के सूत्र, सामान्य संदर्भ बिंदु और उपयोगी उदाहरण सीखें।',
      it: 'Impara a convertire tra Celsius, Fahrenheit e Kelvin con formule, riferimenti comuni ed esempi pratici.',
    },
    date: '2025-01-15',
    body: {
      en: `Temperature conversion is one of the most common unit conversions people encounter in daily life. Whether you're following a recipe from a foreign cookbook, checking weather forecasts while traveling, or working in a scientific laboratory, understanding how to convert between Celsius, Fahrenheit, and Kelvin is essential.

## The Three Temperature Scales

### Celsius (°C)
The Celsius scale, also known as centigrade, is the most widely used temperature scale worldwide. It was developed by Swedish astronomer Anders Celsius in 1742. On this scale, water freezes at 0°C and boils at 100°C at standard atmospheric pressure. Most countries use Celsius for everyday temperature measurement, and it is the standard scale for scientific work in most fields.

### Fahrenheit (°F)
The Fahrenheit scale was developed by Daniel Gabriel Fahrenheit, a Polish-German physicist, in 1724. Water freezes at 32°F and boils at 212°F. This scale is primarily used in the United States and its territories, as well as in a few Caribbean nations. One degree Fahrenheit is 5/9 of a degree Celsius, making it a finer-grained scale that allows for more precise weather temperature readings without decimals.

### Kelvin (K)
The Kelvin scale is the base unit of thermodynamic temperature measurement in the International System of Units (SI). It was developed by Lord Kelvin (William Thomson) in 1848. Unlike Celsius and Fahrenheit, Kelvin is an absolute temperature scale. Zero Kelvin (0 K), known as absolute zero, is the theoretical point at which all molecular motion ceases. Water freezes at 273.15 K and boils at 373.15 K. Scientists use Kelvin for calculations involving gas laws, thermodynamics, and cryogenics because it eliminates negative temperatures.

## Conversion Formulas

### Celsius to Fahrenheit
$$°F = (°C \\times \\frac{9}{5}) + 32$$

Example: Convert 25°C to Fahrenheit
$$25 \\times \\frac{9}{5} + 32 = 45 + 32 = 77°F$$

### Fahrenheit to Celsius
$$°C = (°F - 32) \\times \\frac{5}{9}$$

Example: Convert 98.6°F (normal body temperature) to Celsius
$$(98.6 - 32) \\times \\frac{5}{9} = 66.6 \\times \\frac{5}{9} = 37°C$$

### Celsius to Kelvin
$$K = °C + 273.15$$

Example: Convert 0°C to Kelvin
$$0 + 273.15 = 273.15 K$$

### Kelvin to Celsius
$$°C = K - 273.15$$

### Fahrenheit to Kelvin
$$K = (°F - 32) \\times \\frac{5}{9} + 273.15$$

### Kelvin to Fahrenheit
$$°F = (K - 273.15) \\times \\frac{9}{5} + 32$$

## Quick Reference Table

| Celsius (°C) | Fahrenheit (°F) | Kelvin (K) | Description |
|---|---|---|---|
| -273.15 | -459.67 | 0 | Absolute zero |
| -40 | -40 | 233.15 | Same on both scales |
| -17.78 | 0 | 255.37 | Fahrenheit zero |
| 0 | 32 | 273.15 | Water freezes |
| 10 | 50 | 283.15 | Cool day |
| 20 | 68 | 293.15 | Room temperature |
| 25 | 77 | 298.15 | Warm day |
| 30 | 86 | 303.15 | Hot day |
| 37 | 98.6 | 310.15 | Body temperature |
| 40 | 104 | 313.15 | Very hot day |
| 100 | 212 | 373.15 | Water boils |

## Practical Examples

### Cooking and Baking
Many European recipes specify oven temperatures in Celsius, while American recipes use Fahrenheit. A common oven temperature of 180°C equals 356°F (often rounded to 350°F in recipes). Professional bakers often need to convert between scales when working with international recipes, and knowing the exact conversion prevents failed cakes, undercooked bread, or burned cookies.

### Weather and Travel
If you're from the US traveling to Europe, 25°C might sound cold to you, but it's actually a pleasant 77°F. Conversely, Europeans visiting the US might think 90°F is moderate, when in reality it's a sweltering 32°C. Weather forecasts in different countries display temperatures in different scales — Canada uses Celsius, its southern neighbor uses Fahrenheit.

### Scientific Applications
In laboratory settings, Kelvin is the standard. Many chemical reactions are specified at 298.15 K (25°C), which is considered standard room temperature. Cryogenic experiments often work with temperatures just a few degrees above absolute zero. The world's lowest temperature ever achieved in a laboratory is about 100 nanokelvin — just 0.0000001 K above absolute zero.

Use our [Celsius to Fahrenheit Converter](${convertLink('en', 'celsius-to-fahrenheit')}) for instant conversions, or check out our [Fahrenheit to Celsius Converter](${convertLink('en', 'fahrenheit-to-celsius')}) for the reverse direction.`,
      zh: `温度换算是人们在日常生活中最常遇到的单位换算之一。无论您是按照外国食谱烹饪、在旅行时查看天气预报，还是在科学实验室工作，了解如何在摄氏度、华氏度和开尔文之间进行换算都是必不可少的。

## 三种温标

### 摄氏度（°C）
摄氏度，又称百分度，是全球使用最广泛的温标。由瑞典天文学家安德斯·摄尔修斯于1742年创立。在标准大气压下，水的冰点为0°C，沸点为100°C。大多数国家在日常温度测量中使用摄氏度，它也是大多数领域科学工作的标准温标。

### 华氏度（°F）
华氏度由波兰裔德国物理学家丹尼尔·加布里埃尔·华伦海特于1724年创立。水的冰点为32°F，沸点为212°F。该温标主要在美国及其领地以及少数加勒比国家使用。1华氏度等于5/9摄氏度，因此它是一个更精细的刻度，可以在不使用小数的情况下获得更精确的天气温度读数。

### 开尔文（K）
开尔文是国际单位制（SI）中热力学温度的基本单位。由开尔文勋爵（威廉·汤姆森）于1848年创立。与摄氏度和华氏度不同，开尔文是绝对温标。0 K（绝对零度）是所有分子运动停止的理论点。水的冰点为273.15 K，沸点为373.15 K。科学家使用开尔文进行涉及气体定律、热力学和低温学的计算，因为它消除了负温度。

## 换算公式

**摄氏度→华氏度**：°F = (°C × 9/5) + 32。示例：25°C = (25 × 9/5) + 32 = 77°F

**华氏度→摄氏度**：°C = (°F − 32) × 5/9。示例：98.6°F = (98.6 − 32) × 5/9 = 37°C

**摄氏度→开尔文**：K = °C + 273.15。示例：0°C = 273.15 K

**开尔文→摄氏度**：°C = K − 273.15

## 速查表

| 摄氏度 | 华氏度 | 开尔文 | 描述 |
|---|---|---|---|
| -273.15 | -459.67 | 0 | 绝对零度 |
| -40 | -40 | 233.15 | 两刻度相同 |
| 0 | 32 | 273.15 | 水结冰 |
| 20 | 68 | 293.15 | 室温 |
| 37 | 98.6 | 310.15 | 人体体温 |
| 100 | 212 | 373.15 | 水沸腾 |

## 实用场景

**烹饪与烘焙**：许多欧洲食谱使用摄氏度标注烤箱温度，而美国食谱使用华氏度。常见的180°C烤箱温度等于356°F（食谱中通常四舍五入为350°F）。专业烘焙师需要在不同温标之间进行转换，以避免糕点失败。

**天气与旅行**：如果您从美国去欧洲旅行，25°C听起来可能很冷，但实际上这是舒适的77°F。反之，欧洲人认为90°F可能适中，但实际上这是炎热的32°C。

**科学应用**：在实验室环境中，开尔文是标准单位。许多化学反应在298.15 K（25°C）下进行，这被认为是标准室温。

使用我们的[摄氏度换算器](https://unit.toolconv.com/zh/convert/celsius-to-fahrenheit/)进行即时换算，或查看[华氏度换算器](https://unit.toolconv.com/zh/convert/fahrenheit-to-celsius/)进行反向换算。`,
      ja: `温度変換は、日常生活で最もよく遭遇する単位変換の一つです。外国のレシピを調理するとき、旅行中の天気予報を確認するとき、科学実験室で作業するときなど、摂氏、華氏、ケルビン間の変換方法を理解することは不可欠です。

## 3つの温度目盛り

**摂氏（°C）**：摂氏は、世界で最も広く使用されている温度目盛りです。1742年にスウェーデンの天文学者アンデルス・セルシウスによって開発されました。標準大気圧では、水は0°Cで凍り、100°Cで沸騰します。

**華氏（°F）**：華氏は、1724年にポーランド系ドイツ人の物理学者ダニエル・ガブリエル・ファーレンハイトによって開発されました。水は32°Fで凍り、212°Fで沸騰します。主に米国とその領土で使用されています。

**ケルビン（K）**：ケルビンは、国際単位系（SI）における熱力学温度の基本単位です。1848年にケルビン卿（ウィリアム・トムソン）によって開発されました。絶対零度（0 K）は、すべての分子運動が停止する理論上の点です。

## 変換式

- 摂氏→華氏：°F = (°C × 9/5) + 32（例：25°C = 77°F）
- 華氏→摂氏：°C = (°F − 32) × 5/9（例：98.6°F = 37°C）
- 摂氏→ケルビン：K = °C + 273.15（例：0°C = 273.15 K）
- ケルビン→摂氏：°C = K − 273.15

## 実用的な例

**料理とベーキング**：一般的なオーブン温度180°Cは356°Fに相当します（レシピでは350°Fに丸められることが多い）。国際的なレシピを扱うプロのパン職人にとって、正確な温度変換は不可欠です。

**天気と旅行**：25°Cは華氏77°Fで、快適な温暖な日を示します。逆に、米国の90°Fは摂氏32°Cで非常に暑い日です。

当社の[摂氏から華氏への変換ツール](${convertLink('ja', 'celsius-to-fahrenheit')})と[華氏から摂氏への変換ツール](${convertLink('ja', 'fahrenheit-to-celsius')})をご利用ください。`,
      ko: `온도 변환은 일상생활에서 가장 흔히 접하는 단위 변환 중 하나입니다. 외국 요리책의 레시피를 따를 때, 여행 중 일기예보를 확인할 때, 또는 과학 실험실에서 작업할 때 섭씨, 화씨, 켈빈 간의 변환 방법을 이해하는 것이 필수적입니다.

## 세 가지 온도 눈금

**섭씨 (°C)**：섭씨는 전 세계에서 가장 널리 사용되는 온도 눈금입니다. 1742년 스웨덴의 천문학자 안데르스 셀시우스가 개발했습니다. 표준 대기압에서 물은 0°C에서 얼고 100°C에서 끓습니다.

**화씨 (°F)**：화씨는 1724년 폴란드계 독일 물리학자 다니엘 가브리엘 파렌하이트가 개발했습니다. 물은 32°F에서 얼고 212°F에서 끓습니다. 주로 미국과 그 영토에서 사용됩니다.

**켈빈 (K)**：켈빈은 국제단위계(SI)에서 열역학적 온도의 기본 단위입니다. 절대영도(0 K)는 모든 분자 운동이 중단되는 이론적 지점입니다.

## 변환 공식

- 섭씨→화씨：°F = (°C × 9/5) + 32 (예: 25°C = 77°F)
- 화씨→섭씨：°C = (°F − 32) × 5/9 (예: 98.6°F = 37°C)
- 섭씨→켈빈：K = °C + 273.15 (예: 0°C = 273.15 K)
- 켈빈→섭씨：°C = K − 273.15

## 실용 예시

**요리와 베이킹**：일반적인 오븐 온도 180°C는 356°F와 같습니다. 국제 레시피를 사용할 때 정확한 변환이 중요합니다.

**날씨와 여행**：25°C는 화씨 77°F로 쾌적한 따뜻한 날씨입니다. 미국의 90°F는 섭씨 32°C로 매우 더운 날씨입니다.

[섭씨에서 화씨 변환기](${convertLink('ko', 'celsius-to-fahrenheit')})를 사용하여 즉시 변환해보세요.`,
      es: `La conversión de temperatura es una de las conversiones de unidades más comunes en la vida diaria. Ya sea siguiendo una receta de un libro de cocina extranjero, revisando el pronóstico del tiempo mientras viaja, o trabajando en un laboratorio científico, entender cómo convertir entre Celsius, Fahrenheit y Kelvin es esencial.

## Las Tres Escalas de Temperatura

**Celsius (°C)**：La escala Celsius es la más utilizada en todo el mundo. Fue desarrollada por el astrónomo sueco Anders Celsius en 1742. El agua se congela a 0°C y hierve a 100°C.

**Fahrenheit (°F)**：La escala Fahrenheit fue desarrollada por Daniel Gabriel Fahrenheit en 1724. El agua se congela a 32°F y hierve a 212°F. Se usa principalmente en Estados Unidos.

**Kelvin (K)**：Kelvin es la unidad base de temperatura en el Sistema Internacional (SI). 0 K (cero absoluto) es el punto donde cesa todo movimiento molecular.

## Fórmulas de Conversión

- Celsius a Fahrenheit: °F = (°C × 9/5) + 32 (ej: 25°C = 77°F)
- Fahrenheit a Celsius: °C = (°F − 32) × 5/9 (ej: 98.6°F = 37°C)
- Celsius a Kelvin: K = °C + 273.15
- Kelvin a Celsius: °C = K − 273.15

## Ejemplos Prácticos

**Cocina y Repostería**：Una temperatura común de horno de 180°C equivale a 356°F. Los panaderos profesionales necesitan convertir entre escalas cuando trabajan con recetas internacionales.

**Clima y Viajes**：25°C equivale a 77°F, un día agradablemente cálido. 90°F equivale a 32°C, un día muy caluroso.

Utilice nuestro [Conversor de Celsius a Fahrenheit](${convertLink('es', 'celsius-to-fahrenheit')}) para conversiones instantáneas.`,
      pt: `A conversão de temperatura é uma das conversões de unidades mais comuns na vida diária. Esteja você seguindo uma receita de um livro estrangeiro, verificando previsões do tempo durante viagens ou trabalhando em um laboratório científico, entender como converter entre Celsius, Fahrenheit e Kelvin é essencial.

## As Três Escalas de Temperatura

**Celsius (°C)**：A escala Celsius é a mais utilizada em todo o mundo. Foi desenvolvida pelo astrônomo sueco Anders Celsius em 1742. A água congela a 0°C e ferve a 100°C.

**Fahrenheit (°F)**：A escala Fahrenheit foi desenvolvida por Daniel Gabriel Fahrenheit em 1724. A água congela a 32°F e ferve a 212°F. Usada principalmente nos Estados Unidos.

**Kelvin (K)**：Kelvin é a unidade base de temperatura no Sistema Internacional (SI). 0 K (zero absoluto) é o ponto onde cessa todo movimento molecular.

## Fórmulas de Conversão

- Celsius para Fahrenheit: °F = (°C × 9/5) + 32 (ex: 25°C = 77°F)
- Fahrenheit para Celsius: °C = (°F − 32) × 5/9 (ex: 98.6°F = 37°C)
- Celsius para Kelvin: K = °C + 273.15
- Kelvin para Celsius: °C = K − 273.15

## Exemplos Práticos

**Culinária e Confeitaria**：Uma temperatura comum de forno de 180°C equivale a 356°F.

**Clima e Viagens**：25°C equivale a 77°F, um dia agradavelmente quente. 90°F equivale a 32°C, um dia muito quente.

Use nosso [Conversor de Celsius para Fahrenheit](${convertLink('pt', 'celsius-to-fahrenheit')}) para conversões instantâneas.`,
      fr: `La conversion de température fait partie des conversions d'unités les plus fréquentes : météo, recettes, voyages, chauffage, climatisation et travaux scientifiques utilisent souvent des échelles différentes. Les trois échelles à connaître sont Celsius, Fahrenheit et Kelvin.

## Les trois échelles

**Celsius (°C)** est l'échelle utilisée dans la plupart des pays. L'eau gèle à 0°C et bout à 100°C à pression atmosphérique standard.

**Fahrenheit (°F)** est principalement utilisé aux États-Unis. L'eau gèle à 32°F et bout à 212°F. Les prévisions météo américaines utilisent donc des nombres beaucoup plus élevés que les prévisions européennes.

**Kelvin (K)** est l'échelle scientifique absolue. 0 K correspond au zéro absolu. Les calculs de thermodynamique, de gaz et de physique utilisent Kelvin parce qu'il n'y a pas de températures négatives.

## Formules essentielles

- Celsius vers Fahrenheit : °F = (°C × 9/5) + 32
- Fahrenheit vers Celsius : °C = (°F − 32) × 5/9
- Celsius vers Kelvin : K = °C + 273.15
- Kelvin vers Celsius : °C = K − 273.15

## Repères rapides

| Celsius | Fahrenheit | Kelvin | Repère |
|---|---|---|---|
| -40 | -40 | 233.15 | Même valeur en °C et °F |
| 0 | 32 | 273.15 | Eau qui gèle |
| 20 | 68 | 293.15 | Température intérieure |
| 37 | 98.6 | 310.15 | Température corporelle |
| 100 | 212 | 373.15 | Eau qui bout |

## Exemples pratiques

Pour une recette américaine, 350°F correspond à environ 177°C, souvent arrondi à 180°C. Pour la météo, 25°C équivaut à 77°F, une journée douce et chaude. En laboratoire, 298.15 K correspond à 25°C, une température de référence très utilisée.

Utilisez notre [convertisseur Celsius vers Fahrenheit](${convertLink('fr', 'celsius-to-fahrenheit')}) ou le [convertisseur Fahrenheit vers Celsius](${convertLink('fr', 'fahrenheit-to-celsius')}) pour obtenir un résultat instantané.`,
      de: `Temperaturumrechnung begegnet uns ständig: beim Backen, auf Reisen, in Wetterberichten, bei Heizungsangaben und in naturwissenschaftlichen Berechnungen. Wichtig sind vor allem Celsius, Fahrenheit und Kelvin.

## Die drei Temperaturskalen

**Celsius (°C)** ist die Alltagsskala in den meisten Ländern. Wasser gefriert bei 0°C und siedet bei 100°C unter Standarddruck.

**Fahrenheit (°F)** wird vor allem in den USA verwendet. Wasser gefriert bei 32°F und siedet bei 212°F. Deshalb wirken amerikanische Wetterwerte im Vergleich zu Celsius deutlich höher.

**Kelvin (K)** ist die absolute wissenschaftliche Skala. 0 K ist der absolute Nullpunkt. In Thermodynamik, Gasgesetzen und Physik wird Kelvin genutzt, weil negative Temperaturen in vielen Formeln vermieden werden.

## Wichtige Formeln

- Celsius nach Fahrenheit: °F = (°C × 9/5) + 32
- Fahrenheit nach Celsius: °C = (°F − 32) × 5/9
- Celsius nach Kelvin: K = °C + 273.15
- Kelvin nach Celsius: °C = K − 273.15

## Schnelle Referenzwerte

| Celsius | Fahrenheit | Kelvin | Bedeutung |
|---|---|---|---|
| -40 | -40 | 233.15 | Gleicher Wert in °C und °F |
| 0 | 32 | 273.15 | Wasser gefriert |
| 20 | 68 | 293.15 | Raumtemperatur |
| 37 | 98.6 | 310.15 | Körpertemperatur |
| 100 | 212 | 373.15 | Wasser siedet |

## Praktische Beispiele

Eine Ofentemperatur von 350°F entspricht etwa 177°C und wird in Rezepten oft als 180°C angegeben. 25°C entsprechen 77°F und beschreiben einen angenehm warmen Tag. In Laboren ist 298.15 K gleich 25°C und wird häufig als Referenztemperatur verwendet.

Nutzen Sie unseren [Celsius-nach-Fahrenheit-Rechner](${convertLink('de', 'celsius-to-fahrenheit')}) oder den [Fahrenheit-nach-Celsius-Rechner](${convertLink('de', 'fahrenheit-to-celsius')}) für schnelle Umrechnungen.`,
      ru: `Перевод температур нужен в повседневных задачах чаще, чем кажется: в прогнозах погоды, рецептах, поездках, настройках отопления и научных расчетах. Основные шкалы — Цельсий, Фаренгейт и Кельвин.

## Три температурные шкалы

**Цельсий (°C)** используется в большинстве стран. При нормальном атмосферном давлении вода замерзает при 0°C и кипит при 100°C.

**Фаренгейт (°F)** чаще всего применяется в США. Вода замерзает при 32°F и кипит при 212°F, поэтому погодные значения в этой шкале выглядят гораздо выше привычных значений Цельсия.

**Кельвин (K)** — абсолютная научная шкала. 0 K соответствует абсолютному нулю. Кельвины используют в термодинамике, газовых законах и физике, потому что эта шкала удобна для расчетов без отрицательных температур.

## Основные формулы

- Цельсий в Фаренгейт: °F = (°C × 9/5) + 32
- Фаренгейт в Цельсий: °C = (°F − 32) × 5/9
- Цельсий в Кельвин: K = °C + 273.15
- Кельвин в Цельсий: °C = K − 273.15

## Быстрые ориентиры

| Цельсий | Фаренгейт | Кельвин | Ориентир |
|---|---|---|---|
| -40 | -40 | 233.15 | Одинаковое значение в °C и °F |
| 0 | 32 | 273.15 | Вода замерзает |
| 20 | 68 | 293.15 | Комнатная температура |
| 37 | 98.6 | 310.15 | Температура тела |
| 100 | 212 | 373.15 | Вода кипит |

## Практические примеры

Температура духовки 350°F равна примерно 177°C, поэтому в рецептах ее часто округляют до 180°C. Температура 25°C равна 77°F — это теплый комфортный день. В лабораторных расчетах 298.15 K соответствует 25°C и часто используется как стандартная комнатная температура.

Используйте наш [конвертер Цельсий в Фаренгейт](${convertLink('ru', 'celsius-to-fahrenheit')}) или [конвертер Фаренгейт в Цельсий](${convertLink('ru', 'fahrenheit-to-celsius')}) для мгновенного расчета.`,
      ar: `تحويل درجات الحرارة من أكثر تحويلات الوحدات استخدامًا في الحياة اليومية: الطقس، وصفات الطعام، السفر، التدفئة والتبريد، وكذلك الحسابات العلمية. المقاييس الأساسية هي سلسيوس وفارنهايت وكلفن.

## مقاييس الحرارة الثلاثة

**سلسيوس (°C)** هو المقياس المستخدم في معظم دول العالم. يتجمد الماء عند 0°C ويغلي عند 100°C عند الضغط الجوي القياسي.

**فارنهايت (°F)** يُستخدم أساسًا في الولايات المتحدة. يتجمد الماء عند 32°F ويغلي عند 212°F، لذلك تبدو أرقام الطقس بالفارنهايت أعلى بكثير من أرقام السلسيوس.

**كلفن (K)** هو المقياس العلمي المطلق. 0 K يمثل الصفر المطلق. يستخدم العلماء كلفن في الديناميكا الحرارية وقوانين الغازات لأنه مناسب للحسابات التي لا تستخدم درجات حرارة سالبة.

## الصيغ الأساسية

- من سلسيوس إلى فارنهايت: °F = (°C × 9/5) + 32
- من فارنهايت إلى سلسيوس: °C = (°F − 32) × 5/9
- من سلسيوس إلى كلفن: K = °C + 273.15
- من كلفن إلى سلسيوس: °C = K − 273.15

## مراجع سريعة

| سلسيوس | فارنهايت | كلفن | المعنى |
|---|---|---|---|
| -40 | -40 | 233.15 | نفس القيمة في °C و °F |
| 0 | 32 | 273.15 | تجمد الماء |
| 20 | 68 | 293.15 | درجة حرارة الغرفة |
| 37 | 98.6 | 310.15 | درجة حرارة الجسم |
| 100 | 212 | 373.15 | غليان الماء |

## أمثلة عملية

درجة فرن 350°F تساوي تقريبًا 177°C، وغالبًا ما تُقرب في الوصفات إلى 180°C. درجة 25°C تساوي 77°F، وهي أجواء دافئة ومريحة. في المختبرات، 298.15 K تساوي 25°C وتستخدم كثيرًا كدرجة حرارة مرجعية.

استخدم [محول سلسيوس إلى فارنهايت](${convertLink('ar', 'celsius-to-fahrenheit')}) أو [محول فارنهايت إلى سلسيوس](${convertLink('ar', 'fahrenheit-to-celsius')}) للحصول على نتيجة فورية.`,
      hi: `तापमान रूपांतरण रोज़मर्रा की सबसे आम इकाई गणनाओं में से एक है। मौसम, खाना पकाने, यात्रा, एयर कंडीशनिंग, हीटिंग और विज्ञान में सेल्सियस, फ़ारेनहाइट और केल्विन तीनों का उपयोग होता है।

## तीन तापमान पैमाने

**सेल्सियस (°C)** अधिकांश देशों में उपयोग किया जाता है। मानक वायुदाब पर पानी 0°C पर जमता है और 100°C पर उबलता है।

**फ़ारेनहाइट (°F)** मुख्य रूप से संयुक्त राज्य अमेरिका में उपयोग होता है। पानी 32°F पर जमता है और 212°F पर उबलता है। इसलिए अमेरिकी मौसम पूर्वानुमान के तापमान सेल्सियस की तुलना में अधिक बड़े दिखते हैं।

**केल्विन (K)** वैज्ञानिक और निरपेक्ष तापमान पैमाना है। 0 K को परम शून्य कहा जाता है। गैस नियम, ऊष्मागतिकी और भौतिकी की गणनाओं में केल्विन बहुत उपयोगी है क्योंकि इसमें नकारात्मक तापमान नहीं आते।

## मुख्य सूत्र

- सेल्सियस से फ़ारेनहाइट: °F = (°C × 9/5) + 32
- फ़ारेनहाइट से सेल्सियस: °C = (°F − 32) × 5/9
- सेल्सियस से केल्विन: K = °C + 273.15
- केल्विन से सेल्सियस: °C = K − 273.15

## त्वरित संदर्भ

| सेल्सियस | फ़ारेनहाइट | केल्विन | अर्थ |
|---|---|---|---|
| -40 | -40 | 233.15 | °C और °F में समान मान |
| 0 | 32 | 273.15 | पानी जमता है |
| 20 | 68 | 293.15 | कमरे का तापमान |
| 37 | 98.6 | 310.15 | शरीर का तापमान |
| 100 | 212 | 373.15 | पानी उबलता है |

## व्यावहारिक उदाहरण

350°F का ओवन तापमान लगभग 177°C होता है, इसलिए कई व्यंजनों में इसे 180°C लिखा जाता है। 25°C बराबर 77°F है, जो एक सुखद गर्म दिन के लिए सामान्य है। प्रयोगशाला में 298.15 K बराबर 25°C होता है और इसे अक्सर मानक कमरे के तापमान के रूप में लिया जाता है।

तुरंत गणना के लिए हमारा [सेल्सियस से फ़ारेनहाइट कनवर्टर](${convertLink('hi', 'celsius-to-fahrenheit')}) या [फ़ारेनहाइट से सेल्सियस कनवर्टर](${convertLink('hi', 'fahrenheit-to-celsius')}) उपयोग करें।`,
      it: `La conversione della temperatura è una delle conversioni di unità più comuni: meteo, ricette, viaggi, riscaldamento, climatizzazione e calcoli scientifici usano spesso scale diverse. Le tre scale principali sono Celsius, Fahrenheit e Kelvin.

## Le tre scale di temperatura

**Celsius (°C)** è la scala usata nella maggior parte dei paesi. L'acqua congela a 0°C e bolle a 100°C alla pressione atmosferica standard.

**Fahrenheit (°F)** è usata soprattutto negli Stati Uniti. L'acqua congela a 32°F e bolle a 212°F, quindi le previsioni meteo americane mostrano numeri molto più alti rispetto al Celsius.

**Kelvin (K)** è la scala scientifica assoluta. 0 K corrisponde allo zero assoluto. Kelvin è usato in termodinamica, nelle leggi dei gas e in fisica perché evita temperature negative nelle formule.

## Formule principali

- Da Celsius a Fahrenheit: °F = (°C × 9/5) + 32
- Da Fahrenheit a Celsius: °C = (°F − 32) × 5/9
- Da Celsius a Kelvin: K = °C + 273.15
- Da Kelvin a Celsius: °C = K − 273.15

## Riferimenti rapidi

| Celsius | Fahrenheit | Kelvin | Riferimento |
|---|---|---|---|
| -40 | -40 | 233.15 | Stesso valore in °C e °F |
| 0 | 32 | 273.15 | L'acqua congela |
| 20 | 68 | 293.15 | Temperatura ambiente |
| 37 | 98.6 | 310.15 | Temperatura corporea |
| 100 | 212 | 373.15 | L'acqua bolle |

## Esempi pratici

Una temperatura del forno di 350°F equivale a circa 177°C, spesso arrotondata a 180°C nelle ricette. 25°C corrispondono a 77°F, una giornata piacevolmente calda. In laboratorio, 298.15 K equivalgono a 25°C e sono spesso usati come temperatura ambiente di riferimento.

Usa il nostro [convertitore da Celsius a Fahrenheit](${convertLink('it', 'celsius-to-fahrenheit')}) o il [convertitore da Fahrenheit a Celsius](${convertLink('it', 'fahrenheit-to-celsius')}) per risultati immediati.`,
    },
  },

  // ──────── 2. Length Units ────────
  {
    slug: 'length-units',
    title: {
      en: 'Length Unit Conversion: How Far Apart Are Miles, Kilometers, and Nautical Miles?',
      zh: '长度单位换算：英里、公里、海里到底差多少？',
      ja: '長さの単位変換：マイル、キロメートル、海里の違い',
      ko: '길이 단위 변환: 마일, 킬로미터, 해리는 얼마나 다를까?',
      es: 'Conversión de Unidades de Longitud: ¿Cuánto Difieren Millas, Kilómetros y Millas Náuticas?',
      pt: 'Conversão de Unidades de Comprimento: Qual a Diferença entre Milhas, Quilômetros e Milhas Náuticas?',
      fr: 'Conversion des unités de longueur : miles, kilomètres et milles nautiques',
      de: 'Längeneinheiten umrechnen: Meilen, Kilometer und Seemeilen',
      ru: 'Перевод единиц длины: мили, километры и морские мили',
      ar: 'تحويل وحدات الطول: الأميال والكيلومترات والأميال البحرية',
      hi: 'लंबाई इकाई रूपांतरण: मील, किलोमीटर और नॉटिकल माइल',
      it: 'Conversione delle unità di lunghezza: miglia, chilometri e miglia nautiche',
    },
    description: {
      en: 'A comprehensive guide to length unit conversions. Learn the differences between metric and imperial length units with formulas, tables, and practical examples.',
      zh: '长度单位换算全面指南。通过公式、表格和实用示例了解公制和英制长度单位的区别。',
      ja: '長さの単位変換の包括的ガイド。公式、表、実用的な例でメートル法とヤードポンド法の長さ単位の違いを学びます。',
      ko: '길이 단위 변환 종합 가이드. 공식, 표 및 실용적인 예제를 통해 미터법과 야드파운드법 길이 단위의 차이를 알아보세요.',
      es: 'Una guía completa de conversiones de unidades de longitud. Aprende las diferencias entre unidades métricas e imperiales con fórmulas, tablas y ejemplos prácticos.',
      pt: 'Um guia completo para conversões de unidades de comprimento. Aprenda as diferenças entre unidades métricas e imperiais com fórmulas, tabelas e exemplos práticos.',
      fr: 'Guide pratique des conversions de longueur, avec formules, repères et exemples pour passer entre unités métriques, impériales et nautiques.',
      de: 'Praxisleitfaden zur Längenumrechnung mit Formeln, Vergleichswerten und Beispielen für metrische, imperiale und nautische Einheiten.',
      ru: 'Практическое руководство по переводу длины с формулами, ориентирами и примерами для метрических, имперских и морских единиц.',
      ar: 'دليل عملي لتحويل وحدات الطول مع الصيغ والأمثلة للمقارنة بين النظام المتري والإنجليزي والبحري.',
      hi: 'लंबाई रूपांतरण की व्यावहारिक गाइड, जिसमें मीट्रिक, इम्पीरियल और नॉटिकल इकाइयों के सूत्र, तालिकाएं और उदाहरण शामिल हैं।',
      it: 'Guida pratica alla conversione delle lunghezze con formule, riferimenti ed esempi per unità metriche, imperiali e nautiche.',
    },
    date: '2025-01-18',
    body: {
      en: `Length measurement is fundamental to human civilization. From ancient cubits used by the Egyptians to build the pyramids to modern laser interferometry used to detect gravitational waves, our ability to measure distance has shaped architecture, navigation, science, and everyday life. Today, two major systems dominate: the metric system (millimeters, centimeters, meters, kilometers) and the imperial/US customary system (inches, feet, yards, miles). Additionally, nautical miles remain essential for maritime and aviation navigation.

## The Metric System (SI)

The metric system is the international standard for length measurement. It is based on the meter, defined as the distance light travels in a vacuum in 1/299,792,458 of a second. This definition, adopted in 1983, ties length measurement to a fundamental physical constant — the speed of light — guaranteeing universal reproducibility.

| Unit | Symbol | Equivalent in Meters | Common Uses |
|---|---|---|---|
| Millimeter | mm | 0.001 | Small dimensions, rainfall, engineering tolerances |
| Centimeter | cm | 0.01 | Body measurements, everyday objects, school supplies |
| Meter | m | 1 | Construction, sports, room dimensions, fabric |
| Kilometer | km | 1000 | Road distances, geography, marathon races |

## The Imperial/US Customary System

The imperial system, still widely used in the United States and to some extent in the UK, has its roots in Roman and Anglo-Saxon units. Unlike the metric system's clean decimal relationships, imperial units use varied conversion factors — 12 inches to a foot, 3 feet to a yard, 1,760 yards to a mile.

| Unit | Symbol | Equivalent in Meters | Common Uses |
|---|---|---|---|
| Inch | in | 0.0254 (exact) | Screen sizes (diagonal), lumber dimensions, clothing sizes |
| Foot | ft | 0.3048 (exact) | Human height, room dimensions, aviation altitude, construction |
| Yard | yd | 0.9144 (exact) | American football field dimensions, fabric measurement, landscaping |
| Mile | mi | 1609.344 (exact) | Road distances in US/UK, running races |

## Nautical Miles

The nautical mile is unique — it is based on the Earth's circumference. One nautical mile equals one minute (1/60 of a degree) of latitude. This makes it invaluable for navigation because it correlates directly with coordinates on a map or chart. A speed of one nautical mile per hour is called a knot.

## Conversion Formulas

**Metric to Imperial**
- 1 cm = 0.393701 inches
- 1 meter = 3.28084 feet
- 1 km = 0.621371 miles
- 1 km = 0.539957 nautical miles

**Imperial to Metric**
- 1 inch = 2.54 cm (exact by international agreement since 1959)
- 1 foot = 0.3048 m (exact)
- 1 mile = 1.60934 km
- 1 nautical mile = 1.852 km (exact)

## Quick Conversion Table

| From | To | Multiply By |
|---|---|---|
| cm | inch | 0.393701 |
| inch | cm | 2.54 |
| meter | feet | 3.28084 |
| feet | meter | 0.3048 |
| km | mile | 0.621371 |
| mile | km | 1.60934 |
| nautical mile | km | 1.852 |
| km | nautical mile | 0.539957 |

## Practical Examples

**Running and Fitness**: A 5K run is 5 kilometers, which equals 3.1 miles. Marathon distance is 42.195 km or 26.2 miles. Treadmills often offer both unit systems — knowing the conversion helps you track your progress accurately.

**Traveling by Road**: In Europe, highway speed limits are in km/h (e.g., 130 km/h on French highways). In the US, speed limits are in mph (e.g., 65 mph on interstate highways). A car's odometer and GPS can usually switch between units. When renting a car abroad, understanding distance units is crucial for navigation.

**Aviation and Maritime**: Pilots and sailors use nautical miles for navigation. A flight from New York to London is approximately 3,000 nautical miles (about 5,556 km). The knot (nautical mile per hour) is the standard speed unit in aviation. When pilots file flight plans, all distances are calculated in nautical miles regardless of the country of departure.

Use our [Kilometers to Miles Converter](${convertLink('en', 'km-to-mile')}) or [Miles to Kilometers Converter](${convertLink('en', 'mile-to-km')}) for quick conversions.`,
      zh: `长度测量是人类文明的基础。从古埃及人建造金字塔使用的肘尺到现代用于探测引力波的激光干涉测量，我们测量距离的能力塑造了建筑、航海、科学和日常生活。如今，两大体系主导着世界：公制（毫米、厘米、米、千米）和英制/美制（英寸、英尺、码、英里）。此外，海里在海事和航空导航中仍然至关重要。

## 公制（国际单位制）

公制是长度测量的国际标准。以米为基础，定义为光在真空中1/299,792,458秒内传播的距离。这个1983年采用的定义将长度测量与基本物理常数——光速——联系起来，保证了普遍的再现性。

| 单位 | 符号 | 相当于多少米 | 常见用途 |
|---|---|---|---|
| 毫米 | mm | 0.001 | 小尺寸、降雨量、工程公差 |
| 厘米 | cm | 0.01 | 身体测量、日常物品 |
| 米 | m | 1 | 建筑、运动、房间尺寸 |
| 千米 | km | 1000 | 道路距离、地理距离 |

## 英制/美制

| 单位 | 符号 | 相当于多少米 | 常见用途 |
|---|---|---|---|
| 英寸 | in | 0.0254 | 屏幕尺寸、木材、服装 |
| 英尺 | ft | 0.3048 | 身高、房间尺寸、航空 |
| 码 | yd | 0.9144 | 足球场、布料测量 |
| 英里 | mi | 1609.344 | 美英道路距离 |

## 海里

海里基于地球周长。1海里等于1分纬度。这使得它在导航中不可或缺，因为它直接与地图或海图上的坐标相关。

## 换算公式

1厘米 = 0.393701英寸
1米 = 3.28084英尺
1千米 = 0.621371英里
1英寸 = 2.54厘米（精确）
1英尺 = 0.3048米（精确）
1海里 = 1.852千米

使用我们的[公里到英里换算器](https://unit.toolconv.com/zh/convert/km-to-mile/)进行快速换算。`,
      ja: `長さの測定は人類の文明の基盤です。古代エジプト人がピラミッド建設に使用したキュビットから、重力波検出に使用される現代のレーザー干渉計まで、距離を測定する能力は建築、航海、科学、日常生活を形作ってきました。

## 変換式

1 cm = 0.393701 インチ
1 m = 3.28084 フィート
1 km = 0.621371 マイル
1 インチ = 2.54 cm（正確）
1 フィート = 0.3048 m（正確）
1 海里 = 1.852 km

当社の[キロメートルからマイルへの変換ツール](${convertLink('ja', 'km-to-mile')})をご利用ください。`,
      ko: `길이 측정은 인류 문명의 기초입니다. 고대 이집트인들이 피라미드 건설에 사용한 규빗부터 중력파 감지에 사용되는 현대 레이저 간섭계까지, 거리를 측정하는 능력은 건축, 항해, 과학 및 일상생활을 형성해 왔습니다.

## 변환 공식

1 cm = 0.393701 인치
1 m = 3.28084 피트
1 km = 0.621371 마일
1 인치 = 2.54 cm (정확)
1 피트 = 0.3048 m (정확)
1 해리 = 1.852 km

[킬로미터에서 마일 변환기](${convertLink('ko', 'km-to-mile')})를 사용해보세요.`,
      es: `La medición de longitud es fundamental para la civilización humana. Desde los codos utilizados por los antiguos egipcios para construir las pirámides hasta la interferometría láser moderna utilizada para detectar ondas gravitacionales.

## Fórmulas de Conversión

1 cm = 0.393701 pulgadas
1 m = 3.28084 pies
1 km = 0.621371 millas
1 pulgada = 2.54 cm
1 milla náutica = 1.852 km

Use nuestro [Conversor de Kilómetros a Millas](${convertLink('es', 'km-to-mile')}).`,
      pt: `A medição de comprimento é fundamental para a civilização humana. Dos côvados usados pelos antigos egípcios para construir as pirâmides à interferometria laser moderna usada para detectar ondas gravitacionais.

## Fórmulas de Conversão

1 cm = 0,393701 polegadas
1 m = 3,28084 pés
1 km = 0,621371 milhas
1 polegada = 2,54 cm
1 milha náutica = 1,852 km

Use nosso [Conversor de Quilômetros para Milhas](${convertLink('pt', 'km-to-mile')}).`,
      fr: `Les conversions de longueur apparaissent partout : itinéraires, plans de construction, fiches produit, dimensions d'écran, sport et navigation. La difficulté vient du fait que les systèmes ne suivent pas tous la même logique. Le système métrique est décimal, alors que les unités impériales utilisent des facteurs historiques comme 12 pouces par pied ou 1 760 yards par mile.

## Les familles d'unités

**Système métrique** : millimètre, centimètre, mètre et kilomètre. Il est utilisé dans la plupart des pays et convient bien aux calculs rapides, car chaque changement d'échelle repose sur des puissances de 10.

**Système impérial ou américain** : pouce, pied, yard et mile. Il reste courant aux États-Unis, dans certains usages britanniques, dans les tailles d'écran, l'aviation et de nombreux documents techniques.

**Mille nautique** : il vaut exactement 1,852 km. Il est utilisé en mer et dans l'aviation parce qu'il est lié aux coordonnées géographiques.

## Formules essentielles

- 1 pouce = 2,54 cm
- 1 pied = 0,3048 m
- 1 yard = 0,9144 m
- 1 mile = 1,609344 km
- 1 km = 0,621371 mile
- 1 mille nautique = 1,852 km

## Repères rapides

| Situation | Valeur métrique | Valeur impériale approximative |
|---|---|---|
| Écran de 13 pouces | 33,02 cm | 13 in |
| Course de 5 km | 5 km | 3,11 mi |
| Marathon | 42,195 km | 26,22 mi |
| Altitude de 10 000 pieds | 3 048 m | 10 000 ft |

## Exemples pratiques

Pour les voyages, une distance de 100 miles représente environ 160,9 km. Pour la course à pied, 5 km équivalent à un peu plus de 3 miles. Pour les plans de maison, 12 feet correspondent à 3,6576 m, ce qui peut changer l'estimation des surfaces si vous arrondissez trop tôt.

Utilisez le [convertisseur kilomètres vers miles](${convertLink('fr', 'km-to-mile')}) ou le [convertisseur miles vers kilomètres](${convertLink('fr', 'mile-to-km')}) pour vérifier rapidement une distance.`,
      de: `Längenumrechnungen begegnen Ihnen bei Reisen, Bauplänen, Produktmaßen, Bildschirmdiagonalen, Sportdaten und Navigation. Die eigentliche Schwierigkeit liegt darin, dass die Systeme unterschiedlich aufgebaut sind. Das metrische System ist dezimal, während imperiale Einheiten historische Faktoren wie 12 Zoll pro Fuß oder 1.760 Yards pro Meile verwenden.

## Die wichtigsten Einheitengruppen

**Metrisches System**: Millimeter, Zentimeter, Meter und Kilometer. Es ist international verbreitet und besonders leicht zu rechnen, weil jede Stufe auf Zehnerpotenzen basiert.

**Imperiales und US-System**: Zoll, Fuß, Yard und Meile. Es ist vor allem in den USA, bei Bildschirmgrößen, in Teilen der Luftfahrt und in vielen technischen Dokumenten üblich.

**Seemeile**: Eine Seemeile entspricht genau 1,852 km. Sie wird in der See- und Luftnavigation verwendet, weil sie direkt mit geografischen Koordinaten zusammenhängt.

## Wichtige Formeln

- 1 Zoll = 2,54 cm
- 1 Fuß = 0,3048 m
- 1 Yard = 0,9144 m
- 1 Meile = 1,609344 km
- 1 km = 0,621371 Meilen
- 1 Seemeile = 1,852 km

## Schnelle Orientierung

| Situation | Metrischer Wert | Ungefährer imperialer Wert |
|---|---|---|
| 13-Zoll-Display | 33,02 cm | 13 in |
| 5-km-Lauf | 5 km | 3,11 mi |
| Marathon | 42,195 km | 26,22 mi |
| 10.000 Fuß Flughöhe | 3.048 m | 10.000 ft |

## Praxisbeispiele

Auf Reisen entsprechen 100 Meilen etwa 160,9 km. Beim Laufen sind 5 km etwas mehr als 3 Meilen. Bei Bauplänen entsprechen 12 feet genau 3,6576 m, daher sollten Maße erst am Ende gerundet werden.

Nutzen Sie den [Kilometer-in-Meilen-Rechner](${convertLink('de', 'km-to-mile')}) oder den [Meilen-in-Kilometer-Rechner](${convertLink('de', 'mile-to-km')}) für eine schnelle Prüfung.`,
      ru: `Перевод длины нужен в маршрутах, строительных планах, характеристиках товаров, размерах экранов, спорте и навигации. Сложность в том, что системы устроены по-разному: метрическая система десятичная, а имперская использует исторические коэффициенты, например 12 дюймов в футе и 1 760 ярдов в миле.

## Основные группы единиц

**Метрическая система**: миллиметр, сантиметр, метр и километр. Она используется в большинстве стран и удобна для расчетов, потому что переходы основаны на степенях числа 10.

**Имперская и американская система**: дюйм, фут, ярд и миля. Она часто встречается в США, в размерах экранов, авиации и технической документации.

**Морская миля**: ровно 1,852 км. Эта единица применяется в морской и авиационной навигации, потому что связана с географическими координатами.

## Важные формулы

- 1 дюйм = 2,54 см
- 1 фут = 0,3048 м
- 1 ярд = 0,9144 м
- 1 миля = 1,609344 км
- 1 км = 0,621371 мили
- 1 морская миля = 1,852 км

## Быстрые ориентиры

| Ситуация | Метрическое значение | Примерное имперское значение |
|---|---|---|
| Экран 13 дюймов | 33,02 см | 13 in |
| Забег 5 км | 5 км | 3,11 mi |
| Марафон | 42,195 км | 26,22 mi |
| Высота 10 000 футов | 3 048 м | 10 000 ft |

## Практические примеры

В поездках 100 миль равны примерно 160,9 км. Для бега 5 км — это немного больше 3 миль. В строительных чертежах 12 feet равны 3,6576 м, поэтому лучше округлять только итоговый результат.

Используйте [конвертер километров в мили](${convertLink('ru', 'km-to-mile')}) или [конвертер миль в километры](${convertLink('ru', 'mile-to-km')}) для быстрой проверки расстояния.`,
      ar: `تظهر تحويلات الطول في السفر والمخططات الهندسية ومواصفات المنتجات وأحجام الشاشات والرياضة والملاحة. سبب الالتباس أن الأنظمة لا تستخدم المنطق نفسه: النظام المتري عشري، بينما يستخدم النظام الإنجليزي عوامل تاريخية مثل 12 بوصة في القدم و1,760 ياردة في الميل.

## مجموعات الوحدات الأساسية

**النظام المتري**: المليمتر والسنتيمتر والمتر والكيلومتر. وهو مناسب للحسابات السريعة لأن الانتقال بين الوحدات يعتمد على مضاعفات الرقم 10.

**النظام الإنجليزي أو الأمريكي**: البوصة والقدم والياردة والميل. يظهر كثيراً في الولايات المتحدة، وأحجام الشاشات، والطيران، وبعض المستندات الفنية.

**الميل البحري**: يساوي بالضبط 1.852 كيلومتر. ويستخدم في الملاحة البحرية والجوية لأنه مرتبط بالإحداثيات الجغرافية.

## صيغ مهمة

- 1 بوصة = 2.54 سم
- 1 قدم = 0.3048 م
- 1 ياردة = 0.9144 م
- 1 ميل = 1.609344 كم
- 1 كم = 0.621371 ميل
- 1 ميل بحري = 1.852 كم

## مراجع سريعة

| الحالة | القيمة المترية | القيمة الإنجليزية التقريبية |
|---|---|---|
| شاشة 13 بوصة | 33.02 سم | 13 in |
| سباق 5 كم | 5 كم | 3.11 mi |
| ماراثون | 42.195 كم | 26.22 mi |
| ارتفاع 10,000 قدم | 3,048 م | 10,000 ft |

## أمثلة عملية

في السفر، 100 ميل تساوي حوالي 160.9 كم. في الجري، 5 كم تزيد قليلاً على 3 أميال. وفي المخططات، 12 feet تساوي 3.6576 م، لذلك من الأفضل تأجيل التقريب إلى نهاية الحساب.

استخدم [محول الكيلومترات إلى أميال](${convertLink('ar', 'km-to-mile')}) أو [محول الأميال إلى كيلومترات](${convertLink('ar', 'mile-to-km')}) للتحقق من المسافة بسرعة.`,
      hi: `लंबाई रूपांतरण यात्रा, निर्माण योजनाओं, उत्पाद माप, स्क्रीन आकार, खेल और नेविगेशन में बार-बार काम आता है। कठिनाई इसलिए होती है क्योंकि सभी प्रणालियां एक जैसी नहीं हैं। मीट्रिक प्रणाली दशमलव आधारित है, जबकि इम्पीरियल प्रणाली में 12 इंच = 1 फुट और 1,760 यार्ड = 1 मील जैसे ऐतिहासिक गुणांक हैं।

## मुख्य इकाई परिवार

**मीट्रिक प्रणाली**: मिलीमीटर, सेंटीमीटर, मीटर और किलोमीटर। यह अधिकतर देशों में उपयोग होती है और गणना में आसान है क्योंकि हर चरण 10 के गुणकों पर आधारित है।

**इम्पीरियल या अमेरिकी प्रणाली**: इंच, फुट, यार्ड और मील। यह अमेरिका, स्क्रीन आकार, विमानन और कई तकनीकी दस्तावेजों में आम है।

**नॉटिकल माइल**: यह ठीक 1.852 किमी के बराबर है। समुद्री और हवाई नेविगेशन में इसका उपयोग होता है क्योंकि यह भौगोलिक निर्देशांकों से जुड़ा है।

## जरूरी सूत्र

- 1 इंच = 2.54 सेमी
- 1 फुट = 0.3048 मी
- 1 यार्ड = 0.9144 मी
- 1 मील = 1.609344 किमी
- 1 किमी = 0.621371 मील
- 1 नॉटिकल माइल = 1.852 किमी

## त्वरित संदर्भ

| स्थिति | मीट्रिक मान | लगभग इम्पीरियल मान |
|---|---|---|
| 13 इंच स्क्रीन | 33.02 सेमी | 13 in |
| 5 किमी दौड़ | 5 किमी | 3.11 mi |
| मैराथन | 42.195 किमी | 26.22 mi |
| 10,000 फुट ऊंचाई | 3,048 मी | 10,000 ft |

## व्यावहारिक उदाहरण

यात्रा में 100 मील लगभग 160.9 किमी होते हैं। दौड़ में 5 किमी 3 मील से थोड़ा अधिक होता है। निर्माण ड्राइंग में 12 feet ठीक 3.6576 मी होते हैं, इसलिए सटीक परिणाम के लिए अंत में ही राउंड करना बेहतर है।

तेज परिणाम के लिए [किलोमीटर से मील कनवर्टर](${convertLink('hi', 'km-to-mile')}) या [मील से किलोमीटर कनवर्टर](${convertLink('hi', 'mile-to-km')}) का उपयोग करें।`,
      it: `Le conversioni di lunghezza servono in viaggi, disegni tecnici, schede prodotto, dimensioni degli schermi, sport e navigazione. La difficoltà nasce dal fatto che i sistemi non seguono la stessa logica: il sistema metrico è decimale, mentre le unità imperiali usano fattori storici come 12 pollici per piede e 1.760 yard per miglio.

## Famiglie principali di unità

**Sistema metrico**: millimetro, centimetro, metro e chilometro. È usato nella maggior parte dei paesi ed è semplice da calcolare perché ogni passaggio si basa su potenze di 10.

**Sistema imperiale o statunitense**: pollice, piede, iarda e miglio. È comune negli Stati Uniti, nelle dimensioni degli schermi, in alcuni contesti aeronautici e in molti documenti tecnici.

**Miglio nautico**: equivale esattamente a 1,852 km. Si usa nella navigazione marittima e aerea perché è collegato alle coordinate geografiche.

## Formule essenziali

- 1 pollice = 2,54 cm
- 1 piede = 0,3048 m
- 1 iarda = 0,9144 m
- 1 miglio = 1,609344 km
- 1 km = 0,621371 miglia
- 1 miglio nautico = 1,852 km

## Riferimenti rapidi

| Situazione | Valore metrico | Valore imperiale approssimativo |
|---|---|---|
| Schermo da 13 pollici | 33,02 cm | 13 in |
| Corsa da 5 km | 5 km | 3,11 mi |
| Maratona | 42,195 km | 26,22 mi |
| Quota di 10.000 piedi | 3.048 m | 10.000 ft |

## Esempi pratici

In viaggio, 100 miglia corrispondono a circa 160,9 km. Nella corsa, 5 km sono poco più di 3 miglia. Nei disegni edilizi, 12 feet equivalgono a 3,6576 m, quindi conviene arrotondare solo il risultato finale.

Usa il [convertitore da chilometri a miglia](${convertLink('it', 'km-to-mile')}) o il [convertitore da miglia a chilometri](${convertLink('it', 'mile-to-km')}) per controllare rapidamente una distanza.`,
    },
  },

  // ──────── 3. Kitchen Conversions ────────
  {
    slug: 'kitchen-conversions',
    title: {
      en: 'Kitchen & Baking Unit Conversions: Cups, Spoons, Grams, Milliliters Made Simple',
      zh: '厨房烘焙单位换算：杯、勺、克、毫升一次搞懂',
      ja: 'キッチン・ベーキング単位変換：カップ、スプーン、グラム、ミリリットルを簡単に',
      ko: '주방 및 베이킹 단위 변환: 컵, 스푼, 그램, 밀리리터 한 번에 이해하기',
      es: 'Conversiones de Cocina y Repostería: Tazas, Cucharas, Gramos, Mililitros Hecho Simple',
      pt: 'Conversões de Cozinha e Confeitaria: Xícaras, Colheres, Gramas, Mililitros Simplificadas',
      fr: 'Conversions cuisine et pâtisserie : tasses, cuillères, grammes et millilitres',
      de: 'Küchen- und Backumrechnung: Tassen, Löffel, Gramm und Milliliter',
      ru: 'Кухонные и пекарские меры: чашки, ложки, граммы и миллилитры',
      ar: 'تحويلات المطبخ والخبز: الأكواب والملاعق والغرامات والملليلترات',
      hi: 'रसोई और बेकिंग रूपांतरण: कप, चम्मच, ग्राम और मिलीलीटर',
      it: 'Conversioni in cucina e pasticceria: tazze, cucchiai, grammi e millilitri',
    },
    description: {
      en: 'Never ruin a recipe again. Learn how to convert between volume and weight measurements for cooking and baking, with ingredient-specific density guides.',
      zh: '再也不会搞砸食谱。学习烹饪和烘焙中体积与重量测量的换算，附带食材密度指南。',
      ja: 'もうレシピを台無しにしない。料理とベーキングのための体積と重量の変換方法を、食材別の密度ガイド付きで学びます。',
      ko: '더 이상 레시피를 망치지 마세요. 요리와 베이킹을 위한 부피와 무게 측정 간 변환 방법을 식재료별 밀도 가이드와 함께 알아보세요.',
      es: 'Nunca arruines una receta otra vez. Aprende a convertir entre medidas de volumen y peso para cocinar y hornear, con guías de densidad específicas por ingrediente.',
      pt: 'Nunca mais estrague uma receita. Aprenda a converter entre medidas de volume e peso para cozinhar e assar, com guias de densidade específicas por ingrediente.',
      fr: 'Convertissez les mesures de cuisine entre volume et poids avec des repères pour farine, sucre, beurre, lait et autres ingrédients courants.',
      de: 'Rechnen Sie Küchenmaße zwischen Volumen und Gewicht um, mit Richtwerten für Mehl, Zucker, Butter, Milch und häufige Zutaten.',
      ru: 'Переводите кухонные меры между объемом и весом с ориентирами для муки, сахара, масла, молока и других ингредиентов.',
      ar: 'حوّل مقادير الطبخ بين الحجم والوزن مع مراجع للدقيق والسكر والزبدة والحليب والمكونات الشائعة.',
      hi: 'आटा, चीनी, मक्खन, दूध और आम सामग्री के लिए संदर्भों के साथ रसोई माप को आयतन और वजन के बीच बदलें।',
      it: 'Converti le misure da cucina tra volume e peso con riferimenti per farina, zucchero, burro, latte e altri ingredienti comuni.',
    },
    date: '2025-01-22',
    body: {
      en: `Kitchen measurements can be surprisingly complex. A cup of flour weighs differently than a cup of sugar, and a tablespoon of butter is measured differently in different countries. Understanding these conversions is the key to consistent cooking and baking results. This guide covers all the essential kitchen conversions you need to confidently follow any recipe from anywhere in the world.

## Volume Measurements

### US Customary Volume Units
- 1 teaspoon (tsp) = 4.92892 mL
- 1 tablespoon (tbsp) = 14.7868 mL = 3 tsp
- 1 fluid ounce (fl oz) = 29.5735 mL = 2 tbsp
- 1 cup = 236.588 mL = 8 fl oz
- 1 pint (pt) = 473.176 mL = 2 cups
- 1 quart (qt) = 946.353 mL = 2 pints
- 1 gallon (gal) = 3.78541 L = 4 quarts

### Metric Volume Units
- 1 milliliter (mL) = 1 cubic centimeter
- 1 liter (L) = 1000 mL
- 1 deciliter (dL) = 100 mL

## Weight Measurements

### US to Metric Weight
- 1 ounce (oz) = 28.3495 grams
- 1 pound (lb) = 453.592 grams = 16 oz

### Metric Weight
- 1 gram (g) = 0.035274 oz
- 1 kilogram (kg) = 2.20462 lb

## Ingredient Density Reference

Different ingredients have significantly different densities. This is why professional bakers prefer weighing ingredients rather than using volume measures.

| Ingredient | 1 US Cup (grams) | 1 tbsp (grams) | 1 tsp (grams) |
|---|---|---|---|
| All-purpose flour | 120-125 | 7.5-8 | 2.5-3 |
| Granulated sugar | 200-210 | 12.5 | 4.2 |
| Brown sugar (packed) | 220 | 13.8 | 4.6 |
| Butter | 227 (2 sticks) | 14.2 | 4.7 |
| Honey | 340 | 21 | 7 |
| Milk | 245 | 15 | 5 |
| Olive oil | 218 | 13.6 | 4.5 |
| Cocoa powder | 85-100 | 5.3-6.3 | 1.8-2.1 |
| Rice (uncooked) | 190 | 11.9 | 4 |
| Rolled oats | 90-100 | 5.6-6.3 | 1.9-2.1 |

## International Differences

### Cup Sizes Worldwide
- **US cup**: 236.6 mL (8 fl oz) — standard in North America
- **Metric cup** (Australia, NZ): 250 mL — slightly larger
- **Japanese cup**: 200 mL — common in Japanese recipes and rice cookers
- **UK cup**: 284 mL (rare) — found in older British recipes

### Spoon Sizes
- **US tablespoon**: 14.8 mL
- **UK tablespoon**: 15 mL
- **Australian tablespoon**: 20 mL — important to note!
- **US/UK teaspoon**: ~5 mL

## Practical Tips

**Measuring Dry Ingredients**: For flour, spoon it into your measuring cup and level with a straight edge. Scooping directly can compress the flour, adding up to 20% more. This is the single most common baking mistake.

**Measuring Liquid Ingredients**: Use a clear glass or plastic measuring cup with a spout. Place it on a flat surface and read at eye level. The meniscus (the slight curve of the liquid surface) should be at the line.

**Butter Measurements**: In the US, butter is sold in sticks with tablespoon and cup markings. 1 stick = 1/2 cup = 8 tbsp = 113 g. In Europe, butter is typically sold in 250 g or 500 g blocks.

Use our [Cups to Milliliters Converter](${convertLink('en', 'cup-to-ml')}) and [Grams to Ounces Converter](${convertLink('en', 'g-to-oz')}) for quick kitchen conversions.`,
      zh: `厨房测量可能出奇地复杂。一杯面粉的重量与一杯糖不同，一汤匙黄油在不同国家的测量方式也不同。理解这些换算是获得一致烹饪和烘焙效果的关键。

## 体积测量

**美制体积单位**：1茶匙（tsp）= 4.92892 mL，1汤匙（tbsp）= 14.7868 mL = 3茶匙，1液盎司（fl oz）= 29.5735 mL，1杯（cup）= 236.588 mL，1品脱（pt）= 473.176 mL，1夸脱（qt）= 946.353 mL，1加仑（gal）= 3.78541 L。

## 食材密度参考

| 食材 | 1美制杯（克） | 1汤匙（克） |
|---|---|---|
| 中筋面粉 | 120-125 | 7.5-8 |
| 白砂糖 | 200-210 | 12.5 |
| 红糖（压实） | 220 | 13.8 |
| 黄油 | 227 | 14.2 |
| 蜂蜜 | 340 | 21 |
| 牛奶 | 245 | 15 |

## 国际差异

**杯容量**：美制杯236.6 mL，公制杯250 mL，日本杯200 mL。**汤匙**：美制14.8 mL，英制15 mL，澳大利亚20 mL。

**实用技巧**：量面粉时应勺入杯中并用刮刀刮平，直接舀取会使面粉压缩导致多出20%。液体应放在平坦表面在视线水平处读数。

使用我们的[杯到毫升换算器](https://unit.toolconv.com/zh/convert/cup-to-ml/)和[克到盎司换算器](https://unit.toolconv.com/zh/convert/g-to-oz/)进行快速厨房换算。`,
      ja: `キッチンの計量は驚くほど複雑です。小麦粉1カップと砂糖1カップでは重さが異なり、大さじ1杯のバターの測り方も国によって異なります。これらの変換を理解することが、一貫した料理とベーキングの結果への鍵です。

## 体積計量

小さじ1 = 4.92892 mL、大さじ1 = 14.7868 mL、1カップ（米国）= 236.6 mL、1カップ（日本）= 200 mL、1パイント = 473.176 mL。

## 食材の密度

小麦粉1カップ = 120-125g、グラニュー糖 = 200-210g、バター = 227g、牛乳 = 245g、はちみつ = 340g。

## 国際的な違い

**カップサイズ**：米国236.6 mL、メートル法250 mL、日本200 mL。**大さじ**：米国14.8 mL、英国15 mL、オーストラリア20 mL。

当社の[カップからミリリットルへの変換ツール](${convertLink('ja', 'cup-to-ml')})をご利用ください。`,
      ko: `주방 계량은 놀라울 정도로 복잡할 수 있습니다. 밀가루 한 컵과 설탕 한 컵의 무게가 다르고, 버터 한 테이블스푼을 계량하는 방식도 국가마다 다릅니다.

## 재료 밀도 참조

밀가루 1컵 = 120-125g, 백설탕 = 200-210g, 버터 = 227g, 우유 = 245g, 꿀 = 340g.

## 국가별 차이

**컵 크기**：미국 236.6 mL, 미터법 250 mL, 일본 200 mL. **테이블스푼**：미국 14.8 mL, 영국 15 mL, 호주 20 mL.

[컵에서 밀리리터 변환기](${convertLink('ko', 'cup-to-ml')})를 사용해보세요.`,
      es: `Las mediciones en la cocina pueden ser sorprendentemente complejas. Una taza de harina pesa diferente que una taza de azúcar, y una cucharada de mantequilla se mide de manera diferente en distintos países.

## Referencia de Densidad de Ingredientes

Harina 1 taza = 120-125g, Azúcar = 200-210g, Mantequilla = 227g, Leche = 245g, Miel = 340g.

## Diferencias Internacionales

**Tazas**：EE.UU. 236.6 mL, métrica 250 mL, Japón 200 mL. **Cucharadas**：EE.UU. 14.8 mL, RU 15 mL, Australia 20 mL.

Use nuestro [Conversor de Tazas a Mililitros](${convertLink('es', 'cup-to-ml')}).`,
      pt: `As medições na cozinha podem ser surpreendentemente complexas. Uma xícara de farinha pesa diferente de uma xícara de açúcar, e uma colher de sopa de manteiga é medida de forma diferente em diferentes países.

## Referência de Densidade de Ingredientes

Farinha 1 xícara = 120-125g, Açúcar = 200-210g, Manteiga = 227g, Leite = 245g, Mel = 340g.

## Diferenças Internacionais

**Xícaras**：EUA 236.6 mL, métrica 250 mL, Japão 200 mL. **Colheres**：EUA 14.8 mL, RU 15 mL, Austrália 20 mL.

Use nosso [Conversor de Xícaras para Mililitros](${convertLink('pt', 'cup-to-ml')}).`,
      fr: `Les mesures de cuisine sont moins simples qu'elles n'en ont l'air. Une tasse de farine ne pèse pas comme une tasse de sucre, et une cuillère à soupe peut varier selon le pays. Pour obtenir un résultat régulier en pâtisserie, il faut distinguer les mesures de volume des mesures de poids.

## Volumes courants

- 1 cuillère à café = environ 5 mL
- 1 cuillère à soupe US = 14,8 mL
- 1 cuillère à soupe métrique = 15 mL
- 1 cuillère à soupe australienne = 20 mL
- 1 tasse US = 236,6 mL
- 1 tasse métrique = 250 mL
- 1 tasse japonaise = 200 mL

## Poids et densité des ingrédients

| Ingrédient | 1 tasse US | 1 cuillère à soupe |
|---|---|---|
| Farine tout usage | 120-125 g | 7,5-8 g |
| Sucre blanc | 200-210 g | 12,5 g |
| Sucre brun tassé | 220 g | 13,8 g |
| Beurre | 227 g | 14,2 g |
| Lait | 245 g | 15 g |
| Miel | 340 g | 21 g |

## Conseils pratiques

Pour la farine, remplissez la tasse à la cuillère puis nivelez avec une lame droite. Plonger la tasse directement dans le paquet compacte la farine et peut ajouter beaucoup trop de poids. Pour les liquides, posez le verre doseur sur une surface plane et lisez à hauteur des yeux.

En pâtisserie, pesez les ingrédients critiques quand c'est possible. Les volumes restent pratiques pour l'eau, le lait et l'huile, mais le poids donne de meilleurs résultats pour la farine, le cacao et les sucres.

Utilisez le [convertisseur tasses vers millilitres](${convertLink('fr', 'cup-to-ml')}) ou le [convertisseur grammes vers onces](${convertLink('fr', 'g-to-oz')}) pour adapter rapidement une recette.`,
      de: `Küchenmaße wirken einfach, sind aber oft fehleranfällig. Eine Tasse Mehl wiegt anders als eine Tasse Zucker, und ein Esslöffel hat je nach Land nicht immer dasselbe Volumen. Für gleichmäßige Backergebnisse müssen Volumen und Gewicht sauber unterschieden werden.

## Häufige Volumenmaße

- 1 Teelöffel = etwa 5 mL
- 1 US-Esslöffel = 14,8 mL
- 1 metrischer Esslöffel = 15 mL
- 1 australischer Esslöffel = 20 mL
- 1 US-Cup = 236,6 mL
- 1 metrischer Cup = 250 mL
- 1 japanischer Cup = 200 mL

## Gewicht und Zutatendichte

| Zutat | 1 US-Cup | 1 Esslöffel |
|---|---|---|
| Weizenmehl | 120-125 g | 7,5-8 g |
| Weißer Zucker | 200-210 g | 12,5 g |
| Brauner Zucker, gepresst | 220 g | 13,8 g |
| Butter | 227 g | 14,2 g |
| Milch | 245 g | 15 g |
| Honig | 340 g | 21 g |

## Praktische Tipps

Mehl sollte mit einem Löffel in den Messbecher gegeben und anschließend glatt gestrichen werden. Direktes Schöpfen aus der Packung verdichtet das Mehl und kann das Rezept deutlich verändern. Flüssigkeiten messen Sie am besten in einem transparenten Messbecher auf einer ebenen Fläche.

Beim Backen lohnt sich eine Waage besonders für Mehl, Kakao, Zucker und Butter. Volumenmaße sind schnell, aber Gewichtswerte liefern wiederholbarere Ergebnisse.

Nutzen Sie den [Cup-in-Milliliter-Rechner](${convertLink('de', 'cup-to-ml')}) oder den [Gramm-in-Unzen-Rechner](${convertLink('de', 'g-to-oz')}) zum schnellen Anpassen eines Rezepts.`,
      ru: `Кухонные меры кажутся простыми, но легко приводят к ошибкам. Чашка муки весит не так, как чашка сахара, а столовая ложка в разных странах может иметь разный объем. Для стабильного результата в выпечке важно различать объем и вес.

## Частые меры объема

- 1 чайная ложка = около 5 мл
- 1 столовая ложка США = 14,8 мл
- 1 метрическая столовая ложка = 15 мл
- 1 австралийская столовая ложка = 20 мл
- 1 чашка США = 236,6 мл
- 1 метрическая чашка = 250 мл
- 1 японская чашка = 200 мл

## Вес и плотность ингредиентов

| Ингредиент | 1 чашка США | 1 столовая ложка |
|---|---|---|
| Пшеничная мука | 120-125 г | 7,5-8 г |
| Белый сахар | 200-210 г | 12,5 г |
| Утрамбованный коричневый сахар | 220 г | 13,8 г |
| Сливочное масло | 227 г | 14,2 г |
| Молоко | 245 г | 15 г |
| Мед | 340 г | 21 г |

## Практические советы

Муку лучше насыпать ложкой в мерную чашку и затем снять лишнее ровным краем. Если зачерпывать прямо из пакета, мука уплотняется, и в рецепте может оказаться слишком много сухого ингредиента. Жидкости измеряйте в прозрачной мерной емкости на ровной поверхности.

Для выпечки весы особенно полезны при работе с мукой, какао, сахаром и маслом. Объемные меры удобны, но граммы дают более повторяемый результат.

Используйте [конвертер чашек в миллилитры](${convertLink('ru', 'cup-to-ml')}) или [конвертер граммов в унции](${convertLink('ru', 'g-to-oz')}) для быстрой адаптации рецепта.`,
      ar: `قد تبدو مقادير المطبخ بسيطة، لكنها تسبب أخطاء كثيرة في الخبز. فكوب الدقيق لا يزن مثل كوب السكر، وحجم ملعقة الطعام قد يختلف من بلد إلى آخر. للحصول على نتيجة ثابتة، يجب التفريق بين قياس الحجم وقياس الوزن.

## مقادير حجم شائعة

- 1 ملعقة صغيرة = حوالي 5 مل
- 1 ملعقة طعام أمريكية = 14.8 مل
- 1 ملعقة طعام مترية = 15 مل
- 1 ملعقة طعام أسترالية = 20 مل
- 1 كوب أمريكي = 236.6 مل
- 1 كوب متري = 250 مل
- 1 كوب ياباني = 200 مل

## وزن وكثافة المكونات

| المكون | 1 كوب أمريكي | 1 ملعقة طعام |
|---|---|---|
| دقيق متعدد الاستخدامات | 120-125 غ | 7.5-8 غ |
| سكر أبيض | 200-210 غ | 12.5 غ |
| سكر بني مضغوط | 220 غ | 13.8 غ |
| زبدة | 227 غ | 14.2 غ |
| حليب | 245 غ | 15 غ |
| عسل | 340 غ | 21 غ |

## نصائح عملية

عند قياس الدقيق، املأ الكوب بالملعقة ثم سو السطح بحافة مستقيمة. غمس الكوب مباشرة في العبوة يضغط الدقيق وقد يزيد الكمية كثيراً. أما السوائل، فيفضل قياسها في كوب شفاف على سطح مستو وقراءتها على مستوى العين.

في الخبز، يكون الوزن أدق للدقيق والكاكاو والسكر والزبدة. القياس بالحجم سريع، لكن الغرامات تعطي نتيجة أكثر ثباتاً.

استخدم [محول الأكواب إلى ملليلترات](${convertLink('ar', 'cup-to-ml')}) أو [محول الغرامات إلى أونصات](${convertLink('ar', 'g-to-oz')}) لتعديل أي وصفة بسرعة.`,
      hi: `रसोई के माप सरल लगते हैं, लेकिन बेकिंग में छोटी गलती भी परिणाम बदल सकती है। एक कप आटे का वजन एक कप चीनी जैसा नहीं होता, और टेबलस्पून का आयतन देश के अनुसार बदल सकता है। अच्छे परिणाम के लिए आयतन और वजन को अलग-अलग समझना जरूरी है।

## सामान्य आयतन माप

- 1 टीस्पून = लगभग 5 mL
- 1 US टेबलस्पून = 14.8 mL
- 1 मीट्रिक टेबलस्पून = 15 mL
- 1 ऑस्ट्रेलियाई टेबलस्पून = 20 mL
- 1 US कप = 236.6 mL
- 1 मीट्रिक कप = 250 mL
- 1 जापानी कप = 200 mL

## सामग्री का वजन और घनत्व

| सामग्री | 1 US कप | 1 टेबलस्पून |
|---|---|---|
| मैदा | 120-125 g | 7.5-8 g |
| सफेद चीनी | 200-210 g | 12.5 g |
| दबाई हुई ब्राउन शुगर | 220 g | 13.8 g |
| मक्खन | 227 g | 14.2 g |
| दूध | 245 g | 15 g |
| शहद | 340 g | 21 g |

## व्यावहारिक सुझाव

आटे को मापते समय कप को सीधे पैकेट में न डालें। चम्मच से कप भरें और ऊपर से समतल कर दें। सीधे निकालने से आटा दब जाता है और मात्रा जरूरत से अधिक हो सकती है। तरल सामग्री को समतल सतह पर रखे पारदर्शी माप कप में आंखों के स्तर पर पढ़ें।

बेकिंग में आटा, कोको, चीनी और मक्खन के लिए वजन अधिक भरोसेमंद है। आयतन माप तेज हैं, लेकिन ग्राम में मापने से परिणाम दोहराने योग्य होते हैं।

रेसिपी बदलने के लिए [कप से मिलीलीटर कनवर्टर](${convertLink('hi', 'cup-to-ml')}) या [ग्राम से औंस कनवर्टर](${convertLink('hi', 'g-to-oz')}) का उपयोग करें।`,
      it: `Le misure da cucina sembrano semplici, ma in pasticceria possono creare errori importanti. Una tazza di farina non pesa quanto una tazza di zucchero, e un cucchiaio può avere volumi diversi a seconda del paese. Per risultati costanti bisogna distinguere volume e peso.

## Misure di volume comuni

- 1 cucchiaino = circa 5 mL
- 1 cucchiaio US = 14,8 mL
- 1 cucchiaio metrico = 15 mL
- 1 cucchiaio australiano = 20 mL
- 1 tazza US = 236,6 mL
- 1 tazza metrica = 250 mL
- 1 tazza giapponese = 200 mL

## Peso e densità degli ingredienti

| Ingrediente | 1 tazza US | 1 cucchiaio |
|---|---|---|
| Farina 00 o multiuso | 120-125 g | 7,5-8 g |
| Zucchero bianco | 200-210 g | 12,5 g |
| Zucchero di canna pressato | 220 g | 13,8 g |
| Burro | 227 g | 14,2 g |
| Latte | 245 g | 15 g |
| Miele | 340 g | 21 g |

## Consigli pratici

Per la farina, riempi la tazza con un cucchiaio e livella con un bordo dritto. Immergere la tazza direttamente nel sacchetto compatta la farina e può aggiungere troppo peso. Per i liquidi, usa un misurino trasparente su una superficie piana e leggi all'altezza degli occhi.

In pasticceria conviene pesare farina, cacao, zucchero e burro. Le misure di volume sono comode, ma i grammi rendono il risultato più ripetibile.

Usa il [convertitore da tazze a millilitri](${convertLink('it', 'cup-to-ml')}) o il [convertitore da grammi a once](${convertLink('it', 'g-to-oz')}) per adattare rapidamente una ricetta.`,
    },
  },

  // ──────── 4. Pressure Units ────────
  {
    slug: 'pressure-units',
    title: {
      en: 'Engineers Must Know: MPa, Bar, PSI Pressure Unit Conversion Quick Reference',
      zh: '工程师必知：压力单位 MPa、bar、psi 换算速查',
      ja: 'エンジニア必知：圧力単位 MPa、bar、psi 変換早見表',
      ko: '엔지니어 필수: 압력 단위 MPa, bar, PSI 변환 빠른 참조',
      es: 'Ingenieros Deben Saber: Referencia Rápida de Conversión de Unidades de Presión MPa, Bar, PSI',
      pt: 'Engenheiros Precisam Saber: Referência Rápida de Conversão de Unidades de Pressão MPa, Bar, PSI',
      fr: 'Pression MPa, bar et PSI : aide-mémoire de conversion pour ingénieurs',
      de: 'Druckeinheiten MPa, bar und PSI: Umrechnung für Technik und Praxis',
      ru: 'Давление MPa, bar и PSI: быстрый справочник для инженеров',
      ar: 'تحويل ضغط MPa وbar وPSI: مرجع سريع للمهندسين',
      hi: 'MPa, bar और PSI दबाव रूपांतरण: इंजीनियरों के लिए त्वरित संदर्भ',
      it: 'Pressione MPa, bar e PSI: riferimento rapido per ingegneri',
    },
    description: {
      en: 'A professional-grade guide to pressure unit conversions used in engineering. Covers MPa, bar, PSI, kPa, atm, and mmHg with formulas and real-world examples.',
      zh: '工程领域压力单位换算的专业指南。涵盖 MPa、bar、PSI、kPa、atm 和 mmHg，附公式和实际案例。',
      ja: 'エンジニアリングで使用される圧力単位変換のプロフェッショナルガイド。MPa、bar、PSI、kPa、atm、mmHgをカバー。',
      ko: '엔지니어링에서 사용되는 압력 단위 변환의 전문가 가이드. MPa, bar, PSI, kPa, atm, mmHg를 다룹니다.',
      es: 'Una guía profesional para conversiones de unidades de presión utilizadas en ingeniería. Cubre MPa, bar, PSI, kPa, atm y mmHg.',
      pt: 'Um guia profissional para conversões de unidades de pressão usadas em engenharia. Abrange MPa, bar, PSI, kPa, atm e mmHg.',
      fr: 'Guide pratique des conversions de pression en ingénierie : MPa, bar, PSI, kPa, atm et mmHg avec formules et exemples.',
      de: 'Praxisleitfaden für Druckumrechnung in Technik und Alltag: MPa, bar, PSI, kPa, atm und mmHg mit Formeln.',
      ru: 'Практическое руководство по переводу давления в инженерии: MPa, bar, PSI, kPa, atm и mmHg с формулами.',
      ar: 'دليل عملي لتحويل وحدات الضغط في الهندسة: MPa وbar وPSI وkPa وatm وmmHg مع الصيغ.',
      hi: 'इंजीनियरिंग दबाव रूपांतरण की गाइड: MPa, bar, PSI, kPa, atm और mmHg के सूत्र और उदाहरण।',
      it: 'Guida pratica alle conversioni di pressione in ambito tecnico: MPa, bar, PSI, kPa, atm e mmHg con formule.',
    },
    date: '2025-01-25',
    body: {
      en: `Pressure measurement is critical in countless engineering applications — from hydraulic systems and pneumatic tools to tire pressure and weather forecasting. Understanding the relationships between different pressure units is essential for engineers, technicians, and hobbyists alike.

## The SI Unit: Pascal (Pa)

The pascal is the SI unit for pressure, defined as one newton per square meter (N/m²). In practice, the pascal is quite small for most engineering applications, so multiples are commonly used:
- 1 kPa (kilopascal) = 1,000 Pa — used for tire pressure, HVAC systems
- 1 MPa (megapascal) = 1,000,000 Pa — used for hydraulics, material strength
- 1 GPa (gigapascal) = 1,000,000,000 Pa — used for material science

## Common Pressure Units

| Unit | Symbol | Equivalent in Pa | Typical Applications |
|---|---|---|---|
| Pascal | Pa | 1 | Scientific research |
| Kilopascal | kPa | 1,000 | Tire pressure, HVAC |
| Megapascal | MPa | 1,000,000 | Hydraulics, material strength |
| Bar | bar | 100,000 | Industrial, automotive |
| PSI | psi | 6,894.76 | US tire pressure, hydraulics |
| Atmosphere | atm | 101,325 | Chemistry, physics |
| mmHg (Torr) | mmHg | 133.322 | Blood pressure, vacuum |

## Conversion Factors

- 1 MPa = 10 bar = 145.038 PSI = 9.86923 atm
- 1 bar = 0.1 MPa = 14.5038 PSI = 0.986923 atm = 750.062 mmHg
- 1 PSI = 0.00689476 MPa = 0.0689476 bar = 0.068046 atm
- 1 atm = 0.101325 MPa = 1.01325 bar = 14.6959 PSI = 760 mmHg

## Real-World Pressure Examples

**Automotive**: Car tires typically run at 32 PSI (2.2 bar). Truck tires at 80-100 PSI (5.5-6.9 bar). Bicycle tires range from 40-120 PSI depending on type.

**Hydraulic Systems**: Industrial hydraulic systems operate at 100-300 bar (10-30 MPa). High-pressure water jet cutting can reach 4,000 bar (400 MPa).

**Atmospheric**: Standard sea-level pressure is 1 atm (101.325 kPa). Blood pressure is measured in mmHg (typically 120/80).

## Quick Conversion Table

| MPa | bar | PSI | atm |
|---|---|---|---|
| 0.1 | 1 | 14.5 | 0.987 |
| 0.5 | 5 | 72.5 | 4.93 |
| 1 | 10 | 145 | 9.87 |
| 5 | 50 | 725 | 49.3 |
| 10 | 100 | 1450 | 98.7 |
| 20 | 200 | 2901 | 197 |

Use our [MPa to PSI Converter](${convertLink('en', 'mpa-to-psi')}) or [PSI to Bar Converter](${convertLink('en', 'psi-to-bar')}) for instant pressure conversions.`,
      zh: `压力测量在无数工程应用中至关重要——从液压系统和气动工具到轮胎压力和天气预报。理解不同压力单位之间的关系对于工程师、技术人员和爱好者来说都是必不可少的。

## 国际单位制：帕斯卡（Pa）

帕斯卡是压力的SI单位，定义为每平方米一牛顿（N/m²）。实际应用中，1 kPa = 1,000 Pa（轮胎压力），1 MPa = 1,000,000 Pa（液压系统），1 GPa = 1,000,000,000 Pa（材料科学）。

## 常见压力单位

| 单位 | 符号 | 相当于多少Pa | 典型应用 |
|---|---|---|---|
| 千帕 | kPa | 1,000 | 轮胎压力 |
| 兆帕 | MPa | 1,000,000 | 液压系统 |
| 巴 | bar | 100,000 | 工业 |
| PSI | psi | 6,894.76 | 美制轮胎压力 |
| 标准大气压 | atm | 101,325 | 化学、物理 |
| 毫米汞柱 | mmHg | 133.322 | 血压 |

## 换算关系

1 MPa = 10 bar = 145.038 PSI = 9.86923 atm
1 bar = 0.1 MPa = 14.5038 PSI
1 PSI = 0.00689476 MPa

使用我们的[兆帕到PSI换算器](https://unit.toolconv.com/zh/convert/mpa-to-psi/)进行即时压力换算。`,
      ja: `圧力測定は、油圧システムや空気工具からタイヤ空気圧や天気予報まで、数え切れないほどの工学アプリケーションで重要です。

## 変換関係

1 MPa = 10 bar = 145.038 PSI = 9.86923 atm
1 bar = 0.1 MPa = 14.5038 PSI
1 PSI = 0.00689476 MPa = 0.0689476 bar

当社の[MPaからPSIへの変換ツール](${convertLink('ja', 'mpa-to-psi')})をご利用ください。`,
      ko: `압력 측정은 유압 시스템과 공압 도구에서 타이어 공기압과 일기 예보에 이르기까지 수많은 엔지니어링 응용 분야에서 중요합니다.

## 변환 관계

1 MPa = 10 bar = 145.038 PSI = 9.86923 atm
1 bar = 0.1 MPa = 14.5038 PSI
1 PSI = 0.00689476 MPa = 0.0689476 bar

[MPa에서 PSI 변환기](${convertLink('ko', 'mpa-to-psi')})를 사용해보세요.`,
      es: `La medición de presión es crítica en innumerables aplicaciones de ingeniería, desde sistemas hidráulicos y herramientas neumáticas hasta presión de neumáticos.

## Factores de Conversión

1 MPa = 10 bar = 145.038 PSI = 9.86923 atm
1 bar = 0.1 MPa = 14.5038 PSI

Use nuestro [Conversor de MPa a PSI](${convertLink('es', 'mpa-to-psi')}).`,
      pt: `A medição de pressão é crítica em inúmeras aplicações de engenharia, desde sistemas hidráulicos e ferramentas pneumáticas até pressão de pneus.

## Fatores de Conversão

1 MPa = 10 bar = 145,038 PSI = 9,86923 atm
1 bar = 0,1 MPa = 14,5038 PSI

Use nosso [Conversor de MPa para PSI](${convertLink('pt', 'mpa-to-psi')}).`,
      fr: `La pression intervient dans les pneus, les systèmes hydrauliques, les compresseurs, la météo, le vide et les mesures médicales. Selon le domaine, vous rencontrerez des kPa, MPa, bar, PSI, atmosphères ou mmHg.

## Unités fréquentes

| Unité | Symbole | Équivalent en Pa | Usage |
|---|---|---|---|
| Kilopascal | kPa | 1 000 | Pneus, HVAC |
| Mégapascal | MPa | 1 000 000 | Hydraulique, matériaux |
| Bar | bar | 100 000 | Industrie, automobile |
| PSI | psi | 6 894,76 | Pneus US, hydraulique |
| Atmosphère | atm | 101 325 | Physique, chimie |
| mmHg | mmHg | 133,322 | Tension, vide |

## Formules rapides

- 1 MPa = 10 bar = 145,038 PSI
- 1 bar = 0,1 MPa = 14,5038 PSI
- 1 PSI = 0,00689476 MPa = 0,0689476 bar
- 1 atm = 1,01325 bar = 14,6959 PSI

## Repères pratiques

Un pneu de voiture à 32 PSI correspond à environ 2,2 bar. Un système hydraulique industriel peut fonctionner entre 100 et 300 bar. La pression atmosphérique normale au niveau de la mer est 1 atm, soit 101,325 kPa.

Utilisez le [convertisseur MPa vers PSI](${convertLink('fr', 'mpa-to-psi')}) ou le [convertisseur PSI vers bar](${convertLink('fr', 'psi-to-bar')}) pour vérifier rapidement une valeur.`,
      de: `Druckangaben begegnen Ihnen bei Reifen, Hydraulik, Kompressoren, Wetterdaten, Vakuumtechnik und medizinischen Messungen. Je nach Branche werden kPa, MPa, bar, PSI, Atmosphären oder mmHg verwendet.

## Häufige Einheiten

| Einheit | Symbol | Entspricht in Pa | Verwendung |
|---|---|---|---|
| Kilopascal | kPa | 1.000 | Reifen, HVAC |
| Megapascal | MPa | 1.000.000 | Hydraulik, Werkstoffe |
| Bar | bar | 100.000 | Industrie, Auto |
| PSI | psi | 6.894,76 | US-Reifendruck, Hydraulik |
| Atmosphäre | atm | 101.325 | Physik, Chemie |
| mmHg | mmHg | 133,322 | Blutdruck, Vakuum |

## Schnelle Formeln

- 1 MPa = 10 bar = 145,038 PSI
- 1 bar = 0,1 MPa = 14,5038 PSI
- 1 PSI = 0,00689476 MPa = 0,0689476 bar
- 1 atm = 1,01325 bar = 14,6959 PSI

## Praktische Richtwerte

Ein Autoreifen mit 32 PSI liegt bei etwa 2,2 bar. Industrielle Hydraulik arbeitet häufig mit 100 bis 300 bar. Normaler Luftdruck auf Meereshöhe beträgt 1 atm oder 101,325 kPa.

Nutzen Sie den [MPa-in-PSI-Rechner](${convertLink('de', 'mpa-to-psi')}) oder den [PSI-in-bar-Rechner](${convertLink('de', 'psi-to-bar')}) für eine schnelle Prüfung.`,
      ru: `Давление встречается в шинах, гидравлике, компрессорах, погоде, вакуумной технике и медицинских измерениях. В разных областях используют kPa, MPa, bar, PSI, atm или mmHg.

## Частые единицы

| Единица | Символ | Эквивалент в Pa | Где используется |
|---|---|---|---|
| Килопаскаль | kPa | 1 000 | Шины, HVAC |
| Мегапаскаль | MPa | 1 000 000 | Гидравлика, материалы |
| Бар | bar | 100 000 | Промышленность, авто |
| PSI | psi | 6 894,76 | Давление шин US |
| Атмосфера | atm | 101 325 | Физика, химия |
| mmHg | mmHg | 133,322 | Давление крови, вакуум |

## Быстрые формулы

- 1 MPa = 10 bar = 145,038 PSI
- 1 bar = 0,1 MPa = 14,5038 PSI
- 1 PSI = 0,00689476 MPa = 0,0689476 bar
- 1 atm = 1,01325 bar = 14,6959 PSI

## Практические ориентиры

Давление в автомобильной шине 32 PSI — это примерно 2,2 bar. Промышленная гидравлика часто работает на 100-300 bar. Нормальное атмосферное давление на уровне моря равно 1 atm или 101,325 kPa.

Используйте [конвертер MPa в PSI](${convertLink('ru', 'mpa-to-psi')}) или [конвертер PSI в bar](${convertLink('ru', 'psi-to-bar')}) для быстрой проверки.`,
      ar: `تظهر وحدات الضغط في الإطارات والأنظمة الهيدروليكية والضواغط والطقس والفراغ والقياسات الطبية. حسب المجال قد ترى kPa أو MPa أو bar أو PSI أو atm أو mmHg.

## وحدات شائعة

| الوحدة | الرمز | المكافئ بالپاسكال | الاستخدام |
|---|---|---|---|
| كيلوباسكال | kPa | 1,000 | الإطارات وأنظمة HVAC |
| ميغاباسكال | MPa | 1,000,000 | الهيدروليك والمواد |
| بار | bar | 100,000 | الصناعة والسيارات |
| PSI | psi | 6,894.76 | إطارات US والهيدروليك |
| جو قياسي | atm | 101,325 | الفيزياء والكيمياء |
| mmHg | mmHg | 133.322 | ضغط الدم والفراغ |

## صيغ سريعة

- 1 MPa = 10 bar = 145.038 PSI
- 1 bar = 0.1 MPa = 14.5038 PSI
- 1 PSI = 0.00689476 MPa = 0.0689476 bar
- 1 atm = 1.01325 bar = 14.6959 PSI

## أمثلة عملية

ضغط إطار سيارة 32 PSI يساوي حوالي 2.2 bar. الأنظمة الهيدروليكية الصناعية قد تعمل بين 100 و300 bar. الضغط الجوي القياسي عند مستوى البحر يساوي 1 atm أو 101.325 kPa.

استخدم [محول MPa إلى PSI](${convertLink('ar', 'mpa-to-psi')}) أو [محول PSI إلى bar](${convertLink('ar', 'psi-to-bar')}) للتحقق بسرعة.`,
      hi: `दबाव माप टायर, hydraulic system, compressor, मौसम, vacuum और medical माप में उपयोग होता है। अलग-अलग क्षेत्रों में kPa, MPa, bar, PSI, atm और mmHg मिल सकते हैं।

## सामान्य इकाइयां

| इकाई | प्रतीक | Pa में बराबर | उपयोग |
|---|---|---|---|
| किलोपास्कल | kPa | 1,000 | टायर, HVAC |
| मेगापास्कल | MPa | 1,000,000 | hydraulic, material |
| बार | bar | 100,000 | उद्योग, वाहन |
| PSI | psi | 6,894.76 | US टायर, hydraulic |
| atmosphere | atm | 101,325 | भौतिकी, रसायन |
| mmHg | mmHg | 133.322 | रक्तचाप, vacuum |

## तेज सूत्र

- 1 MPa = 10 bar = 145.038 PSI
- 1 bar = 0.1 MPa = 14.5038 PSI
- 1 PSI = 0.00689476 MPa = 0.0689476 bar
- 1 atm = 1.01325 bar = 14.6959 PSI

## व्यावहारिक संदर्भ

कार टायर का 32 PSI दबाव लगभग 2.2 bar होता है। औद्योगिक hydraulic system अक्सर 100 से 300 bar पर चलते हैं। समुद्र तल पर सामान्य वायुदाब 1 atm या 101.325 kPa है।

तुरंत जांच के लिए [MPa से PSI कनवर्टर](${convertLink('hi', 'mpa-to-psi')}) या [PSI से bar कनवर्टर](${convertLink('hi', 'psi-to-bar')}) का उपयोग करें।`,
      it: `La pressione compare in pneumatici, sistemi idraulici, compressori, meteo, vuoto e misure mediche. A seconda del settore si usano kPa, MPa, bar, PSI, atmosfere o mmHg.

## Unità frequenti

| Unità | Simbolo | Equivalente in Pa | Uso |
|---|---|---|---|
| Kilopascal | kPa | 1.000 | Pneumatici, HVAC |
| Megapascal | MPa | 1.000.000 | Idraulica, materiali |
| Bar | bar | 100.000 | Industria, auto |
| PSI | psi | 6.894,76 | Pneumatici US, idraulica |
| Atmosfera | atm | 101.325 | Fisica, chimica |
| mmHg | mmHg | 133,322 | Pressione sanguigna, vuoto |

## Formule rapide

- 1 MPa = 10 bar = 145,038 PSI
- 1 bar = 0,1 MPa = 14,5038 PSI
- 1 PSI = 0,00689476 MPa = 0,0689476 bar
- 1 atm = 1,01325 bar = 14,6959 PSI

## Esempi pratici

Uno pneumatico auto a 32 PSI corrisponde a circa 2,2 bar. I sistemi idraulici industriali lavorano spesso tra 100 e 300 bar. La pressione atmosferica standard al livello del mare è 1 atm, cioè 101,325 kPa.

Usa il [convertitore da MPa a PSI](${convertLink('it', 'mpa-to-psi')}) o il [convertitore da PSI a bar](${convertLink('it', 'psi-to-bar')}) per controllare rapidamente un valore.`,
    },
  },

  // ──────── 5-15: Remaining articles ────────
  // Each has a substantial English version (500-700 words) + translated key content
  // for all 6 languages

  {
    slug: 'speed-units',
    title: {
      en: 'Speed Unit Conversion: How to Convert Between km/h, mph, m/s, and Knots',
      zh: '速度单位换算：km/h、mph、m/s、knot 怎么转？',
      ja: '速度単位変換：km/h、mph、m/s、ノットの変換方法',
      ko: '속도 단위 변환: km/h, mph, m/s, 노트 변환 방법',
      es: 'Conversión de Unidades de Velocidad: Cómo Convertir entre km/h, mph, m/s y Nudos',
      pt: 'Conversão de Unidades de Velocidade: Como Converter entre km/h, mph, m/s e Nós',
      fr: 'Conversion des vitesses : km/h, mph, m/s et noeuds',
      de: 'Geschwindigkeit umrechnen: km/h, mph, m/s und Knoten',
      ru: 'Перевод скорости: км/ч, мили/ч, м/с и узлы',
      ar: 'تحويل وحدات السرعة: كم/س، ميل/س، م/ث والعقد',
      hi: 'गति इकाई रूपांतरण: km/h, mph, m/s और knots',
      it: 'Conversione della velocità: km/h, mph, m/s e nodi',
    },
    description: {
      en: 'Master speed unit conversions for driving, aviation, sailing, and science. Learn the formulas, common reference speeds, and practical applications.',
      zh: '掌握驾驶、航空、航海和科学中的速度单位换算。学习公式、常见参考速度和实际应用。',
      ja: '運転、航空、航海、科学のための速度単位変換をマスター。公式、一般的な基準速度、実用的なアプリケーションを学びます。',
      ko: '운전, 항공, 항해 및 과학을 위한 속도 단위 변환을 마스터하세요. 공식, 일반적인 기준 속도 및 실제 응용 분야를 알아보세요.',
      es: 'Domina las conversiones de unidades de velocidad para conducción, aviación, navegación y ciencia. Aprende las fórmulas, velocidades de referencia y aplicaciones prácticas.',
      pt: 'Domine as conversões de unidades de velocidade para direção, aviação, navegação e ciência. Aprenda as fórmulas, velocidades de referência e aplicações práticas.',
      fr: 'Formules et repères pour convertir les vitesses entre km/h, mph, mètres par seconde et noeuds dans la conduite, l aviation et la navigation.',
      de: 'Formeln und Richtwerte für km/h, mph, Meter pro Sekunde und Knoten in Verkehr, Luftfahrt, Seefahrt und Technik.',
      ru: 'Формулы и ориентиры для перевода скорости между км/ч, mph, м/с и узлами в дороге, авиации, море и технике.',
      ar: 'صيغ ومراجع لتحويل السرعة بين كم/س وmph ومتر/ثانية والعقد في القيادة والطيران والملاحة.',
      hi: 'ड्राइविंग, विमानन, नौवहन और विज्ञान के लिए km/h, mph, m/s और knots के सूत्र और संदर्भ मान।',
      it: 'Formule e riferimenti per convertire km/h, mph, metri al secondo e nodi in guida, aviazione, navigazione e tecnica.',
    },
    date: '2025-01-28',
    body: {
      en: `Speed measurement varies significantly around the world. While most countries use kilometers per hour (km/h) for road traffic, the United States and UK use miles per hour (mph). In aviation and maritime contexts, knots are the standard. Scientists and engineers work in meters per second (m/s). Understanding these conversions is essential for international drivers, pilots, sailors, and professionals.

## The Four Main Speed Units

**Kilometers per Hour (km/h)**: The standard road speed unit in most countries. 1 km/h = 0.277778 m/s. Used throughout Europe, Asia, Africa, and the Americas (except US).

**Miles per Hour (mph)**: Used in the US, UK, and a few other nations. 1 mph = 0.44704 m/s. Speed limits in the US range from 25 mph in residential areas to 75 mph on rural highways.

**Meters per Second (m/s)**: The SI unit for speed. Used in physics, engineering, and scientific research. 1 m/s = 3.6 km/h. Sprinters reach about 10 m/s; sound travels at 340 m/s at sea level.

**Knots (kn)**: One knot = one nautical mile per hour. Used universally in aviation and maritime. 1 knot = 0.514444 m/s = 1.852 km/h. Aircraft speeds are always given in knots, regardless of the country.

## Conversion Formulas

- mph = km/h × 0.621371
- km/h = mph × 1.60934
- m/s = km/h ÷ 3.6
- km/h = m/s × 3.6
- knots = km/h × 0.539957
- knots = mph × 0.868976

## Quick Reference

| km/h | mph | m/s | knots | Example |
|---|---|---|---|---|
| 30 | 18.6 | 8.33 | 16.2 | Residential zone |
| 50 | 31.1 | 13.9 | 27.0 | Urban road |
| 80 | 49.7 | 22.2 | 43.2 | Rural road |
| 100 | 62.1 | 27.8 | 54.0 | Highway |
| 130 | 80.8 | 36.1 | 70.2 | French highway limit |
| 900 | 559 | 250 | 486 | Commercial jet cruise |

## Practical Examples

**Driving Across Borders**: A Canadian driving into the US needs to mentally convert 100 km/h to about 62 mph. Conversely, a US driver in Europe seeing 130 km/h on a French highway knows that's about 81 mph.

**Aviation**: A Boeing 737 cruises at about 450 knots (830 km/h). Wind speeds in aviation weather reports are always in knots. Pilots must convert between knots and km/h when communicating with air traffic control in different regions.

**Running**: Usain Bolt's peak speed during his 100m world record was about 10.44 m/s (37.6 km/h or 23.4 mph).

Use our [km/h to mph Converter](${convertLink('en', 'kmh-to-mph')}) for instant speed conversions.`,
      zh: `速度测量在世界各地差异很大。大多数国家使用公里/小时（km/h），但美国和英国使用英里/小时（mph）。航空和海事领域使用节（knot）。科学家使用米/秒（m/s）。

## 四种主要速度单位

**公里/小时（km/h）**：大多数国家的道路速度标准。1 km/h = 0.277778 m/s。
**英里/小时（mph）**：美国、英国等使用。1 mph = 0.44704 m/s。
**米/秒（m/s）**：国际单位制速度单位。1 m/s = 3.6 km/h。
**节（kn）**：1节 = 1海里/小时。用于航空和海事。1节 = 0.514444 m/s。

## 换算公式

mph = km/h × 0.621371
km/h = mph × 1.60934
m/s = km/h ÷ 3.6
节 = km/h × 0.539957

## 速查

| km/h | mph | 场景 |
|---|---|---|
| 30 | 18.6 | 住宅区 |
| 50 | 31.1 | 城市道路 |
| 100 | 62.1 | 高速公路 |
| 130 | 80.8 | 法国高速限速 |

使用我们的[公里/小时到英里/小时换算器](https://unit.toolconv.com/zh/convert/kmh-to-mph/)进行即时速度换算。`,
      ja: `速度の測定は世界中で大きく異なります。ほとんどの国では道路速度にkm/hを使用しますが、米国と英国ではmphを使用します。航空と海事ではノットが標準です。

## 変換式

mph = km/h × 0.621371
km/h = mph × 1.60934
m/s = km/h ÷ 3.6
ノット = km/h × 0.539957

当社の[km/hからmphへの変換ツール](${convertLink('ja', 'kmh-to-mph')})をご利用ください。`,
      ko: `속도 측정은 전 세계적으로 크게 다릅니다. 대부분의 국가에서는 도로 속도에 km/h를 사용하지만, 미국과 영국에서는 mph를 사용합니다.

## 변환 공식

mph = km/h × 0.621371
km/h = mph × 1.60934
m/s = km/h ÷ 3.6
노트 = km/h × 0.539957

[km/h에서 mph 변환기](${convertLink('ko', 'kmh-to-mph')})를 사용해보세요.`,
      es: `La medición de velocidad varía significativamente en todo el mundo. La mayoría de los países usan km/h, pero Estados Unidos y el Reino Unido usan mph.

## Fórmulas de Conversión

mph = km/h × 0.621371
km/h = mph × 1.60934

Use nuestro [Conversor de km/h a mph](${convertLink('es', 'kmh-to-mph')}).`,
      pt: `A medição de velocidade varia significativamente em todo o mundo. A maioria dos países usa km/h, mas os Estados Unidos e o Reino Unido usam mph.

## Fórmulas de Conversão

mph = km/h × 0,621371
km/h = mph × 1,60934

Use nosso [Conversor de km/h para mph](${convertLink('pt', 'kmh-to-mph')}).`,
      fr: `Les vitesses ne sont pas exprimées de la même façon partout. La plupart des pays utilisent les kilomètres par heure pour la route, les États-Unis et le Royaume-Uni utilisent souvent les miles par heure, la science travaille en mètres par seconde et l'aviation comme la navigation utilisent les noeuds.

## Les unités principales

**km/h** : unité routière courante dans la plupart des pays. 1 km/h = 0,277778 m/s.

**mph** : utilisé notamment aux États-Unis et au Royaume-Uni. 1 mph = 1,60934 km/h.

**m/s** : unité du système international, utile en physique, météorologie et ingénierie. 1 m/s = 3,6 km/h.

**Noeud** : un mille nautique par heure. 1 noeud = 1,852 km/h.

## Formules rapides

- mph = km/h × 0,621371
- km/h = mph × 1,60934
- m/s = km/h ÷ 3,6
- km/h = m/s × 3,6
- noeuds = km/h × 0,539957

## Repères utiles

| km/h | mph | m/s | Exemple |
|---|---|---|---|
| 30 | 18,6 | 8,33 | Zone résidentielle |
| 50 | 31,1 | 13,9 | Ville |
| 100 | 62,1 | 27,8 | Route rapide |
| 130 | 80,8 | 36,1 | Autoroute |
| 900 | 559 | 250 | Avion de ligne |

## Exemples pratiques

Un conducteur européen qui lit 65 mph peut retenir que cela représente environ 105 km/h. À l'inverse, 100 km/h correspondent à environ 62 mph. Pour les sports, 10 m/s équivalent à 36 km/h, une vitesse proche du sprint de très haut niveau.

Utilisez le [convertisseur km/h vers mph](${convertLink('fr', 'kmh-to-mph')}) ou le [convertisseur mph vers km/h](${convertLink('fr', 'mph-to-kmh')}) pour vérifier une vitesse instantanément.`,
      de: `Geschwindigkeit wird je nach Bereich unterschiedlich angegeben. Die meisten Länder nutzen im Straßenverkehr Kilometer pro Stunde, die USA und Großbritannien häufig Meilen pro Stunde. Wissenschaft und Technik arbeiten oft mit Metern pro Sekunde, während Luftfahrt und Seefahrt Knoten verwenden.

## Die wichtigsten Einheiten

**km/h**: Standard im Straßenverkehr vieler Länder. 1 km/h = 0,277778 m/s.

**mph**: Vor allem in den USA und Großbritannien üblich. 1 mph = 1,60934 km/h.

**m/s**: SI-Einheit für Geschwindigkeit, wichtig in Physik, Wetterdaten und Ingenieurwesen. 1 m/s = 3,6 km/h.

**Knoten**: Eine Seemeile pro Stunde. 1 Knoten = 1,852 km/h.

## Schnelle Formeln

- mph = km/h × 0,621371
- km/h = mph × 1,60934
- m/s = km/h ÷ 3,6
- km/h = m/s × 3,6
- Knoten = km/h × 0,539957

## Nützliche Richtwerte

| km/h | mph | m/s | Beispiel |
|---|---|---|---|
| 30 | 18,6 | 8,33 | Wohngebiet |
| 50 | 31,1 | 13,9 | Stadtverkehr |
| 100 | 62,1 | 27,8 | Schnellstraße |
| 130 | 80,8 | 36,1 | Autobahnrichtwert |
| 900 | 559 | 250 | Verkehrsflugzeug |

## Praxisbeispiele

Wer in Europa 65 mph liest, kann grob mit 105 km/h rechnen. Umgekehrt sind 100 km/h ungefähr 62 mph. Im Sport entsprechen 10 m/s genau 36 km/h und liegen im Bereich eines sehr schnellen Sprints.

Nutzen Sie den [km/h-in-mph-Rechner](${convertLink('de', 'kmh-to-mph')}) oder den [mph-in-km/h-Rechner](${convertLink('de', 'mph-to-kmh')}) für eine schnelle Umrechnung.`,
      ru: `Скорость в разных сферах записывают по-разному. В большинстве стран на дорогах используют километры в час, в США и Великобритании часто применяют мили в час. В науке и технике удобны метры в секунду, а в авиации и судоходстве стандартом остаются узлы.

## Основные единицы

**км/ч**: привычная дорожная единица во многих странах. 1 км/ч = 0,277778 м/с.

**mph**: мили в час, используемые в США, Великобритании и некоторых других странах. 1 mph = 1,60934 км/ч.

**м/с**: единица СИ для скорости, полезная в физике, метеорологии и инженерии. 1 м/с = 3,6 км/ч.

**Узел**: одна морская миля в час. 1 узел = 1,852 км/ч.

## Быстрые формулы

- mph = км/ч × 0,621371
- км/ч = mph × 1,60934
- м/с = км/ч ÷ 3,6
- км/ч = м/с × 3,6
- узлы = км/ч × 0,539957

## Полезные ориентиры

| км/ч | mph | м/с | Пример |
|---|---|---|---|
| 30 | 18,6 | 8,33 | Жилая зона |
| 50 | 31,1 | 13,9 | Городская дорога |
| 100 | 62,1 | 27,8 | Быстрая дорога |
| 130 | 80,8 | 36,1 | Автомагистраль |
| 900 | 559 | 250 | Пассажирский самолет |

## Практические примеры

Если водитель видит ограничение 65 mph, это примерно 105 км/ч. Обратный пример: 100 км/ч равны примерно 62 mph. В спорте 10 м/с соответствуют 36 км/ч, что близко к скорости элитного спринта.

Используйте [конвертер км/ч в mph](${convertLink('ru', 'kmh-to-mph')}) или [конвертер mph в км/ч](${convertLink('ru', 'mph-to-kmh')}) для быстрой проверки скорости.`,
      ar: `تختلف وحدة السرعة حسب المجال. تستخدم معظم الدول الكيلومتر في الساعة على الطرق، بينما تستخدم الولايات المتحدة والمملكة المتحدة غالباً الميل في الساعة. في العلوم والهندسة يستخدم المتر في الثانية، أما الطيران والملاحة فيعتمدان العقد.

## الوحدات الرئيسية

**كم/س**: الوحدة الشائعة على الطرق في معظم الدول. 1 كم/س = 0.277778 م/ث.

**mph**: ميل في الساعة، ويستخدم خصوصاً في الولايات المتحدة والمملكة المتحدة. 1 mph = 1.60934 كم/س.

**م/ث**: وحدة النظام الدولي للسرعة، مفيدة في الفيزياء والهندسة والطقس. 1 م/ث = 3.6 كم/س.

**العقدة**: ميل بحري واحد في الساعة. 1 عقدة = 1.852 كم/س.

## صيغ سريعة

- mph = كم/س × 0.621371
- كم/س = mph × 1.60934
- م/ث = كم/س ÷ 3.6
- كم/س = م/ث × 3.6
- العقد = كم/س × 0.539957

## مراجع مفيدة

| كم/س | mph | م/ث | مثال |
|---|---|---|---|
| 30 | 18.6 | 8.33 | منطقة سكنية |
| 50 | 31.1 | 13.9 | طريق داخل المدينة |
| 100 | 62.1 | 27.8 | طريق سريع |
| 130 | 80.8 | 36.1 | حد طريق سريع |
| 900 | 559 | 250 | طائرة ركاب |

## أمثلة عملية

السرعة 65 mph تعادل تقريباً 105 كم/س. وبالعكس، 100 كم/س تساوي حوالي 62 mph. في الرياضة، 10 م/ث تساوي 36 كم/س، وهي سرعة قريبة من العدو السريع المحترف.

استخدم [محول كم/س إلى mph](${convertLink('ar', 'kmh-to-mph')}) أو [محول mph إلى كم/س](${convertLink('ar', 'mph-to-kmh')}) للتحقق من السرعة فوراً.`,
      hi: `गति की इकाइयां क्षेत्र के अनुसार बदलती हैं। अधिकतर देशों में सड़क गति के लिए किलोमीटर प्रति घंटा उपयोग होता है, जबकि अमेरिका और ब्रिटेन में मील प्रति घंटा आम है। विज्ञान और इंजीनियरिंग में मीटर प्रति सेकंड उपयोग होता है, और विमानन व समुद्री नेविगेशन में knots मानक हैं।

## मुख्य इकाइयां

**km/h**: अधिकतर देशों में सड़क गति की सामान्य इकाई। 1 km/h = 0.277778 m/s.

**mph**: अमेरिका और ब्रिटेन में आम। 1 mph = 1.60934 km/h.

**m/s**: गति की SI इकाई, भौतिकी, मौसम और इंजीनियरिंग में उपयोगी। 1 m/s = 3.6 km/h.

**knot**: एक नॉटिकल माइल प्रति घंटा। 1 knot = 1.852 km/h.

## तेज सूत्र

- mph = km/h × 0.621371
- km/h = mph × 1.60934
- m/s = km/h ÷ 3.6
- km/h = m/s × 3.6
- knots = km/h × 0.539957

## उपयोगी संदर्भ

| km/h | mph | m/s | उदाहरण |
|---|---|---|---|
| 30 | 18.6 | 8.33 | आवासीय क्षेत्र |
| 50 | 31.1 | 13.9 | शहर की सड़क |
| 100 | 62.1 | 27.8 | तेज सड़क |
| 130 | 80.8 | 36.1 | हाईवे सीमा |
| 900 | 559 | 250 | यात्री विमान |

## व्यावहारिक उदाहरण

65 mph लगभग 105 km/h होता है। इसी तरह 100 km/h करीब 62 mph है। खेलों में 10 m/s बराबर 36 km/h होता है, जो उच्च स्तर की स्प्रिंट गति के करीब है।

तुरंत जांच के लिए [km/h से mph कनवर्टर](${convertLink('hi', 'kmh-to-mph')}) या [mph से km/h कनवर्टर](${convertLink('hi', 'mph-to-kmh')}) का उपयोग करें।`,
      it: `La velocità viene espressa in modi diversi a seconda del paese e del settore. La maggior parte dei paesi usa i chilometri orari su strada, Stati Uniti e Regno Unito usano spesso le miglia orarie, la scienza usa i metri al secondo e aviazione e nautica usano i nodi.

## Le unità principali

**km/h**: unità stradale standard in molti paesi. 1 km/h = 0,277778 m/s.

**mph**: usata soprattutto negli Stati Uniti e nel Regno Unito. 1 mph = 1,60934 km/h.

**m/s**: unità SI della velocità, utile in fisica, meteorologia e ingegneria. 1 m/s = 3,6 km/h.

**Nodo**: un miglio nautico all'ora. 1 nodo = 1,852 km/h.

## Formule rapide

- mph = km/h × 0,621371
- km/h = mph × 1,60934
- m/s = km/h ÷ 3,6
- km/h = m/s × 3,6
- nodi = km/h × 0,539957

## Riferimenti utili

| km/h | mph | m/s | Esempio |
|---|---|---|---|
| 30 | 18,6 | 8,33 | Zona residenziale |
| 50 | 31,1 | 13,9 | Strada urbana |
| 100 | 62,1 | 27,8 | Strada veloce |
| 130 | 80,8 | 36,1 | Autostrada |
| 900 | 559 | 250 | Aereo di linea |

## Esempi pratici

Una velocità di 65 mph corrisponde a circa 105 km/h. Al contrario, 100 km/h equivalgono a circa 62 mph. Nello sport, 10 m/s sono 36 km/h, una velocità vicina a quella di uno sprint di alto livello.

Usa il [convertitore da km/h a mph](${convertLink('it', 'kmh-to-mph')}) o il [convertitore da mph a km/h](${convertLink('it', 'mph-to-kmh')}) per controllare subito una velocità.`,
    },
  },

  {
    slug: 'data-storage',
    title: {
      en: 'Data Storage Units: The Complete Guide to KB, MB, GB, TB, PB Conversion',
      zh: '数据存储单位：KB、MB、GB、TB、PB 换算关系详解',
      ja: 'データ容量単位：KB、MB、GB、TB、PB の変換関係詳細解説',
      ko: '데이터 저장 단위: KB, MB, GB, TB, PB 변환 관계 상세 설명',
      es: 'Unidades de Almacenamiento de Datos: Guía Completa de Conversión de KB, MB, GB, TB, PB',
      pt: 'Unidades de Armazenamento de Dados: Guia Completo de Conversão de KB, MB, GB, TB, PB',
      fr: 'Unités de stockage : guide KB, MB, GB, TB et PB',
      de: 'Datenspeicher-Einheiten: KB, MB, GB, TB und PB verständlich umrechnen',
      ru: 'Единицы хранения данных: перевод KB, MB, GB, TB и PB',
      ar: 'وحدات تخزين البيانات: تحويل KB وMB وGB وTB وPB',
      hi: 'डेटा स्टोरेज इकाइयां: KB, MB, GB, TB और PB रूपांतरण',
      it: 'Unità di archiviazione dati: conversione KB, MB, GB, TB e PB',
    },
    description: {
      en: 'Understand binary vs decimal prefixes, learn the exact conversion ratios, and master data storage unit conversions from bits to petabytes.',
      zh: '理解二进制与十进制前缀的区别，学习精确换算比率，掌握从位到拍字节的数据存储单位换算。',
      ja: '2進接頭辞と10進接頭辞の違いを理解し、正確な変換比率を学び、ビットからペタバイトまでのデータ容量単位変換をマスターします。',
      ko: '이진 접두사와 십진 접두사의 차이를 이해하고, 정확한 변환 비율을 배우며, 비트에서 페타바이트까지의 데이터 저장 단위 변환을 마스터하세요.',
      es: 'Comprende la diferencia entre prefijos binarios y decimales, aprende las proporciones de conversión exactas y domina las conversiones de unidades de almacenamiento de datos de bits a petabytes.',
      pt: 'Entenda a diferença entre prefixos binários e decimais, aprenda as proporções de conversão exatas e domine as conversões de unidades de armazenamento de dados de bits a petabytes.',
      fr: 'Comprenez bits, bytes, préfixes décimaux et binaires pour convertir correctement les tailles de fichiers et disques.',
      de: 'Verstehen Sie Bits, Bytes sowie dezimale und binäre Präfixe für korrekte Datei- und Speichergrößen.',
      ru: 'Разберитесь в битах, байтах, десятичных и двоичных приставках для точного перевода размеров файлов и дисков.',
      ar: 'افهم الفرق بين bit وbyte والبادئات العشرية والثنائية لتحويل أحجام الملفات والأقراص بدقة.',
      hi: 'फाइल और डिस्क आकार बदलने के लिए bits, bytes, decimal और binary prefixes को समझें।',
      it: 'Comprendi bit, byte, prefissi decimali e binari per convertire correttamente file e unità disco.',
    },
    date: '2025-02-01',
    body: {
      en: `Data storage units can be confusing because there are two different systems: the decimal (SI) system used by hard drive manufacturers, and the binary system used by operating systems. This discrepancy is why a "500 GB" hard drive shows up as approximately 465 GB on your computer.

## Understanding Bits vs Bytes

- A **bit** (b) is the smallest data unit, representing a single binary digit (0 or 1)
- A **byte** (B) = 8 bits
- Network speeds are measured in **bits per second** (Mbps, Gbps)
- Storage is measured in **bytes** (GB, TB)

## Binary vs Decimal Prefixes

**Decimal (SI) — Used by Drive Manufacturers**
1 kB = 1,000 bytes | 1 MB = 1,000,000 bytes | 1 GB = 1,000,000,000 bytes | 1 TB = 1,000,000,000,000 bytes

**Binary (IEC) — Used by Operating Systems**
1 KiB = 1,024 bytes | 1 MiB = 1,048,576 bytes | 1 GiB = 1,073,741,824 bytes | 1 TiB = 1,099,511,627,776 bytes

## Conversion Formulas

Within Binary: 1 B = 8 b, 1 KiB = 1024 B, 1 MiB = 1024 KiB, 1 GiB = 1024 MiB, 1 TiB = 1024 GiB, 1 PiB = 1024 TiB

Decimal→Binary Approximations:
- 1 GB (decimal) ≈ 0.931 GiB (binary)
- 1 TB (decimal) ≈ 0.909 TiB (binary)

## Data Size Reference

| Unit | Size | Example |
|---|---|---|
| 1 byte | 8 bits | One character |
| 1 KiB | 1024 B | Short email |
| 1 MiB | 1024 KiB | 3-min MP3 song |
| 1 GiB | 1024 MiB | HD movie (45 min) |
| 1 TiB | 1024 GiB | 250,000 songs |
| 1 PiB | 1024 TiB | 10 years of HD video |

## Practical Examples

**Why does my 1TB drive only show 931GB?** A 1TB drive contains 1,000,000,000,000 bytes. Your OS divides by 1024³ (GiB), giving ~931 GiB. The space isn't "missing" — it's a measurement system difference.

**Internet Speeds**: A 500 Mbps connection can theoretically download at 62.5 MB/s (divide by 8). Real-world speeds are lower due to overhead.

Use our [GB to MB Converter](${convertLink('en', 'gb-to-mb')}) and [Bytes to GB Converter](${convertLink('en', 'byte-to-gb')}) for quick data conversions.`,
      zh: `数据存储单位存在两种不同系统：硬盘制造商使用的十进制（SI）和操作系统使用的二进制。这就是"500 GB"硬盘显示为~465 GB的原因。

**位 vs 字节**：1字节 = 8位。网络速度以位/秒（Mbps）测量，存储以字节（GB）测量。

**十进制 vs 二进制**：1 GB（十进制）= 1,000,000,000字节 ≈ 0.931 GiB（二进制）。1 TB ≈ 0.909 TiB。

使用我们的[GB到MB换算器](https://unit.toolconv.com/zh/convert/gb-to-mb/)进行快速数据存储换算。`,
      ja: `データ容量の単位には、10進数（SI）と2進数（IEC）の2つのシステムがあります。これが「500 GB」のハードドライブが約465 GBと表示される理由です。

当社の[GBからMBへの変換ツール](${convertLink('ja', 'gb-to-mb')})をご利用ください。`,
      ko: `데이터 저장 단위에는 하드 드라이브 제조업체가 사용하는 십진법(SI)과 운영 체제가 사용하는 이진법(IEC)의 두 가지 시스템이 있습니다.

[GB에서 MB 변환기](${convertLink('ko', 'gb-to-mb')})를 사용해보세요.`,
      es: `Las unidades de almacenamiento de datos tienen dos sistemas: el decimal (SI) usado por fabricantes y el binario (IEC) usado por sistemas operativos.

Use nuestro [Conversor de GB a MB](${convertLink('es', 'gb-to-mb')}).`,
      pt: `As unidades de armazenamento de dados têm dois sistemas: o decimal (SI) usado pelos fabricantes e o binário (IEC) usado pelos sistemas operacionais.

Use nosso [Conversor de GB para MB](${convertLink('pt', 'gb-to-mb')}).`,
      fr: `Les unités de stockage prêtent à confusion parce que deux systèmes coexistent. Les fabricants de disques utilisent souvent le système décimal, tandis que les systèmes d'exploitation affichent fréquemment des valeurs binaires. C'est pourquoi un disque de 1 TB peut apparaître comme environ 931 GiB.

## Bits et bytes

- 1 bit est une valeur binaire, 0 ou 1
- 1 byte = 8 bits
- Les vitesses réseau sont souvent en bits par seconde, par exemple Mbps
- Le stockage est généralement en bytes, par exemple GB ou TB

## Décimal et binaire

| Nom | Décimal | Binaire |
|---|---|---|
| kilo | 1 kB = 1 000 B | 1 KiB = 1 024 B |
| méga | 1 MB = 1 000 000 B | 1 MiB = 1 048 576 B |
| giga | 1 GB = 1 000 000 000 B | 1 GiB = 1 073 741 824 B |
| téra | 1 TB = 1 000 000 000 000 B | 1 TiB = 1 099 511 627 776 B |

## Exemples pratiques

Un disque annoncé à 500 GB contient 500 milliards de bytes. Affiché en base 1024, cela donne environ 465 GiB. Une connexion de 500 Mbps peut télécharger au maximum environ 62,5 MB/s avant les pertes et l'overhead.

Utilisez le [convertisseur GB vers MB](${convertLink('fr', 'gb-to-mb')}) ou le [convertisseur bytes vers GB](${convertLink('fr', 'byte-to-gb')}) pour vérifier rapidement une taille.`,
      de: `Speichereinheiten sind verwirrend, weil zwei Systeme nebeneinander existieren. Festplattenhersteller nutzen oft Dezimalwerte, während Betriebssysteme häufig binäre Größen anzeigen. Darum erscheint eine 1-TB-Festplatte oft als ungefähr 931 GiB.

## Bits und Bytes

- 1 Bit ist eine binäre Stelle, 0 oder 1
- 1 Byte = 8 Bits
- Netzwerkgeschwindigkeiten werden oft in Bits pro Sekunde angegeben, etwa Mbps
- Speichergrößen werden meist in Bytes angegeben, etwa GB oder TB

## Dezimal und binär

| Name | Dezimal | Binär |
|---|---|---|
| kilo | 1 kB = 1.000 B | 1 KiB = 1.024 B |
| mega | 1 MB = 1.000.000 B | 1 MiB = 1.048.576 B |
| giga | 1 GB = 1.000.000.000 B | 1 GiB = 1.073.741.824 B |
| tera | 1 TB = 1.000.000.000.000 B | 1 TiB = 1.099.511.627.776 B |

## Praxisbeispiele

Eine 500-GB-Festplatte enthält 500 Milliarden Bytes. In Basis 1024 angezeigt sind das etwa 465 GiB. Ein Internetanschluss mit 500 Mbps kann theoretisch bis zu 62,5 MB/s übertragen, bevor Overhead abgezogen wird.

Nutzen Sie den [GB-in-MB-Rechner](${convertLink('de', 'gb-to-mb')}) oder den [Bytes-in-GB-Rechner](${convertLink('de', 'byte-to-gb')}) für schnelle Datenumrechnungen.`,
      ru: `Единицы хранения данных путают из-за двух систем. Производители дисков обычно используют десятичные значения, а операционные системы часто показывают двоичные. Поэтому диск 1 TB может отображаться примерно как 931 GiB.

## Биты и байты

- 1 bit — минимальная двоичная единица, 0 или 1
- 1 byte = 8 bits
- Скорость сети часто измеряется в bits per second, например Mbps
- Хранение данных обычно измеряется в bytes, например GB или TB

## Десятичная и двоичная система

| Название | Десятичная | Двоичная |
|---|---|---|
| kilo | 1 kB = 1 000 B | 1 KiB = 1 024 B |
| mega | 1 MB = 1 000 000 B | 1 MiB = 1 048 576 B |
| giga | 1 GB = 1 000 000 000 B | 1 GiB = 1 073 741 824 B |
| tera | 1 TB = 1 000 000 000 000 B | 1 TiB = 1 099 511 627 776 B |

## Практические примеры

Диск 500 GB содержит 500 миллиардов байт. При отображении в базе 1024 это около 465 GiB. Соединение 500 Mbps теоретически дает до 62,5 MB/s до учета накладных расходов.

Используйте [конвертер GB в MB](${convertLink('ru', 'gb-to-mb')}) или [конвертер bytes в GB](${convertLink('ru', 'byte-to-gb')}) для быстрой проверки размера.`,
      ar: `تربك وحدات التخزين لأن هناك نظامين مستخدمين معاً. يستخدم مصنعو الأقراص النظام العشري غالباً، بينما تعرض أنظمة التشغيل القيم بالنظام الثنائي. لذلك قد يظهر قرص 1 TB بحجم يقارب 931 GiB.

## bit وbyte

- 1 bit هو أصغر وحدة ثنائية، 0 أو 1
- 1 byte = 8 bits
- سرعات الشبكة تقاس غالباً بالبت في الثانية، مثل Mbps
- التخزين يقاس عادة بالبايت، مثل GB أو TB

## عشري وثنائي

| الاسم | عشري | ثنائي |
|---|---|---|
| kilo | 1 kB = 1,000 B | 1 KiB = 1,024 B |
| mega | 1 MB = 1,000,000 B | 1 MiB = 1,048,576 B |
| giga | 1 GB = 1,000,000,000 B | 1 GiB = 1,073,741,824 B |
| tera | 1 TB = 1,000,000,000,000 B | 1 TiB = 1,099,511,627,776 B |

## أمثلة عملية

قرص 500 GB يحتوي على 500 مليار byte. عند عرضه بقاعدة 1024 يصبح حوالي 465 GiB. اتصال 500 Mbps يمكن نظرياً أن ينقل حوالي 62.5 MB/s قبل احتساب overhead.

استخدم [محول GB إلى MB](${convertLink('ar', 'gb-to-mb')}) أو [محول bytes إلى GB](${convertLink('ar', 'byte-to-gb')}) للتحقق بسرعة.`,
      hi: `डेटा स्टोरेज इकाइयां इसलिए उलझाती हैं क्योंकि दो प्रणालियां साथ-साथ चलती हैं। ड्राइव निर्माता अक्सर decimal system उपयोग करते हैं, जबकि operating system binary value दिखा सकता है। इसलिए 1 TB ड्राइव लगभग 931 GiB दिख सकती है।

## bits और bytes

- 1 bit सबसे छोटी binary इकाई है, 0 या 1
- 1 byte = 8 bits
- नेटवर्क गति अक्सर bits per second में होती है, जैसे Mbps
- स्टोरेज आमतौर पर bytes में होता है, जैसे GB या TB

## decimal और binary

| नाम | decimal | binary |
|---|---|---|
| kilo | 1 kB = 1,000 B | 1 KiB = 1,024 B |
| mega | 1 MB = 1,000,000 B | 1 MiB = 1,048,576 B |
| giga | 1 GB = 1,000,000,000 B | 1 GiB = 1,073,741,824 B |
| tera | 1 TB = 1,000,000,000,000 B | 1 TiB = 1,099,511,627,776 B |

## व्यावहारिक उदाहरण

500 GB ड्राइव में 500 अरब bytes होते हैं। base 1024 में दिखाने पर यह लगभग 465 GiB बनता है। 500 Mbps connection सैद्धांतिक रूप से 62.5 MB/s तक डाउनलोड कर सकता है।

तेज जांच के लिए [GB से MB कनवर्टर](${convertLink('hi', 'gb-to-mb')}) या [bytes से GB कनवर्टर](${convertLink('hi', 'byte-to-gb')}) का उपयोग करें।`,
      it: `Le unità di archiviazione possono confondere perché convivono due sistemi. I produttori di dischi usano spesso il sistema decimale, mentre i sistemi operativi mostrano spesso valori binari. Per questo un disco da 1 TB può apparire come circa 931 GiB.

## Bit e byte

- 1 bit è una cifra binaria, 0 o 1
- 1 byte = 8 bit
- Le velocità di rete sono spesso in bit al secondo, ad esempio Mbps
- Lo spazio di archiviazione è di solito in byte, ad esempio GB o TB

## Decimale e binario

| Nome | Decimale | Binario |
|---|---|---|
| kilo | 1 kB = 1.000 B | 1 KiB = 1.024 B |
| mega | 1 MB = 1.000.000 B | 1 MiB = 1.048.576 B |
| giga | 1 GB = 1.000.000.000 B | 1 GiB = 1.073.741.824 B |
| tera | 1 TB = 1.000.000.000.000 B | 1 TiB = 1.099.511.627.776 B |

## Esempi pratici

Un disco da 500 GB contiene 500 miliardi di byte. Visualizzato in base 1024 diventa circa 465 GiB. Una connessione da 500 Mbps può teoricamente scaricare a 62,5 MB/s prima dell'overhead.

Usa il [convertitore da GB a MB](${convertLink('it', 'gb-to-mb')}) o il [convertitore da byte a GB](${convertLink('it', 'byte-to-gb')}) per controllare rapidamente una dimensione.`,
    },
  },

  {
    slug: 'weight-mass',
    title: {
      en: 'Weight & Mass Conversion: kg, lb, oz, g — Never Second-Guess Again',
      zh: '重量与质量：kg、lb、oz、g 换算不再纠结',
      ja: '重量と質量：kg、lb、oz、g の変換にもう迷わない',
      ko: '무게와 질량: kg, lb, oz, g 변환 더 이상 헷갈리지 마세요',
      es: 'Conversión de Peso y Masa: kg, lb, oz, g — Nunca Más Dudas',
      pt: 'Conversão de Peso e Massa: kg, lb, oz, g — Nunca Mais Dúvidas',
      fr: 'Conversion poids et masse : kg, lb, oz et g sans hésiter',
      de: 'Gewicht und Masse umrechnen: kg, lb, oz und g sicher verwenden',
      ru: 'Перевод веса и массы: кг, фунты, унции и граммы',
      ar: 'تحويل الوزن والكتلة: كغ، رطل، أونصة وغرام',
      hi: 'वजन और द्रव्यमान रूपांतरण: kg, lb, oz और g',
      it: 'Conversione di peso e massa: kg, lb, oz e g senza dubbi',
    },
    description: {
      en: 'A complete guide to weight and mass unit conversions. Learn the differences, formulas, and practical applications for kilograms, pounds, ounces, and grams.',
      zh: '重量和质量单位换算的完整指南。了解千克、磅、盎司、克的差异、公式和实际应用。',
      ja: '重量と質量の単位変換の完全ガイド。キログラム、ポンド、オンス、グラムの違い、公式、実用的なアプリケーションを学びます。',
      ko: '무게와 질량 단위 변환의 완벽한 가이드. 킬로그램, 파운드, 온스, 그램의 차이, 공식 및 실제 응용을 알아보세요.',
      es: 'Una guía completa para las conversiones de unidades de peso y masa. Aprende las diferencias, fórmulas y aplicaciones prácticas de kilogramos, libras, onzas y gramos.',
      pt: 'Um guia completo para conversões de unidades de peso e massa. Aprenda as diferenças, fórmulas e aplicações práticas de quilogramas, libras, onças e gramas.',
      fr: 'Guide pratique pour convertir kilogrammes, livres, onces et grammes dans les recettes, le sport, les achats et les mesures du quotidien.',
      de: 'Praxisleitfaden für Kilogramm, Pfund, Unzen und Gramm in Rezepten, Sport, Einkauf und Alltag.',
      ru: 'Практическое руководство по переводу килограммов, фунтов, унций и граммов для рецептов, спорта, покупок и быта.',
      ar: 'دليل عملي لتحويل الكيلوغرامات والأرطال والأونصات والغرامات في الوصفات والرياضة والتسوق والاستخدام اليومي.',
      hi: 'रेसिपी, फिटनेस, खरीदारी और रोजमर्रा के उपयोग के लिए किलोग्राम, पाउंड, औंस और ग्राम बदलने की गाइड।',
      it: 'Guida pratica per convertire chilogrammi, libbre, once e grammi in ricette, sport, acquisti e uso quotidiano.',
    },
    date: '2025-02-05',
    body: {
      en: `Weight and mass are terms often used interchangeably in daily life, but they have distinct scientific meanings. Mass measures the amount of matter in an object; weight is the force of gravity on that mass. On Earth, the difference is negligible for everyday purposes.

## The Metric System (SI)

| Unit | Symbol | Equivalent in kg | Common Uses |
|---|---|---|---|
| Milligram | mg | 0.000001 | Medication doses |
| Gram | g | 0.001 | Cooking, groceries |
| Kilogram | kg | 1 | Body weight, general use |
| Tonne | t | 1000 | Vehicles, industry |

## The Imperial/US System

| Unit | Symbol | Equivalent in kg | Common Uses |
|---|---|---|---|
| Ounce | oz | 0.0283495 | Cooking, precious metals |
| Pound | lb | 0.453592 | Body weight, groceries |
| Stone | st | 6.35029 | Body weight (UK, Ireland) |

## Conversion Formulas

**Metric to Imperial**: 1 g = 0.035274 oz | 1 kg = 2.20462 lb

**Imperial to Metric**: 1 oz = 28.3495 g | 1 lb = 453.592 g = 0.453592 kg

**Special: Troy Weight (Precious Metals)**: 1 troy ounce = 31.1035 g (used for gold, silver, platinum)

## Quick Conversion Table

| kg | lb | oz | Stone |
|---|---|---|---|
| 0.5 | 1.10 | 17.6 | 0.079 |
| 1 | 2.20 | 35.3 | 0.157 |
| 5 | 11.0 | 176 | 0.787 |
| 10 | 22.0 | 353 | 1.57 |
| 70 | 154 | 2469 | 11.0 |
| 100 | 220 | 3527 | 15.7 |

## Practical Examples

**Body Weight**: To convert pounds to kg, divide by 2.2. A 70 kg person weighs about 154 lb. In the UK, people often use stone: 70 kg = 11 stone.

**Cooking**: European recipes use grams; American recipes use cups + ounces. A 500 g flour package is about 17.6 oz. A stick of butter (US) = 113 g.

**Fitness**: US gym plates are in pounds (45 lb bar); European plates in kg (20 kg bar). An American bench pressing 225 lb is lifting about 102 kg.

Use our [kg to lbs Converter](${convertLink('en', 'kg-to-lb')}) for instant weight conversions.`,
      zh: `重量和质量在日常生活中常互换使用，但科学上含义不同。质量是物质量的度量，重量是重力对质量的作用力。

**公制**：1 g = 0.001 kg，1 t = 1000 kg。**英制**：1 oz = 28.3495 g，1 lb = 453.592 g，1 stone = 6.35 kg（英国用于体重）。

**换算**：1 kg = 2.20462 lb，1 lb = 0.453592 kg。70 kg ≈ 154 lb ≈ 11 stone。

**金衡制**：1金衡盎司 = 31.1035 g（用于黄金、白银）。

使用我们的[千克到磅换算器](https://unit.toolconv.com/zh/convert/kg-to-lb/)进行即时重量换算。`,
      ja: `重量と質量は日常的に同じ意味で使われることが多いですが、科学的には異なります。質量は物体の物質量、重量は重力の力です。

**メートル法**：1 kg = 2.20462 lb。**ヤードポンド法**：1 lb = 0.453592 kg。70 kg ≈ 154 lb。

当社の[kgからlbへの変換ツール](${convertLink('ja', 'kg-to-lb')})をご利用ください。`,
      ko: `무게와 질량은 일상생활에서 같은 의미로 사용되지만 과학적으로 다릅니다. 질량은 물질의 양, 무게는 중력의 힘입니다.

**미터법**：1 kg = 2.20462 lb。**야드파운드법**：1 lb = 0.453592 kg。70 kg ≈ 154 lb。

[kg에서 lb 변환기](${convertLink('ko', 'kg-to-lb')})를 사용해보세요.`,
      es: `Peso y masa son términos distintos científicamente. La masa mide la cantidad de materia; el peso es la fuerza de gravedad.

**Métrico**：1 kg = 2.20462 lb。**Imperial**：1 lb = 0.453592 kg。

Use nuestro [Conversor de kg a lb](${convertLink('es', 'kg-to-lb')}).`,
      pt: `Peso e massa são termos distintos cientificamente. Massa mede a quantidade de matéria; peso é a força da gravidade.

**Métrico**：1 kg = 2,20462 lb。**Imperial**：1 lb = 0,453592 kg。

Use nosso [Conversor de kg para lb](${convertLink('pt', 'kg-to-lb')}).`,
      fr: `Dans la vie courante, poids et masse sont souvent utilisés comme synonymes. En science, la masse mesure la quantité de matière, tandis que le poids dépend de la gravité. Pour les recettes, les colis, le sport et les achats, les conversions entre kg, lb, oz et g sont toutefois suffisantes.

## Unités courantes

| Unité | Symbole | Équivalent | Usage |
|---|---|---|---|
| Milligramme | mg | 0,001 g | Médicaments |
| Gramme | g | 0,001 kg | Cuisine, achats |
| Kilogramme | kg | 1 kg | Poids corporel, colis |
| Once | oz | 28,3495 g | Recettes, métaux précieux |
| Livre | lb | 0,453592 kg | Poids corporel, fitness |

## Formules utiles

- 1 kg = 2,20462 lb
- 1 lb = 0,453592 kg
- 1 oz = 28,3495 g
- 1 g = 0,035274 oz
- 1 stone = 6,35029 kg

## Repères rapides

| kg | lb | oz |
|---|---|---|
| 0,5 | 1,10 | 17,6 |
| 1 | 2,20 | 35,3 |
| 5 | 11,0 | 176 |
| 70 | 154 | 2469 |
| 100 | 220 | 3527 |

## Exemples pratiques

Une personne de 70 kg pèse environ 154 lb. Un paquet de farine de 500 g vaut environ 17,6 oz. En salle de sport, une barre de 45 lb correspond à environ 20,4 kg.

Utilisez le [convertisseur kg vers lb](${convertLink('fr', 'kg-to-lb')}) ou le [convertisseur lb vers kg](${convertLink('fr', 'lb-to-kg')}) pour obtenir un résultat immédiat.`,
      de: `Im Alltag werden Gewicht und Masse oft gleich verwendet. Wissenschaftlich misst Masse die Menge an Materie, während Gewicht von der Schwerkraft abhängt. Für Rezepte, Pakete, Fitness und Einkäufe reichen die Umrechnungen zwischen kg, lb, oz und g meist vollkommen aus.

## Häufige Einheiten

| Einheit | Symbol | Entspricht | Verwendung |
|---|---|---|---|
| Milligramm | mg | 0,001 g | Medikamente |
| Gramm | g | 0,001 kg | Küche, Einkauf |
| Kilogramm | kg | 1 kg | Körpergewicht, Pakete |
| Unze | oz | 28,3495 g | Rezepte, Edelmetalle |
| Pfund | lb | 0,453592 kg | Fitness, Körpergewicht |

## Wichtige Formeln

- 1 kg = 2,20462 lb
- 1 lb = 0,453592 kg
- 1 oz = 28,3495 g
- 1 g = 0,035274 oz
- 1 stone = 6,35029 kg

## Schnelle Richtwerte

| kg | lb | oz |
|---|---|---|
| 0,5 | 1,10 | 17,6 |
| 1 | 2,20 | 35,3 |
| 5 | 11,0 | 176 |
| 70 | 154 | 2469 |
| 100 | 220 | 3527 |

## Praxisbeispiele

Eine Person mit 70 kg wiegt etwa 154 lb. Eine 500-g-Packung Mehl entspricht ungefähr 17,6 oz. Im Fitnessstudio sind 45 lb etwa 20,4 kg.

Nutzen Sie den [kg-in-lb-Rechner](${convertLink('de', 'kg-to-lb')}) oder den [lb-in-kg-Rechner](${convertLink('de', 'lb-to-kg')}) für schnelle Umrechnungen.`,
      ru: `В быту вес и масса часто используются как синонимы. В науке масса показывает количество вещества, а вес зависит от силы тяжести. Для рецептов, посылок, спорта и покупок достаточно уверенно переводить kg, lb, oz и g.

## Частые единицы

| Единица | Символ | Эквивалент | Где используется |
|---|---|---|---|
| Миллиграмм | mg | 0,001 г | Лекарства |
| Грамм | g | 0,001 кг | Кулинария, покупки |
| Килограмм | kg | 1 кг | Вес тела, посылки |
| Унция | oz | 28,3495 г | Рецепты, металлы |
| Фунт | lb | 0,453592 кг | Фитнес, вес тела |

## Важные формулы

- 1 kg = 2,20462 lb
- 1 lb = 0,453592 kg
- 1 oz = 28,3495 g
- 1 g = 0,035274 oz
- 1 stone = 6,35029 kg

## Быстрые ориентиры

| kg | lb | oz |
|---|---|---|
| 0,5 | 1,10 | 17,6 |
| 1 | 2,20 | 35,3 |
| 5 | 11,0 | 176 |
| 70 | 154 | 2469 |
| 100 | 220 | 3527 |

## Практические примеры

Человек весом 70 кг весит примерно 154 lb. Упаковка муки 500 г равна примерно 17,6 oz. В спортзале гриф 45 lb соответствует примерно 20,4 кг.

Используйте [конвертер kg в lb](${convertLink('ru', 'kg-to-lb')}) или [конвертер lb в kg](${convertLink('ru', 'lb-to-kg')}) для быстрой проверки.`,
      ar: `في الحياة اليومية نستخدم الوزن والكتلة غالباً بالمعنى نفسه. علمياً، الكتلة تقيس كمية المادة، أما الوزن فيتأثر بالجاذبية. وللوصفات والطرود والرياضة والتسوق تكفي معرفة التحويل بين kg وlb وoz وg.

## وحدات شائعة

| الوحدة | الرمز | المكافئ | الاستخدام |
|---|---|---|---|
| ملليغرام | mg | 0.001 غ | الأدوية |
| غرام | g | 0.001 كغ | الطبخ والتسوق |
| كيلوغرام | kg | 1 كغ | وزن الجسم والطرود |
| أونصة | oz | 28.3495 غ | الوصفات والمعادن |
| رطل | lb | 0.453592 كغ | الرياضة ووزن الجسم |

## صيغ مهمة

- 1 kg = 2.20462 lb
- 1 lb = 0.453592 kg
- 1 oz = 28.3495 g
- 1 g = 0.035274 oz
- 1 stone = 6.35029 kg

## مراجع سريعة

| kg | lb | oz |
|---|---|---|
| 0.5 | 1.10 | 17.6 |
| 1 | 2.20 | 35.3 |
| 5 | 11.0 | 176 |
| 70 | 154 | 2469 |
| 100 | 220 | 3527 |

## أمثلة عملية

شخص وزنه 70 kg يساوي حوالي 154 lb. عبوة دقيق 500 g تساوي نحو 17.6 oz. وفي النادي الرياضي، قضيب 45 lb يساوي تقريباً 20.4 kg.

استخدم [محول kg إلى lb](${convertLink('ar', 'kg-to-lb')}) أو [محول lb إلى kg](${convertLink('ar', 'lb-to-kg')}) للحصول على نتيجة فورية.`,
      hi: `रोजमर्रा की भाषा में वजन और द्रव्यमान को अक्सर एक जैसा कहा जाता है। विज्ञान में द्रव्यमान पदार्थ की मात्रा है, जबकि वजन गुरुत्वाकर्षण पर निर्भर करता है। रेसिपी, पार्सल, फिटनेस और खरीदारी में kg, lb, oz और g के रूपांतरण सबसे उपयोगी होते हैं।

## सामान्य इकाइयां

| इकाई | प्रतीक | बराबर | उपयोग |
|---|---|---|---|
| मिलीग्राम | mg | 0.001 g | दवा |
| ग्राम | g | 0.001 kg | खाना, खरीदारी |
| किलोग्राम | kg | 1 kg | शरीर का वजन, पार्सल |
| औंस | oz | 28.3495 g | रेसिपी, धातु |
| पाउंड | lb | 0.453592 kg | फिटनेस, शरीर का वजन |

## जरूरी सूत्र

- 1 kg = 2.20462 lb
- 1 lb = 0.453592 kg
- 1 oz = 28.3495 g
- 1 g = 0.035274 oz
- 1 stone = 6.35029 kg

## त्वरित संदर्भ

| kg | lb | oz |
|---|---|---|
| 0.5 | 1.10 | 17.6 |
| 1 | 2.20 | 35.3 |
| 5 | 11.0 | 176 |
| 70 | 154 | 2469 |
| 100 | 220 | 3527 |

## व्यावहारिक उदाहरण

70 kg का वजन लगभग 154 lb होता है। 500 g आटे का पैक करीब 17.6 oz है। जिम में 45 lb बार लगभग 20.4 kg होता है।

तेज परिणाम के लिए [kg से lb कनवर्टर](${convertLink('hi', 'kg-to-lb')}) या [lb से kg कनवर्टर](${convertLink('hi', 'lb-to-kg')}) का उपयोग करें।`,
      it: `Nel linguaggio quotidiano peso e massa vengono spesso usati come sinonimi. In scienza, la massa misura la quantità di materia, mentre il peso dipende dalla gravità. Per ricette, pacchi, sport e acquisti sono fondamentali le conversioni tra kg, lb, oz e g.

## Unità comuni

| Unità | Simbolo | Equivalente | Uso |
|---|---|---|---|
| Milligrammo | mg | 0,001 g | Farmaci |
| Grammo | g | 0,001 kg | Cucina, acquisti |
| Chilogrammo | kg | 1 kg | Peso corporeo, pacchi |
| Oncia | oz | 28,3495 g | Ricette, metalli |
| Libbra | lb | 0,453592 kg | Fitness, peso corporeo |

## Formule utili

- 1 kg = 2,20462 lb
- 1 lb = 0,453592 kg
- 1 oz = 28,3495 g
- 1 g = 0,035274 oz
- 1 stone = 6,35029 kg

## Riferimenti rapidi

| kg | lb | oz |
|---|---|---|
| 0,5 | 1,10 | 17,6 |
| 1 | 2,20 | 35,3 |
| 5 | 11,0 | 176 |
| 70 | 154 | 2469 |
| 100 | 220 | 3527 |

## Esempi pratici

Una persona di 70 kg pesa circa 154 lb. Un pacco di farina da 500 g equivale a circa 17,6 oz. In palestra, una barra da 45 lb pesa circa 20,4 kg.

Usa il [convertitore da kg a lb](${convertLink('it', 'kg-to-lb')}) o il [convertitore da lb a kg](${convertLink('it', 'lb-to-kg')}) per un risultato immediato.`,
    },
  },

  {
    slug: 'area-units',
    title: {
      en: 'Area Unit Conversion: Hectares, Acres, Square Meters, Square Feet Explained',
      zh: '面积单位换算：公顷、亩、平方米、平方英尺换算',
      ja: '面積単位変換：ヘクタール、エーカー、平方メートル、平方フィートの解説',
      ko: '면적 단위 변환: 헥타르, 에이커, 제곱미터, 제곱피트 설명',
      es: 'Conversión de Unidades de Área: Hectáreas, Acres, Metros Cuadrados, Pies Cuadrados Explicados',
      pt: 'Conversão de Unidades de Área: Hectares, Acres, Metros Quadrados, Pés Quadrados Explicados',
      fr: 'Conversion des surfaces : hectares, acres, mètres carrés et pieds carrés',
      de: 'Flächeneinheiten umrechnen: Hektar, Acre, Quadratmeter und Quadratfuß',
      ru: 'Перевод площади: гектары, акры, квадратные метры и квадратные футы',
      ar: 'تحويل وحدات المساحة: الهكتار والفدان والمتر والقدم المربع',
      hi: 'क्षेत्रफल इकाई रूपांतरण: हेक्टेयर, एकड़, वर्ग मीटर और वर्ग फुट',
      it: 'Conversione delle superfici: ettari, acri, metri quadrati e piedi quadrati',
    },
    description: {
      en: 'Everything you need to know about area unit conversions. From real estate to agriculture, master hectares, acres, square meters, and square feet.',
      zh: '面积单位换算所需的一切知识。从房地产到农业，掌握公顷、英亩、平方米和平方英尺。',
      ja: '面積単位変換について知っておくべきすべて。不動産から農業まで、ヘクタール、エーカー、平方メートル、平方フィートをマスター。',
      ko: '면적 단위 변환에 대해 알아야 할 모든 것. 부동산에서 농업까지 헥타르, 에이커, 제곱미터, 제곱피트를 마스터하세요.',
      es: 'Todo lo que necesitas saber sobre conversiones de unidades de área. Desde bienes raíces hasta agricultura, domina hectáreas, acres, metros cuadrados y pies cuadrados.',
      pt: 'Tudo o que você precisa saber sobre conversões de unidades de área. Do setor imobiliário à agricultura, domine hectares, acres, metros quadrados e pés quadrados.',
      fr: 'Convertissez les surfaces pour immobilier, agriculture et construction avec les formules entre m², ft², hectares et acres.',
      de: 'Flächen für Immobilien, Landwirtschaft und Bau sicher umrechnen, mit Formeln für m², ft², Hektar und Acre.',
      ru: 'Перевод площади для недвижимости, сельского хозяйства и строительства с формулами для м², ft², гектаров и акров.',
      ar: 'حوّل المساحات للعقارات والزراعة والبناء مع صيغ المتر المربع والقدم المربع والهكتار والفدان.',
      hi: 'रियल एस्टेट, कृषि और निर्माण के लिए m², ft², hectare और acre के सूत्रों के साथ क्षेत्रफल बदलें।',
      it: 'Converti le superfici per immobiliare, agricoltura e edilizia con formule per m², ft², ettari e acri.',
    },
    date: '2025-02-08',
    body: {
      en: `Area measurement is essential in real estate, construction, agriculture, and land management. Different countries use different units — the US relies on square feet and acres, while most of the world uses square meters and hectares. Understanding these conversions is crucial for international property transactions and land management.

## Key Area Units

**Square Meter (m²)**: The SI unit for area. A standard parking space is about 15 m². A typical bedroom is 15-20 m².

**Square Foot (ft²)**: Primary real estate unit in the US, Canada, and UK. A typical American bedroom is 120-150 ft². A 2,000 ft² house is considered average family size.

**Hectare (ha)**: Used for agriculture and land measurement outside the US. 1 ha = 10,000 m² — roughly the size of a rugby or soccer field. Farmers in Europe typically work 50-200 ha farms.

**Acre (ac)**: Standard land unit in the US and UK. 1 acre = 43,560 ft² — about the size of an American football field (excluding end zones). A typical US suburban lot is 0.25 acres.

**Other Units**: Square kilometer (km²) for large areas, square mile (mi²) for US counties/townships, mu (亩) in China (1 mu = 666.67 m²).

## Conversion Formulas

- 1 m² = 10.7639 ft²
- 1 ft² = 0.092903 m²
- 1 ha = 2.47105 ac
- 1 ac = 0.404686 ha
- 1 km² = 0.386102 mi²

## Quick Conversion Table

| m² | ft² | ha | ac |
|---|---|---|---|
| 10 | 107.6 | 0.001 | 0.00247 |
| 100 | 1076 | 0.01 | 0.0247 |
| 1000 | 10764 | 0.1 | 0.247 |
| 10000 | 107639 | 1 | 2.471 |
| 40469 | 435600 | 4.047 | 10 |

## Practical Examples

**Real Estate**: A 2,000 ft² US house ≈ 186 m². A 100 m² European apartment ≈ 1,076 ft². A 1/4 acre suburban lot ≈ 1,011 m².

**Agriculture**: A US farmer working 160 acres handles about 65 ha. A European 50 ha farm ≈ 124 acres. In China, 1 ha = 15 mu.

**Construction**: Floor tiles priced per ft² in US, per m² elsewhere. Carpet follows the same pattern.

Use our [Square Meters to Square Feet Converter](${convertLink('en', 'sqm-to-sqft')}) for quick area conversions.`,
      zh: `面积测量在房地产、建筑、农业中至关重要。美国使用平方英尺和英亩，世界大部分地区使用平方米和公顷。

**关键单位**：1 m² = 10.7639 ft²。1 ha = 10,000 m²。1 ac = 43,560 ft²。1亩 = 666.67 m²（中国）。

**换算**：1 ha = 2.47105 ac，1 ac = 0.404686 ha。2000 ft²住宅 ≈ 186 m²。

使用我们的[平方米到平方英尺换算器](https://unit.toolconv.com/zh/convert/sqm-to-sqft/)进行快速面积换算。`,
      ja: `面積測定は不動産、建設、農業において不可欠です。米国は平方フィートとエーカーを、世界の大部分は平方メートルとヘクタールを使用します。

当社の[平方メートルから平方フィートへの変換ツール](${convertLink('ja', 'sqm-to-sqft')})をご利用ください。`,
      ko: `면적 측정은 부동산, 건설, 농업에서 필수적입니다. 미국은 제곱피트와 에이커를, 대부분의 국가는 제곱미터와 헥타르를 사용합니다.

[제곱미터에서 제곱피트 변환기](${convertLink('ko', 'sqm-to-sqft')})를 사용해보세요.`,
      es: `La medición de área es esencial en bienes raíces, construcción y agricultura. EE.UU. usa pies cuadrados y acres; la mayoría del mundo usa metros cuadrados y hectáreas.

Use nuestro [Conversor de m² a ft²](${convertLink('es', 'sqm-to-sqft')}).`,
      pt: `A medição de área é essencial no setor imobiliário, construção e agricultura. Os EUA usam pés quadrados e acres; a maior parte do mundo usa metros quadrados e hectares.

Use nosso [Conversor de m² para ft²](${convertLink('pt', 'sqm-to-sqft')}).`,
      fr: `La mesure de surface est indispensable dans l'immobilier, l'agriculture, la construction et l'aménagement du territoire. Les annonces immobilières utilisent souvent les mètres carrés en Europe, les pieds carrés en Amérique du Nord, et les terrains agricoles alternent entre hectares et acres.

## Unités clés

| Unité | Symbole | Équivalent | Usage |
|---|---|---|---|
| Mètre carré | m² | 1 m² | Logement, plans |
| Pied carré | ft² | 0,092903 m² | Immobilier US/UK |
| Hectare | ha | 10 000 m² | Agriculture, terrains |
| Acre | ac | 4 046,86 m² | Terrains US/UK |
| Kilomètre carré | km² | 1 000 000 m² | Régions, cartes |

## Formules utiles

- 1 m² = 10,7639 ft²
- 1 ft² = 0,092903 m²
- 1 ha = 2,47105 acres
- 1 acre = 0,404686 ha
- 1 km² = 100 ha

## Repères rapides

| Surface | Équivalent approximatif |
|---|---|
| 100 m² | 1 076 ft² |
| 2 000 ft² | 186 m² |
| 1 hectare | 2,47 acres |
| 1 acre | 4 047 m² |

## Exemples pratiques

Un appartement de 100 m² correspond à environ 1 076 ft². Une maison américaine de 2 000 ft² représente environ 186 m². Un terrain de 5 acres équivaut à environ 2,02 hectares.

Utilisez le [convertisseur m² vers ft²](${convertLink('fr', 'sqm-to-sqft')}) ou le [convertisseur ft² vers m²](${convertLink('fr', 'sqft-to-sqm')}) pour comparer rapidement des surfaces.`,
      de: `Flächenangaben sind in Immobilien, Landwirtschaft, Bau und Landverwaltung unverzichtbar. In Europa werden Wohnungen meist in Quadratmetern angegeben, in Nordamerika häufig in Quadratfuß. Landwirtschaftliche Flächen wechseln oft zwischen Hektar und Acre.

## Wichtige Einheiten

| Einheit | Symbol | Entspricht | Verwendung |
|---|---|---|---|
| Quadratmeter | m² | 1 m² | Wohnungen, Pläne |
| Quadratfuß | ft² | 0,092903 m² | Immobilien US/UK |
| Hektar | ha | 10.000 m² | Landwirtschaft, Land |
| Acre | ac | 4.046,86 m² | Grundstücke US/UK |
| Quadratkilometer | km² | 1.000.000 m² | Karten, Regionen |

## Wichtige Formeln

- 1 m² = 10,7639 ft²
- 1 ft² = 0,092903 m²
- 1 ha = 2,47105 Acre
- 1 Acre = 0,404686 ha
- 1 km² = 100 ha

## Schnelle Richtwerte

| Fläche | Ungefährer Gegenwert |
|---|---|
| 100 m² | 1.076 ft² |
| 2.000 ft² | 186 m² |
| 1 Hektar | 2,47 Acre |
| 1 Acre | 4.047 m² |

## Praxisbeispiele

Eine Wohnung mit 100 m² hat ungefähr 1.076 ft². Ein US-Haus mit 2.000 ft² entspricht etwa 186 m². Ein Grundstück mit 5 Acre sind ungefähr 2,02 Hektar.

Nutzen Sie den [m²-in-ft²-Rechner](${convertLink('de', 'sqm-to-sqft')}) oder den [ft²-in-m²-Rechner](${convertLink('de', 'sqft-to-sqm')}) für schnelle Vergleiche.`,
      ru: `Площадь важна в недвижимости, строительстве, сельском хозяйстве и управлении земельными участками. В Европе жилье обычно указывают в квадратных метрах, в США и Канаде часто в квадратных футах, а землю сравнивают в гектарах и акрах.

## Основные единицы

| Единица | Символ | Эквивалент | Где используется |
|---|---|---|---|
| Квадратный метр | m² | 1 m² | Жилье, планы |
| Квадратный фут | ft² | 0,092903 m² | Недвижимость US/UK |
| Гектар | ha | 10 000 m² | Земля, сельское хозяйство |
| Акр | ac | 4 046,86 m² | Участки US/UK |
| Квадратный километр | km² | 1 000 000 m² | Карты, регионы |

## Важные формулы

- 1 m² = 10,7639 ft²
- 1 ft² = 0,092903 m²
- 1 ha = 2,47105 acres
- 1 acre = 0,404686 ha
- 1 km² = 100 ha

## Быстрые ориентиры

| Площадь | Примерный эквивалент |
|---|---|
| 100 m² | 1 076 ft² |
| 2 000 ft² | 186 m² |
| 1 гектар | 2,47 acres |
| 1 acre | 4 047 m² |

## Практические примеры

Квартира 100 m² равна примерно 1 076 ft². Дом 2 000 ft² соответствует около 186 m². Участок 5 acres — это примерно 2,02 ha.

Используйте [конвертер m² в ft²](${convertLink('ru', 'sqm-to-sqft')}) или [конвертер ft² в m²](${convertLink('ru', 'sqft-to-sqm')}) для быстрого сравнения.`,
      ar: `قياس المساحة ضروري في العقارات والزراعة والبناء وإدارة الأراضي. تستخدم معظم الدول المتر المربع في إعلانات العقارات، بينما تنتشر القدم المربعة في أمريكا الشمالية، وتستخدم الهكتارات والأفدنة للأراضي الزراعية.

## وحدات أساسية

| الوحدة | الرمز | المكافئ | الاستخدام |
|---|---|---|---|
| متر مربع | m² | 1 m² | الشقق والمخططات |
| قدم مربع | ft² | 0.092903 m² | العقارات الأمريكية والبريطانية |
| هكتار | ha | 10,000 m² | الزراعة والأراضي |
| فدان/أكر | ac | 4,046.86 m² | الأراضي في US/UK |
| كيلومتر مربع | km² | 1,000,000 m² | الخرائط والمناطق |

## صيغ مهمة

- 1 m² = 10.7639 ft²
- 1 ft² = 0.092903 m²
- 1 ha = 2.47105 acres
- 1 acre = 0.404686 ha
- 1 km² = 100 ha

## مراجع سريعة

| المساحة | المكافئ التقريبي |
|---|---|
| 100 m² | 1,076 ft² |
| 2,000 ft² | 186 m² |
| 1 ha | 2.47 acres |
| 1 acre | 4,047 m² |

## أمثلة عملية

شقة مساحتها 100 m² تساوي حوالي 1,076 ft². منزل بمساحة 2,000 ft² يساوي تقريباً 186 m². أرض 5 acres تساوي حوالي 2.02 ha.

استخدم [محول m² إلى ft²](${convertLink('ar', 'sqm-to-sqft')}) أو [محول ft² إلى m²](${convertLink('ar', 'sqft-to-sqm')}) للمقارنة بسرعة.`,
      hi: `क्षेत्रफल माप रियल एस्टेट, कृषि, निर्माण और भूमि प्रबंधन में जरूरी है। अधिकतर देशों में घर और फ्लैट वर्ग मीटर में दिखाए जाते हैं, जबकि अमेरिका और कनाडा में वर्ग फुट आम है। खेतों और जमीन के लिए hectare और acre दोनों मिलते हैं।

## मुख्य इकाइयां

| इकाई | प्रतीक | बराबर | उपयोग |
|---|---|---|---|
| वर्ग मीटर | m² | 1 m² | घर, प्लान |
| वर्ग फुट | ft² | 0.092903 m² | US/UK रियल एस्टेट |
| हेक्टेयर | ha | 10,000 m² | खेती, जमीन |
| एकड़ | ac | 4,046.86 m² | जमीन US/UK |
| वर्ग किलोमीटर | km² | 1,000,000 m² | नक्शे, क्षेत्र |

## जरूरी सूत्र

- 1 m² = 10.7639 ft²
- 1 ft² = 0.092903 m²
- 1 ha = 2.47105 acres
- 1 acre = 0.404686 ha
- 1 km² = 100 ha

## त्वरित संदर्भ

| क्षेत्रफल | लगभग बराबर |
|---|---|
| 100 m² | 1,076 ft² |
| 2,000 ft² | 186 m² |
| 1 hectare | 2.47 acres |
| 1 acre | 4,047 m² |

## व्यावहारिक उदाहरण

100 m² का अपार्टमेंट लगभग 1,076 ft² होता है। 2,000 ft² का घर लगभग 186 m² है। 5 acre जमीन करीब 2.02 hectare होती है।

तेज तुलना के लिए [m² से ft² कनवर्टर](${convertLink('hi', 'sqm-to-sqft')}) या [ft² से m² कनवर्टर](${convertLink('hi', 'sqft-to-sqm')}) का उपयोग करें।`,
      it: `La misura della superficie è essenziale in immobiliare, agricoltura, edilizia e gestione del territorio. In Europa gli immobili sono spesso indicati in metri quadrati, mentre in Nord America sono comuni i piedi quadrati. Per i terreni si usano spesso ettari e acri.

## Unità principali

| Unità | Simbolo | Equivalente | Uso |
|---|---|---|---|
| Metro quadrato | m² | 1 m² | Case, planimetrie |
| Piede quadrato | ft² | 0,092903 m² | Immobiliare US/UK |
| Ettaro | ha | 10.000 m² | Agricoltura, terreni |
| Acro | ac | 4.046,86 m² | Terreni US/UK |
| Chilometro quadrato | km² | 1.000.000 m² | Mappe, regioni |

## Formule utili

- 1 m² = 10,7639 ft²
- 1 ft² = 0,092903 m²
- 1 ha = 2,47105 acri
- 1 acro = 0,404686 ha
- 1 km² = 100 ha

## Riferimenti rapidi

| Superficie | Equivalente approssimativo |
|---|---|
| 100 m² | 1.076 ft² |
| 2.000 ft² | 186 m² |
| 1 ettaro | 2,47 acri |
| 1 acro | 4.047 m² |

## Esempi pratici

Un appartamento da 100 m² equivale a circa 1.076 ft². Una casa da 2.000 ft² corrisponde a circa 186 m². Un terreno da 5 acri equivale a circa 2,02 ettari.

Usa il [convertitore da m² a ft²](${convertLink('it', 'sqm-to-sqft')}) o il [convertitore da ft² a m²](${convertLink('it', 'sqft-to-sqm')}) per confrontare rapidamente le superfici.`,
    },
  },

  {
    slug: 'volume-units',
    title: {
      en: 'Volume Unit Conversion: Liters, Gallons, Milliliters, Cubic Meters Explained',
      zh: '体积单位换算：升、加仑、毫升、立方米的换算',
      ja: '体積単位変換：リットル、ガロン、ミリリットル、立方メートルの解説',
      ko: '부피 단위 변환: 리터, 갤런, 밀리리터, 세제곱미터 설명',
      es: 'Conversión de Unidades de Volumen: Litros, Galones, Mililitros, Metros Cúbicos Explicados',
      pt: 'Conversão de Unidades de Volume: Litros, Galões, Mililitros, Metros Cúbicos Explicados',
      fr: 'Conversion des volumes : litres, gallons, millilitres et mètres cubes',
      de: 'Volumeneinheiten umrechnen: Liter, Gallonen, Milliliter und Kubikmeter',
      ru: 'Перевод объема: литры, галлоны, миллилитры и кубические метры',
      ar: 'تحويل وحدات الحجم: اللترات والغالونات والملليلترات والأمتار المكعبة',
      hi: 'आयतन इकाई रूपांतरण: लीटर, गैलन, मिलीलीटर और घन मीटर',
      it: 'Conversione del volume: litri, galloni, millilitri e metri cubi',
    },
    description: {
      en: 'Master volume unit conversions for cooking, fuel, industry, and science. Learn the differences between US and UK gallons, liters, and cubic meters.',
      zh: '掌握烹饪、燃料、工业和科学中的体积单位换算。了解美制加仑、英制加仑、升和立方米的区别。',
      ja: '料理、燃料、産業、科学のための体積単位変換をマスター。米ガロンと英ガロン、リットル、立方メートルの違いを学びます。',
      ko: '요리, 연료, 산업 및 과학을 위한 부피 단위 변환을 마스터하세요. 미국 갤런과 영국 갤런, 리터, 세제곱미터의 차이를 알아보세요.',
      es: 'Domina las conversiones de unidades de volumen para cocina, combustible, industria y ciencia. Aprende las diferencias entre galones estadounidenses y británicos, litros y metros cúbicos.',
      pt: 'Domine as conversões de unidades de volume para culinária, combustível, indústria e ciência. Aprenda as diferenças entre galões americanos e britânicos, litros e metros cúbicos.',
      fr: 'Formules et repères pour convertir les volumes en cuisine, carburant, industrie et sciences, y compris gallons US et UK.',
      de: 'Formeln und Richtwerte für Volumen in Küche, Kraftstoff, Industrie und Wissenschaft, inklusive US- und UK-Gallonen.',
      ru: 'Формулы и ориентиры для перевода объема в кулинарии, топливе, промышленности и науке, включая галлоны США и Великобритании.',
      ar: 'صيغ ومراجع لتحويل الحجم في الطبخ والوقود والصناعة والعلوم، مع الفرق بين الغالون الأمريكي والبريطاني.',
      hi: 'रसोई, ईंधन, उद्योग और विज्ञान में आयतन बदलने के सूत्र, US और UK gallon के अंतर सहित।',
      it: 'Formule e riferimenti per convertire volumi in cucina, carburante, industria e scienza, inclusi galloni US e UK.',
    },
    date: '2025-02-12',
    body: {
      en: `Volume measurement is crucial in countless applications, from cooking recipes to fuel consumption, industrial chemical processing to medical dosing. Understanding the relationships between different volume units is essential for professionals and everyday users alike.

## The Metric System

| Unit | Symbol | Equivalent in L | Uses |
|---|---|---|---|
| Milliliter | mL | 0.001 | Cooking, medicine |
| Centiliter | cL | 0.01 | Spirits, beverages |
| Liter | L | 1 | Everyday, fuel |
| Cubic meter | m³ | 1000 | Water, gas |

## The Imperial/US System

| Unit | Symbol | Equivalent in L | Uses |
|---|---|---|---|
| Fluid ounce | fl oz | 0.0295735 | Beverages |
| Cup | cup | 0.236588 | Cooking (US) |
| Pint | pt | 0.473176 | Beer, milk (US) |
| Quart | qt | 0.946353 | Milk, oil (US) |
| Gallon (US) | gal | 3.78541 | Fuel, milk |
| Gallon (UK) | gal | 4.54609 | Fuel (UK) |

## Critical: US vs UK Gallons

This is one of the most important volume facts: **US and UK gallons are different!**
- 1 US gallon = 3.78541 L
- 1 UK gallon = 4.54609 L
- 1 UK gallon = 1.20095 US gallons

This affects fuel economy calculations, beer measurements, and industrial fluid handling. A car getting 30 MPG (US) gets 7.84 L/100km, while 30 MPG (UK) = 9.42 L/100km — a 20% difference!

## Quick Conversion

| L | US gal | UK gal | US qt |
|---|---|---|---|
| 1 | 0.264 | 0.220 | 1.057 |
| 5 | 1.321 | 1.100 | 5.284 |
| 10 | 2.642 | 2.200 | 10.567 |
| 100 | 26.417 | 21.997 | 105.669 |

## Practical Examples

**Fuel Economy**: Always check whether MPG is US or UK gallons. The difference is significant — UK MPG numbers are about 20% higher for the same vehicle.

**Cooking**: A US cup = 236.6 mL while a UK cup = 284 mL. British recipes need adjustment when using US measuring cups.

**Swimming Pools**: A typical residential pool holds 50,000-100,000 L (13,000-26,000 US gallons).

Use our [Liters to Gallons Converter](${convertLink('en', 'l-to-gallon')}) for quick volume conversions.`,
      zh: `体积测量在烹饪、燃料、工业和科学中至关重要。**美制加仑和英制加仑不同**：1美制加仑 = 3.78541 L，1英制加仑 = 4.54609 L。

**换算**：1 L = 0.264172 美制加仑，1 L = 0.219969 英制加仑。1 m³ = 1000 L。

**重要**：30 MPG（美制）= 7.84 L/100km，但30 MPG（英制）= 9.42 L/100km——相差20%！

使用我们的[升到加仑换算器](https://unit.toolconv.com/zh/convert/l-to-gallon/)进行快速体积换算。`,
      ja: `体積測定は料理、燃料、産業、科学において重要です。**米ガロンと英ガロンは異なります**：1米ガロン = 3.78541 L、1英ガロン = 4.54609 L。

当社の[リットルからガロンへの変換ツール](${convertLink('ja', 'l-to-gallon')})をご利用ください。`,
      ko: `부피 측정은 요리, 연료, 산업, 과학에서 중요합니다. **미국 갤런과 영국 갤런은 다릅니다**：1미국 갤런 = 3.78541 L, 1영국 갤런 = 4.54609 L.

[리터에서 갤런 변환기](${convertLink('ko', 'l-to-gallon')})를 사용해보세요.`,
      es: `La medición de volumen es crucial en cocina, combustible, industria y ciencia. **¡Los galones estadounidenses y británicos son diferentes!** 1 galón US = 3.78541 L, 1 galón UK = 4.54609 L.

Use nuestro [Conversor de Litros a Galones](${convertLink('es', 'l-to-gallon')}).`,
      pt: `A medição de volume é crucial na culinária, combustível, indústria e ciência. **Galões americanos e britânicos são diferentes!** 1 galão US = 3,78541 L, 1 galão UK = 4,54609 L.

Use nosso [Conversor de Litros para Galões](${convertLink('pt', 'l-to-gallon')}).`,
      fr: `Les conversions de volume interviennent dans les recettes, le carburant, les piscines, les produits chimiques, la médecine et les sciences. Le point le plus important à retenir est que le gallon américain et le gallon impérial britannique ne sont pas identiques.

## Unités métriques

| Unité | Symbole | Équivalent |
|---|---|---|
| Millilitre | mL | 0,001 L |
| Centilitre | cL | 0,01 L |
| Litre | L | 1 L |
| Mètre cube | m³ | 1 000 L |

## Unités US et impériales

| Unité | Équivalent |
|---|---|
| 1 fl oz US | 29,5735 mL |
| 1 cup US | 236,588 mL |
| 1 quart US | 0,946353 L |
| 1 gallon US | 3,78541 L |
| 1 gallon UK | 4,54609 L |

## Attention aux gallons

- 1 gallon US = 3,78541 L
- 1 gallon UK = 4,54609 L
- 1 gallon UK = 1,20095 gallon US

Cette différence change les calculs de consommation. Le même chiffre MPG n'a pas le même sens selon que le gallon est américain ou britannique.

## Repères rapides

| L | gal US | gal UK |
|---|---|---|
| 1 | 0,264 | 0,220 |
| 5 | 1,321 | 1,100 |
| 10 | 2,642 | 2,200 |
| 100 | 26,417 | 21,997 |

Utilisez le [convertisseur litres vers gallons](${convertLink('fr', 'l-to-gallon')}) ou le [convertisseur gallons vers litres](${convertLink('fr', 'gallon-to-l')}) pour éviter les erreurs de système.`,
      de: `Volumenumrechnungen werden in Rezepten, Kraftstoffangaben, Schwimmbecken, Chemie, Medizin und Wissenschaft gebraucht. Der wichtigste Stolperstein: US-Gallone und britische Imperial-Gallone sind nicht gleich groß.

## Metrische Einheiten

| Einheit | Symbol | Entspricht |
|---|---|---|
| Milliliter | mL | 0,001 L |
| Zentiliter | cL | 0,01 L |
| Liter | L | 1 L |
| Kubikmeter | m³ | 1.000 L |

## US- und imperiale Einheiten

| Einheit | Entspricht |
|---|---|
| 1 US fl oz | 29,5735 mL |
| 1 US cup | 236,588 mL |
| 1 US quart | 0,946353 L |
| 1 US gallon | 3,78541 L |
| 1 UK gallon | 4,54609 L |

## Achtung bei Gallonen

- 1 US-Gallone = 3,78541 L
- 1 UK-Gallone = 4,54609 L
- 1 UK-Gallone = 1,20095 US-Gallonen

Dieser Unterschied beeinflusst Verbrauchswerte. Dieselbe MPG-Zahl bedeutet etwas anderes, je nachdem ob US- oder UK-Gallonen gemeint sind.

## Schnelle Richtwerte

| L | US gal | UK gal |
|---|---|---|
| 1 | 0,264 | 0,220 |
| 5 | 1,321 | 1,100 |
| 10 | 2,642 | 2,200 |
| 100 | 26,417 | 21,997 |

Nutzen Sie den [Liter-in-Gallonen-Rechner](${convertLink('de', 'l-to-gallon')}) oder den [Gallonen-in-Liter-Rechner](${convertLink('de', 'gallon-to-l')}) für schnelle Volumenwerte.`,
      ru: `Перевод объема нужен в рецептах, расходе топлива, бассейнах, химии, медицине и науке. Самая частая ошибка — путать галлон США и британский имперский галлон: это разные величины.

## Метрические единицы

| Единица | Символ | Эквивалент |
|---|---|---|
| Миллилитр | mL | 0,001 L |
| Сантилитр | cL | 0,01 L |
| Литр | L | 1 L |
| Кубический метр | m³ | 1 000 L |

## Американские и имперские единицы

| Единица | Эквивалент |
|---|---|
| 1 US fl oz | 29,5735 mL |
| 1 US cup | 236,588 mL |
| 1 US quart | 0,946353 L |
| 1 US gallon | 3,78541 L |
| 1 UK gallon | 4,54609 L |

## Важно про галлоны

- 1 US gallon = 3,78541 L
- 1 UK gallon = 4,54609 L
- 1 UK gallon = 1,20095 US gallons

Из-за этого расход топлива в MPG нельзя сравнивать без уточнения системы. Одно и то же число MPG означает разные литры на 100 км.

## Быстрые ориентиры

| L | US gal | UK gal |
|---|---|---|
| 1 | 0,264 | 0,220 |
| 5 | 1,321 | 1,100 |
| 10 | 2,642 | 2,200 |
| 100 | 26,417 | 21,997 |

Используйте [конвертер литров в галлоны](${convertLink('ru', 'l-to-gallon')}) или [конвертер галлонов в литры](${convertLink('ru', 'gallon-to-l')}) для быстрой проверки.`,
      ar: `تظهر تحويلات الحجم في الوصفات والوقود والمسابح والكيمياء والطب والعلوم. أهم نقطة يجب الانتباه لها أن الغالون الأمريكي والغالون البريطاني ليسا بالحجم نفسه.

## الوحدات المترية

| الوحدة | الرمز | المكافئ |
|---|---|---|
| ملليلتر | mL | 0.001 L |
| سنتيلتر | cL | 0.01 L |
| لتر | L | 1 L |
| متر مكعب | m³ | 1,000 L |

## وحدات أمريكية وبريطانية

| الوحدة | المكافئ |
|---|---|
| 1 fl oz أمريكية | 29.5735 mL |
| 1 cup أمريكي | 236.588 mL |
| 1 quart أمريكي | 0.946353 L |
| 1 gallon أمريكي | 3.78541 L |
| 1 gallon بريطاني | 4.54609 L |

## انتبه للغالونات

- 1 US gallon = 3.78541 L
- 1 UK gallon = 4.54609 L
- 1 UK gallon = 1.20095 US gallons

هذا الفرق يؤثر في حساب استهلاك الوقود. رقم MPG نفسه يعطي معنى مختلفاً حسب نوع الغالون.

## مراجع سريعة

| L | US gal | UK gal |
|---|---|---|
| 1 | 0.264 | 0.220 |
| 5 | 1.321 | 1.100 |
| 10 | 2.642 | 2.200 |
| 100 | 26.417 | 21.997 |

استخدم [محول اللترات إلى غالونات](${convertLink('ar', 'l-to-gallon')}) أو [محول الغالونات إلى لترات](${convertLink('ar', 'gallon-to-l')}) لتجنب الخلط بين الأنظمة.`,
      hi: `आयतन रूपांतरण रेसिपी, ईंधन, स्विमिंग पूल, रसायन, दवा और विज्ञान में काम आता है। सबसे जरूरी बात यह है कि US gallon और UK imperial gallon समान नहीं होते।

## मीट्रिक इकाइयां

| इकाई | प्रतीक | बराबर |
|---|---|---|
| मिलीलीटर | mL | 0.001 L |
| सेंटीलीटर | cL | 0.01 L |
| लीटर | L | 1 L |
| घन मीटर | m³ | 1,000 L |

## US और imperial इकाइयां

| इकाई | बराबर |
|---|---|
| 1 US fl oz | 29.5735 mL |
| 1 US cup | 236.588 mL |
| 1 US quart | 0.946353 L |
| 1 US gallon | 3.78541 L |
| 1 UK gallon | 4.54609 L |

## gallon में सावधानी

- 1 US gallon = 3.78541 L
- 1 UK gallon = 4.54609 L
- 1 UK gallon = 1.20095 US gallons

यह अंतर fuel economy में बड़ा असर डालता है। वही MPG मान US और UK gallon में अलग अर्थ रखता है।

## त्वरित संदर्भ

| L | US gal | UK gal |
|---|---|---|
| 1 | 0.264 | 0.220 |
| 5 | 1.321 | 1.100 |
| 10 | 2.642 | 2.200 |
| 100 | 26.417 | 21.997 |

तेज परिणाम के लिए [लीटर से gallon कनवर्टर](${convertLink('hi', 'l-to-gallon')}) या [gallon से लीटर कनवर्टर](${convertLink('hi', 'gallon-to-l')}) का उपयोग करें।`,
      it: `Le conversioni di volume servono in ricette, carburante, piscine, chimica, medicina e scienza. Il punto più importante è che il gallone statunitense e il gallone imperiale britannico non hanno lo stesso volume.

## Unità metriche

| Unità | Simbolo | Equivalente |
|---|---|---|
| Millilitro | mL | 0,001 L |
| Centilitro | cL | 0,01 L |
| Litro | L | 1 L |
| Metro cubo | m³ | 1.000 L |

## Unità US e imperiali

| Unità | Equivalente |
|---|---|
| 1 fl oz US | 29,5735 mL |
| 1 cup US | 236,588 mL |
| 1 quart US | 0,946353 L |
| 1 gallon US | 3,78541 L |
| 1 gallon UK | 4,54609 L |

## Attenzione ai galloni

- 1 gallon US = 3,78541 L
- 1 gallon UK = 4,54609 L
- 1 gallon UK = 1,20095 gallon US

Questa differenza cambia i calcoli di consumo. Lo stesso valore MPG significa cose diverse a seconda del gallone usato.

## Riferimenti rapidi

| L | gal US | gal UK |
|---|---|---|
| 1 | 0,264 | 0,220 |
| 5 | 1,321 | 1,100 |
| 10 | 2,642 | 2,200 |
| 100 | 26,417 | 21,997 |

Usa il [convertitore da litri a galloni](${convertLink('it', 'l-to-gallon')}) o il [convertitore da galloni a litri](${convertLink('it', 'gallon-to-l')}) per evitare errori di sistema.`,
    },
  },

  {
    slug: 'currency-exchange',
    title: {
      en: 'Currency Exchange Rate Basics and Common Misconceptions',
      zh: '汇率换算基础知识与常见误区',
      ja: '為替レート換算の基礎知識とよくある誤解',
      ko: '환율 환산 기초 지식과 흔한 오해',
      es: 'Conceptos Básicos del Tipo de Cambio y Conceptos Erróneos Comunes',
      pt: 'Conceitos Básicos de Taxa de Câmbio e Equívocos Comuns',
      fr: 'Bases du taux de change et erreurs courantes',
      de: 'Wechselkurse verstehen: Grundlagen und häufige Irrtümer',
      ru: 'Основы обменных курсов и частые ошибки',
      ar: 'أساسيات أسعار الصرف والأخطاء الشائعة',
      hi: 'मुद्रा विनिमय दर की मूल बातें और आम गलतफहमियां',
      it: 'Basi del cambio valuta ed errori comuni',
    },
    description: {
      en: 'Learn how currency exchange rates work, the difference between buy/sell rates, and common pitfalls when converting money between currencies.',
      zh: '了解汇率如何运作、买入价/卖出价的区别以及货币兑换时的常见陷阱。',
      ja: '為替レートの仕組み、買値と売値の違い、通貨変換時のよくある落とし穴を学びます。',
      ko: '환율이 어떻게 작동하는지, 매수/매도 환율의 차이, 통화 변환 시 흔한 함정에 대해 알아보세요.',
      es: 'Aprenda cómo funcionan los tipos de cambio, la diferencia entre tasas de compra y venta, y los errores comunes al convertir dinero entre monedas.',
      pt: 'Aprenda como funcionam as taxas de câmbio, a diferença entre taxas de compra e venda, e as armadilhas comuns ao converter dinheiro entre moedas.',
      fr: 'Comprenez les taux de change, les taux achat/vente, les spreads et les pièges fréquents lors des conversions de devises.',
      de: 'Verstehen Sie Wechselkurse, Kauf- und Verkaufskurse, Spreads und typische Fehler beim Umtausch von Währungen.',
      ru: 'Разберитесь в обменных курсах, курсах покупки и продажи, спредах и типичных ошибках при обмене валют.',
      ar: 'افهم أسعار الصرف وسعر الشراء والبيع والفرق السعري والأخطاء الشائعة عند تحويل العملات.',
      hi: 'विनिमय दर, buy/sell rate, spread और मुद्रा बदलते समय होने वाली आम गलतियों को समझें।',
      it: 'Capisci tassi di cambio, cambio acquisto/vendita, spread ed errori comuni nelle conversioni tra valute.',
    },
    date: '2025-02-15',
    body: {
      en: `Currency exchange affects virtually everyone in our globalized world — whether you're traveling abroad, shopping from international websites, running a business with overseas suppliers, or investing in foreign markets. Understanding exchange rates can save you money and prevent costly mistakes.

## What Is an Exchange Rate?

An exchange rate is the price of one currency expressed in another. For example, if EUR/USD = 1.10, one euro costs 1.10 US dollars. Rates constantly fluctuate due to supply and demand in the $7.5 trillion daily forex market.

**Major Currency Pairs**: EUR/USD (most traded), USD/JPY, GBP/USD, USD/CNY, USD/KRW

## Buy Rate vs Sell Rate

When exchanging currency, you'll see two rates:
- **Buy rate**: The institution buys foreign currency from you (lower)
- **Sell rate**: The institution sells foreign currency to you (higher)

The difference, called the **spread**, is how providers make money. Spreads range from 0.1% (online brokers) to 10%+ (airport kiosks).

## Common Misconceptions

**"The mid-market rate is what I'll get"**: The rate you see on Google is the wholesale rate between banks. Individuals almost never get this rate.

**"Airport exchange is most convenient"**: Airport counters typically offer the worst rates. Use a local ATM or plan ahead.

**"Dynamic currency conversion is better"**: When paying abroad, always choose to pay in the **local currency**, not your home currency. DCC rates are terrible.

## Getting the Best Rates

1. Compare multiple providers — don't just use your bank
2. Avoid airport exchanges — they have captive customers
3. Use fee-free ATM cards for withdrawals abroad
4. Consider multi-currency accounts (Wise, Revolut, N26)
5. Set rate alerts for large transfers

## Real Example: Vacation from US to Japan

Mid-market rate: 1 USD = 150 JPY. Airport kiosk: 1 USD = 135 JPY (10% spread). Online service: 1 USD = 148 JPY (1.3% spread). On a $2,000 trip, that's $26 vs $200 in effective fees.

Use our [Currency Converter](${convertLink('en', 'usd-to-eur')}) for live exchange rates between major world currencies.`,
      zh: `汇率几乎影响全球化世界中的每个人。**汇率**是一种货币以另一种货币表示的价格。例如EUR/USD = 1.10意味着1欧元价值1.10美元。

**买入价 vs 卖出价**：买入价是机构购买外币的价格（较低），卖出价是出售外币的价格（较高）。差额称为价差。

**误区**：中间市场汇率是银行间批发价，个人几乎得不到。机场兑换汇率最差。动态货币换算通常汇率很差。

**省钱技巧**：比较多家服务商，使用免手续费ATM卡，考虑Wise或Revolut等多币种账户。

使用我们的[货币换算器](https://unit.toolconv.com/zh/convert/usd-to-eur/)查看实时汇率。`,
      ja: `為替レートはグローバル化された世界のほぼすべての人に影響を与えます。**為替レート**とは、ある通貨を別の通貨で表した価格です。

当社の[通貨変換ツール](${convertLink('ja', 'usd-to-eur')})でリアルタイムレートをご確認ください。`,
      ko: `환율은 글로벌화된 세계에서 거의 모든 사람에게 영향을 미칩니다. **환율**이란 한 통화를 다른 통화로 표시한 가격입니다.

[통화 변환기](${convertLink('ko', 'usd-to-eur')})에서 실시간 환율을 확인하세요.`,
      es: `El tipo de cambio afecta a casi todos en nuestro mundo globalizado. **Tipo de cambio** es el precio de una moneda expresado en otra.

Use nuestro [Conversor de Moneda](${convertLink('es', 'usd-to-eur')}).`,
      pt: `A taxa de câmbio afeta quase todos em nosso mundo globalizado. **Taxa de câmbio** é o preço de uma moeda expresso em outra.

Use nosso [Conversor de Moeda](${convertLink('pt', 'usd-to-eur')}).`,
      fr: `Un taux de change indique combien vaut une devise dans une autre. Par exemple, une paire comme EUR/USD exprime le prix d'un euro en dollars américains. Les taux bougent constamment selon l'offre, la demande, les frais et le fournisseur utilisé.

## Achat, vente et spread

Lorsque vous changez de l'argent, le taux d'achat et le taux de vente ne sont pas identiques. Le fournisseur achète la devise à un prix et la revend à un autre. La différence s'appelle le spread, et elle peut être faible chez un service en ligne ou très élevée dans un bureau d'aéroport.

## Erreurs courantes

- Penser que le taux affiché en ligne est celui que vous obtiendrez réellement
- Oublier les frais fixes ou les frais de carte
- Accepter la conversion dynamique en devise domestique lors d'un paiement à l'étranger
- Comparer deux offres sans vérifier le montant net reçu

Pour de gros montants, comparez plusieurs prestataires et vérifiez le taux final avant validation. Utilisez le [convertisseur USD vers EUR](${convertLink('fr', 'usd-to-eur')}) pour une estimation rapide.`,
      de: `Ein Wechselkurs zeigt, wie viel eine Währung in einer anderen wert ist. Ein Paar wie EUR/USD beschreibt zum Beispiel den Preis eines Euro in US-Dollar. Kurse bewegen sich laufend, und der tatsächlich erhaltene Betrag hängt auch von Gebühren und Anbieter-Spreads ab.

## Kaufkurs, Verkaufskurs und Spread

Beim Währungsumtausch sind Kauf- und Verkaufskurs verschieden. Der Anbieter kauft eine Währung zu einem Kurs und verkauft sie zu einem anderen. Die Differenz ist der Spread. Online-Dienste können engere Spreads haben, Flughafenschalter oft deutlich höhere.

## Häufige Fehler

- Den Online-Mittelkurs mit dem eigenen Auszahlungsbetrag verwechseln
- Feste Gebühren oder Kartenaufschläge ignorieren
- Im Ausland dynamische Währungsumrechnung in der Heimatwährung akzeptieren
- Angebote vergleichen, ohne den Nettobetrag zu prüfen

Vergleichen Sie bei größeren Beträgen mehrere Anbieter und prüfen Sie den Endbetrag. Nutzen Sie den [USD-in-EUR-Rechner](${convertLink('de', 'usd-to-eur')}) für eine schnelle Schätzung.`,
      ru: `Обменный курс показывает, сколько одна валюта стоит в другой. Например, EUR/USD — это цена одного евро в долларах США. Курсы меняются постоянно, а итоговая сумма зависит не только от рынка, но и от комиссий и спреда провайдера.

## Покупка, продажа и спред

При обмене валют курс покупки и курс продажи отличаются. Провайдер покупает валюту по одному курсу и продает по другому. Разница называется спредом. У онлайн-сервисов он может быть небольшим, а в аэропорту часто значительно выше.

## Частые ошибки

- Считать, что средний рыночный курс будет доступен без комиссии
- Не учитывать фиксированные комиссии и наценки карты
- Выбирать оплату в домашней валюте за границей
- Сравнивать курсы без проверки итоговой суммы

Для крупных переводов сравните несколько сервисов и смотрите на сумму после всех сборов. Используйте [конвертер USD в EUR](${convertLink('ru', 'usd-to-eur')}) для быстрой оценки.`,
      ar: `يعرض سعر الصرف قيمة عملة بعملة أخرى. فزوج مثل EUR/USD يعني سعر اليورو الواحد بالدولار الأمريكي. تتغير الأسعار باستمرار، والمبلغ النهائي يتأثر أيضاً بالرسوم والفرق السعري لدى مزود الخدمة.

## سعر الشراء والبيع والفرق

عند تبديل العملة، لا يكون سعر الشراء مثل سعر البيع. يشتري المزود العملة بسعر ويبيعها بسعر آخر. الفرق بينهما هو spread، وقد يكون صغيراً في الخدمات الإلكترونية وكبيراً في مكاتب المطارات.

## أخطاء شائعة

- الاعتقاد أن سعر السوق المتوسط هو السعر النهائي لك
- تجاهل الرسوم الثابتة أو رسوم البطاقة
- قبول التحويل الديناميكي إلى عملتك المحلية عند الدفع في الخارج
- مقارنة الأسعار دون حساب المبلغ الصافي

للمبالغ الكبيرة، قارن أكثر من مزود وتحقق من المبلغ النهائي. استخدم [محول USD إلى EUR](${convertLink('ar', 'usd-to-eur')}) لتقدير سريع.`,
      hi: `विनिमय दर बताती है कि एक मुद्रा की कीमत दूसरी मुद्रा में कितनी है। जैसे EUR/USD एक euro की कीमत US dollars में बताता है। दरें बदलती रहती हैं, और अंतिम राशि provider fees और spread पर भी निर्भर करती है।

## buy rate, sell rate और spread

मुद्रा बदलते समय buy और sell rate अलग होते हैं। provider currency एक दर पर खरीदता है और दूसरी दर पर बेचता है। यही अंतर spread कहलाता है। online service में spread छोटा हो सकता है, airport counter पर अक्सर बहुत बड़ा।

## आम गलतियां

- online mid-market rate को अपना अंतिम rate मान लेना
- fixed fee या card markup भूल जाना
- विदेश में payment करते समय home currency conversion चुनना
- net received amount देखे बिना offers की तुलना करना

बड़ी राशि के लिए कई providers की तुलना करें और final amount देखें। तेज अनुमान के लिए [USD से EUR कनवर्टर](${convertLink('hi', 'usd-to-eur')}) का उपयोग करें।`,
      it: `Un tasso di cambio indica quanto vale una valuta in un'altra. Una coppia come EUR/USD esprime il prezzo di un euro in dollari statunitensi. I tassi cambiano continuamente e l'importo finale dipende anche da commissioni e spread del fornitore.

## Acquisto, vendita e spread

Quando cambi valuta, il tasso di acquisto e quello di vendita non coincidono. Il fornitore compra una valuta a un prezzo e la rivende a un altro. La differenza è lo spread, spesso basso nei servizi online e alto negli sportelli aeroportuali.

## Errori comuni

- Pensare che il tasso medio online sia quello effettivo
- Dimenticare commissioni fisse o maggiorazioni della carta
- Accettare la conversione dinamica nella valuta di casa
- Confrontare offerte senza guardare l'importo netto

Per importi elevati, confronta più servizi e controlla il totale finale. Usa il [convertitore da USD a EUR](${convertLink('it', 'usd-to-eur')}) per una stima rapida.`,
    },
  },

  {
    slug: 'metric-vs-imperial',
    title: {
      en: 'Metric vs Imperial: The History and Future of Two Measurement Systems',
      zh: '公制与英制：两大单位体系的前世今生',
      ja: 'メートル法 vs ヤードポンド法：二大単位体系の歴史と未来',
      ko: '미터법 vs 야드파운드법: 두 측정 체계의 역사와 미래',
      es: 'Sistema Métrico vs Imperial: La Historia y el Futuro de Dos Sistemas de Medición',
      pt: 'Sistema Métrico vs Imperial: A História e o Futuro de Dois Sistemas de Medição',
      fr: 'Système métrique ou impérial : histoire et usages actuels',
      de: 'Metrisch oder imperial: Geschichte und heutige Nutzung',
      ru: 'Метрическая и имперская системы: история и современное применение',
      ar: 'النظام المتري والإمبراطوري: التاريخ والاستخدام الحالي',
      hi: 'Metric vs Imperial: इतिहास और आज का उपयोग',
      it: 'Sistema metrico e imperiale: storia e uso attuale',
    },
    description: {
      en: 'Explore the fascinating history of the metric and imperial measurement systems, their adoption worldwide, and why the US still uses imperial units.',
      zh: '探索公制和英制测量体系引人入胜的历史、它们在世界的采用情况以及美国为何仍在使用英制单位。',
      ja: 'メートル法とヤードポンド法の魅力的な歴史、世界的な採用状況、そして米国がなぜヤードポンド法を使い続けているのかを探ります。',
      ko: '미터법과 야드파운드법의 흥미로운 역사, 전 세계적 채택 현황, 그리고 미국이 여전히 야드파운드법을 사용하는 이유를 살펴봅니다.',
      es: 'Explora la fascinante historia de los sistemas de medición métrico e imperial, su adopción mundial y por qué Estados Unidos todavía usa unidades imperiales.',
      pt: 'Explore a fascinante história dos sistemas de medição métrico e imperial, sua adoção mundial e por que os EUA ainda usam unidades imperiais.',
      fr: 'Comprenez les différences entre systèmes métrique et impérial, leur histoire, leur adoption mondiale et les conversions utiles.',
      de: 'Verstehen Sie metrische und imperiale Einheiten, ihre Geschichte, weltweite Verbreitung und wichtige Umrechnungen.',
      ru: 'Разберитесь в метрических и имперских единицах, их истории, распространении и полезных переводах.',
      ar: 'افهم الفرق بين النظام المتري والإمبراطوري وتاريخهما وانتشارهما والتحويلات المهمة.',
      hi: 'metric और imperial इकाइयों का अंतर, इतिहास, वैश्विक उपयोग और जरूरी conversions समझें।',
      it: 'Comprendi sistemi metrico e imperiale, storia, diffusione mondiale e conversioni più utili.',
    },
    date: '2025-02-18',
    body: {
      en: `The world is divided between two major measurement systems: the metric system (SI) used by virtually every country, and the imperial/US customary system used primarily in the United States, Liberia, and Myanmar. How did this division come about?

## The Metric System: Born from Revolution

Conceived during the French Revolution (1790s), the metric system was designed as a rational, universal system. The meter was defined as one ten-millionth of the distance from the equator to the North Pole along a meridian. Key milestones: 1799 (platinum meter/kg standards created), 1875 (Treaty of the Meter established BIPM), 1960 (SI formally established), 2019 (SI redefined using fundamental physical constants).

**Why it succeeded**: Decimal base (powers of 10), coherence between units (1 mL water = 1 g), and international adoption by 195 countries.

## The Imperial System: Tradition and History

Evolved from Roman, Anglo-Saxon, and Norman measurements over centuries:
- **Inch**: Based on thumb width or three barleycorns
- **Foot**: Based on human foot length
- **Yard**: Henry I decreed it as nose-to-thumb distance
- **Mile**: From Roman mille passus (1,000 paces)

The British Imperial system was standardized in 1824. US customary units diverged after American independence.

## Comparison

| Aspect | Metric | Imperial |
|---|---|---|
| Countries using it | 195 | 3 (US, Liberia, Myanmar) |
| Year established | 1795 (France) | 1824 (British) |
| Basis | Decimal (×10) | Historical standards |
| Subdivisions | milli-, centi-, kilo- | 12 in/ft, 3 ft/yd |
| Scientific use | Universal | Minimal |

## Why the US Still Uses Imperial

1. **Colonial heritage**: Inherited British units at independence
2. **Cost of conversion**: Changing road signs, packaging, engineering standards would cost billions
3. **Cultural identity**: Many Americans view imperial as part of their identity
4. **Metric is already used**: Science (SI), military (NATO), soda (2L), medicine (metric), car engines (liters)

## The Future

Imperial persists in everyday US conversation but metric continues gaining ground globally. Being bilingual in both systems is the most practical approach.

Use our [Metric to Imperial Converter](${convertLink('en', 'cm-to-inch')}) to convert between systems.`,
      zh: `世界被两大测量体系分割：公制（SI，195个国家使用）和英制/美制（主要在美国、利比里亚和缅甸使用）。

**公制**诞生于法国大革命（1790年代），是合理、通用的十进制系统。米定义为从赤道到北极沿子午线距离的一千万分之一。

**英制**从罗马、盎格鲁-撒克逊度量衡演变而来。英寸基于拇指宽度，英尺基于人脚长度。

**美国为何仍用英制**：殖民遗产、转换成本高昂（道路标志、工程标准）、文化认同。但实际上美国已在科学、军事、医药、汽车发动机中使用公制。

使用我们的[公制到英制换算器](https://unit.toolconv.com/zh/convert/cm-to-inch/)。`,
      ja: `世界はメートル法（SI、195か国）とヤードポンド法（主に米国、リベリア、ミャンマー）の2つのシステムに分かれています。

当社の[メートル法からヤードポンド法への変換ツール](${convertLink('ja', 'cm-to-inch')})をご利用ください。`,
      ko: `세계는 미터법(SI, 195개국)과 야드파운드법(주로 미국, 라이베리아, 미얀마)의 두 시스템으로 나뉘어 있습니다.

[미터법에서 야드파운드법 변환기](${convertLink('ko', 'cm-to-inch')})를 사용해보세요.`,
      es: `El mundo está dividido entre el sistema métrico (SI, 195 países) y el imperial (principalmente EE.UU., Liberia, Myanmar).

Use nuestro [Conversor de Métrico a Imperial](${convertLink('es', 'cm-to-inch')}).`,
      pt: `O mundo está dividido entre o sistema métrico (SI, 195 países) e o imperial (principalmente EUA, Libéria, Mianmar).

Use nosso [Conversor de Métrico para Imperial](${convertLink('pt', 'cm-to-inch')}).`,
      fr: `Le monde utilise principalement deux systèmes : le système métrique, base du SI moderne, et le système impérial ou US customary, encore courant aux États-Unis et dans certains usages britanniques. Savoir passer de l'un à l'autre reste indispensable pour voyager, acheter, construire ou suivre des recettes.

## Différences principales

| Aspect | Métrique | Impérial |
|---|---|---|
| Logique | Décimale, puissances de 10 | Facteurs historiques |
| Longueur | mm, cm, m, km | inch, foot, yard, mile |
| Masse | g, kg, tonne | oz, lb, stone |
| Volume | mL, L | cup, pint, gallon |
| Usage scientifique | Standard mondial | Rare |

Le système métrique vient de la Révolution française et a été conçu comme système rationnel et universel. Le système impérial vient de traditions romaines, anglo-saxonnes et britanniques. Les États-Unis utilisent encore beaucoup d'unités impériales au quotidien, même si la science, la médecine et l'industrie utilisent largement le métrique.

Utilisez le [convertisseur cm vers inch](${convertLink('fr', 'cm-to-inch')}) pour passer rapidement d'un système à l'autre.`,
      de: `Weltweit dominieren zwei Messsysteme: das metrische System als Grundlage des modernen SI und das imperiale beziehungsweise US customary system, das im US-Alltag weiterhin verbreitet ist. Wer reist, einkauft, baut oder Rezepte liest, muss oft zwischen beiden wechseln.

## Hauptunterschiede

| Aspekt | Metrisch | Imperial |
|---|---|---|
| Logik | Dezimal, Zehnerpotenzen | Historische Faktoren |
| Länge | mm, cm, m, km | inch, foot, yard, mile |
| Masse | g, kg, tonne | oz, lb, stone |
| Volumen | mL, L | cup, pint, gallon |
| Wissenschaft | Weltstandard | Selten |

Das metrische System entstand in der Französischen Revolution und sollte rational und universell sein. Imperiale Einheiten entwickelten sich aus römischen, angelsächsischen und britischen Traditionen. Die USA verwenden sie im Alltag weiter, während Wissenschaft, Medizin und Industrie stark metrisch arbeiten.

Nutzen Sie den [cm-in-inch-Rechner](${convertLink('de', 'cm-to-inch')}) für schnelle Systemwechsel.`,
      ru: `В мире в основном используются две системы: метрическая, лежащая в основе современного SI, и имперская или американская customary system, которая остается привычной в быту США. Для поездок, покупок, строительства и рецептов часто нужно понимать обе.

## Главные различия

| Аспект | Метрическая | Имперская |
|---|---|---|
| Логика | Десятичная, степени 10 | Исторические коэффициенты |
| Длина | mm, cm, m, km | inch, foot, yard, mile |
| Масса | g, kg, тонна | oz, lb, stone |
| Объем | mL, L | cup, pint, gallon |
| Наука | Мировой стандарт | Почти не используется |

Метрическая система возникла во время Французской революции как рациональная и универсальная. Имперские единицы развивались из римских, англосаксонских и британских мер. В США они остаются в быту, но наука, медицина и многие отрасли используют metric.

Используйте [конвертер cm в inch](${convertLink('ru', 'cm-to-inch')}) для быстрого перевода.`,
      ar: `يستخدم العالم أساساً نظامين للقياس: النظام المتري، وهو أساس SI الحديث، والنظام الإمبراطوري أو الأمريكي، الذي ما زال شائعاً في الحياة اليومية في الولايات المتحدة. لذلك يفيد فهمهما في السفر والتسوق والبناء والوصفات.

## الفروق الرئيسية

| الجانب | متري | إمبراطوري |
|---|---|---|
| المنطق | عشري، قوى 10 | عوامل تاريخية |
| الطول | mm, cm, m, km | inch, foot, yard, mile |
| الكتلة | g, kg, tonne | oz, lb, stone |
| الحجم | mL, L | cup, pint, gallon |
| العلوم | معيار عالمي | نادر |

ولد النظام المتري أثناء الثورة الفرنسية كنظام عقلاني وعالمي. أما الوحدات الإمبراطورية فجاءت من تقاليد رومانية وأنجلوسكسونية وبريطانية. تستخدم الولايات المتحدة هذه الوحدات يومياً، بينما تستخدم العلوم والطب والصناعة النظام المتري على نطاق واسع.

استخدم [محول cm إلى inch](${convertLink('ar', 'cm-to-inch')}) للتحويل السريع بين النظامين.`,
      hi: `दुनिया में मुख्य रूप से दो measurement systems मिलते हैं: modern SI पर आधारित metric system और US customary/imperial system, जो अमेरिका में रोजमर्रा के उपयोग में अब भी आम है। यात्रा, खरीदारी, निर्माण और recipes के लिए दोनों समझना उपयोगी है।

## मुख्य अंतर

| पहलू | metric | imperial |
|---|---|---|
| logic | decimal, powers of 10 | historical factors |
| लंबाई | mm, cm, m, km | inch, foot, yard, mile |
| mass | g, kg, tonne | oz, lb, stone |
| volume | mL, L | cup, pint, gallon |
| science | global standard | rare |

metric system French Revolution के समय rational और universal system के रूप में बना। imperial units Roman, Anglo-Saxon और British परंपराओं से विकसित हुईं। अमेरिका रोजमर्रा में imperial उपयोग करता है, लेकिन science, medicine और industry में metric काफी आम है।

तेज conversion के लिए [cm से inch कनवर्टर](${convertLink('hi', 'cm-to-inch')}) का उपयोग करें।`,
      it: `Nel mondo convivono soprattutto due sistemi: il sistema metrico, base del SI moderno, e il sistema imperiale o US customary, ancora comune nella vita quotidiana negli Stati Uniti. Conoscerli entrambi aiuta in viaggi, acquisti, edilizia e ricette.

## Differenze principali

| Aspetto | Metrico | Imperiale |
|---|---|---|
| Logica | Decimale, potenze di 10 | Fattori storici |
| Lunghezza | mm, cm, m, km | inch, foot, yard, mile |
| Massa | g, kg, tonnellata | oz, lb, stone |
| Volume | mL, L | cup, pint, gallon |
| Scienza | Standard mondiale | Raro |

Il sistema metrico nacque durante la Rivoluzione francese come sistema razionale e universale. Le unità imperiali derivano da tradizioni romane, anglosassoni e britanniche. Gli Stati Uniti le usano ancora nel quotidiano, mentre scienza, medicina e industria usano molto il metrico.

Usa il [convertitore da cm a inch](${convertLink('it', 'cm-to-inch')}) per passare rapidamente tra i sistemi.`,
    },
  },

  {
    slug: 'time-units',
    title: {
      en: 'Time Unit Conversion: The Precise Relationship Between Seconds, Minutes, Hours, Days, and Years',
      zh: '时间单位换算：秒、分、时、天、年的精确关系',
      ja: '時間単位変換：秒、分、時、日、年の正確な関係',
      ko: '시간 단위 변환: 초, 분, 시, 일, 년의 정확한 관계',
      es: 'Conversión de Unidades de Tiempo: La Relación Precisa entre Segundos, Minutos, Horas, Días y Años',
      pt: 'Conversão de Unidades de Tempo: A Relação Precisa entre Segundos, Minutos, Horas, Dias e Anos',
      fr: 'Conversion du temps : secondes, minutes, heures, jours et années',
      de: 'Zeiteinheiten umrechnen: Sekunden, Minuten, Stunden, Tage und Jahre',
      ru: 'Перевод единиц времени: секунды, минуты, часы, дни и годы',
      ar: 'تحويل وحدات الوقت: الثواني والدقائق والساعات والأيام والسنوات',
      hi: 'समय इकाई रूपांतरण: सेकंड, मिनट, घंटे, दिन और वर्ष',
      it: 'Conversione del tempo: secondi, minuti, ore, giorni e anni',
    },
    description: {
      en: 'A comprehensive guide to time unit conversions. Learn exact relationships between time units from milliseconds to years, with practical applications.',
      zh: '时间单位换算全面指南。学习从毫秒到年的时间单位精确关系及实际应用。',
      ja: '時間単位変換の包括的ガイド。ミリ秒から年までの時間単位の正確な関係と実用的な応用を学びます。',
      ko: '시간 단위 변환 종합 가이드. 밀리초에서 년까지의 시간 단위 정확한 관계와 실제 응용을 알아보세요.',
      es: 'Una guía completa de conversiones de unidades de tiempo. Aprende las relaciones exactas entre unidades de tiempo desde milisegundos hasta años, con aplicaciones prácticas.',
      pt: 'Um guia completo para conversões de unidades de tempo. Aprenda as relações exatas entre unidades de tempo de milissegundos a anos, com aplicações práticas.',
      fr: 'Guide pratique des conversions de temps, des millisecondes aux années, avec jours, semaines, années bissextiles et exemples.',
      de: 'Praxisleitfaden für Zeiteinheiten von Millisekunden bis Jahren, mit Tagen, Wochen, Schaltjahren und Beispielen.',
      ru: 'Практическое руководство по переводу времени от миллисекунд до лет, с днями, неделями, високосными годами и примерами.',
      ar: 'دليل عملي لتحويل الوقت من المللي ثانية إلى السنوات، مع الأيام والأسابيع والسنوات الكبيسة والأمثلة.',
      hi: 'मिलीसेकंड से वर्ष तक समय बदलने की गाइड, दिनों, सप्ताहों, leap year और उदाहरणों सहित।',
      it: 'Guida pratica alle conversioni di tempo, dai millisecondi agli anni, con giorni, settimane, anni bisestili ed esempi.',
    },
    date: '2025-02-22',
    body: {
      en: `Time is the only truly universal measurement. From nanosecond computer processor timing to the geological timescale of continental drift, our ability to measure and convert time units is fundamental to modern civilization.

## The Second: SI Base Unit

The second is defined by the cesium-133 atom: exactly 9,192,631,770 cycles of its radiation. This atomic definition, established in 1967, provides precision to within 1 second in 100 million years.

## Common Time Units

| Unit | Symbol | Seconds | Uses |
|---|---|---|---|
| Millisecond | ms | 0.001 | Computer timing |
| Second | s | 1 | Everyday |
| Minute | min | 60 | Everyday |
| Hour | h | 3600 | Scheduling |
| Day | d | 86400 | Calendar |
| Week | wk | 604800 | Schedules |
| Year (avg) | yr | 31,557,600 | Calendar |

## Precise Conversions

- 1 min = 60 s, 1 h = 60 min = 3600 s, 1 day = 24 h = 86400 s
- 1 week = 7 days = 604,800 s
- 1 year (common) = 365 days = 31,536,000 s
- 1 year (leap) = 366 days = 31,622,400 s
- 1 year (astronomical) = 365.25 days = 31,557,600 s

**Leap Year Rule**: Divisible by 400 → leap. Divisible by 100 but not 400 → not leap. Divisible by 4 but not 100 → leap.

## Practical Examples

**Computer Science**: A CPU cycle ≈ 0.3 nanoseconds. A network round trip of 50 ms feels instant. A timeout of 30 s is common.

**Daily Life**: Work day = 8 h (28,800 s). Movie ≈ 2 h (7,200 s). Flight NYC→London ≈ 7 h (25,200 s).

**Long-term**: 30-year mortgage = 946,080,000 s. Human lifespan ≈ 80 years = 2.5 billion seconds.

Use our [Seconds to Minutes Converter](${convertLink('en', 'second-to-minute')}) for quick time conversions.`,
      zh: `时间是唯一真正通用的度量。**秒**是国际单位制时间基本单位，定义为铯-133原子辐射9,192,631,770个周期。

**换算**：1分 = 60秒，1时 = 60分 = 3600秒，1天 = 24时 = 86400秒，1周 = 7天，1年（平均）= 365.2425天 = 31,557,600秒。

**闰年规则**：能被400整除的是闰年，能被100整除但不能被400整除的不是闰年，能被4整除但不能被100整除的是闰年。

使用我们的[秒到分换算器](https://unit.toolconv.com/zh/convert/second-to-minute/)进行快速时间换算。`,
      ja: `時間は唯一真に普遍的な測定です。**秒**はSIの時間基本単位で、セシウム133原子の9,192,631,770周期と定義されています。

当社の[秒から分への変換ツール](${convertLink('ja', 'second-to-minute')})をご利用ください。`,
      ko: `시간은 유일하게 진정으로 보편적인 측정입니다. **초**는 SI 시간 기본 단위로, 세슘-133 원자의 9,192,631,770 주기로 정의됩니다.

[초에서 분 변환기](${convertLink('ko', 'second-to-minute')})를 사용해보세요.`,
      es: `El tiempo es la única medición verdaderamente universal. El **segundo** es la unidad base de tiempo del SI, definido por 9,192,631,770 ciclos del átomo de cesio-133.

Use nuestro [Conversor de Segundos a Minutos](${convertLink('es', 'second-to-minute')}).`,
      pt: `O tempo é a única medição verdadeiramente universal. O **segundo** é a unidade base de tempo do SI, definido por 9.192.631.770 ciclos do átomo de césio-133.

Use nosso [Conversor de Segundos para Minutos](${convertLink('pt', 'second-to-minute')}).`,
      fr: `Le temps est une unité universelle, mais les conversions deviennent vite moins évidentes lorsqu'on passe des secondes aux semaines, aux années communes et aux années bissextiles. Pour les calculs quotidiens, les relations de base restent stables.

## Unités courantes

| Unité | Symbole | Secondes |
|---|---|---|
| Milliseconde | ms | 0,001 |
| Seconde | s | 1 |
| Minute | min | 60 |
| Heure | h | 3 600 |
| Jour | d | 86 400 |
| Semaine | wk | 604 800 |
| Année moyenne | yr | 31 557 600 |

## Relations exactes

- 1 minute = 60 secondes
- 1 heure = 60 minutes = 3 600 secondes
- 1 jour = 24 heures = 86 400 secondes
- 1 semaine = 7 jours
- 1 année commune = 365 jours
- 1 année bissextile = 366 jours

## Exemples pratiques

Une journée de travail de 8 h représente 28 800 secondes. Un film de 2 h vaut 120 minutes. Un prêt de 30 ans couvre environ 946 millions de secondes si l'on utilise l'année moyenne.

Utilisez le [convertisseur secondes vers minutes](${convertLink('fr', 'second-to-minute')}) ou le [convertisseur heures vers jours](${convertLink('fr', 'hour-to-day')}) pour vérifier une durée.`,
      de: `Zeit ist eine universelle Größe, aber Umrechnungen werden weniger offensichtlich, sobald Sekunden, Wochen, normale Jahre und Schaltjahre zusammenkommen. Für die meisten Alltagsrechnungen gelten feste Grundbeziehungen.

## Häufige Einheiten

| Einheit | Symbol | Sekunden |
|---|---|---|
| Millisekunde | ms | 0,001 |
| Sekunde | s | 1 |
| Minute | min | 60 |
| Stunde | h | 3.600 |
| Tag | d | 86.400 |
| Woche | wk | 604.800 |
| Durchschnittsjahr | yr | 31.557.600 |

## Exakte Beziehungen

- 1 Minute = 60 Sekunden
- 1 Stunde = 60 Minuten = 3.600 Sekunden
- 1 Tag = 24 Stunden = 86.400 Sekunden
- 1 Woche = 7 Tage
- 1 normales Jahr = 365 Tage
- 1 Schaltjahr = 366 Tage

## Praxisbeispiele

Ein Arbeitstag mit 8 h entspricht 28.800 Sekunden. Ein Film mit 2 h dauert 120 Minuten. Eine Laufzeit von 30 Jahren umfasst ungefähr 946 Millionen Sekunden, wenn das Durchschnittsjahr verwendet wird.

Nutzen Sie den [Sekunden-in-Minuten-Rechner](${convertLink('de', 'second-to-minute')}) oder den [Stunden-in-Tage-Rechner](${convertLink('de', 'hour-to-day')}) für schnelle Zeitumrechnungen.`,
      ru: `Время — универсальная величина, но перевод становится менее очевидным, когда в расчет входят недели, обычные годы и високосные годы. Для повседневных задач достаточно знать базовые соотношения.

## Частые единицы

| Единица | Символ | Секунды |
|---|---|---|
| Миллисекунда | ms | 0,001 |
| Секунда | s | 1 |
| Минута | min | 60 |
| Час | h | 3 600 |
| День | d | 86 400 |
| Неделя | wk | 604 800 |
| Средний год | yr | 31 557 600 |

## Точные связи

- 1 минута = 60 секунд
- 1 час = 60 минут = 3 600 секунд
- 1 день = 24 часа = 86 400 секунд
- 1 неделя = 7 дней
- 1 обычный год = 365 дней
- 1 високосный год = 366 дней

## Практические примеры

Рабочий день 8 h равен 28 800 секундам. Фильм 2 h длится 120 минут. Срок 30 лет — это примерно 946 миллионов секунд при использовании среднего года.

Используйте [конвертер секунд в минуты](${convertLink('ru', 'second-to-minute')}) или [конвертер часов в дни](${convertLink('ru', 'hour-to-day')}) для быстрой проверки.`,
      ar: `الوقت وحدة عالمية، لكن التحويل يصبح أقل وضوحاً عند الانتقال من الثواني إلى الأسابيع والسنوات العادية والكبيسة. في الاستخدام اليومي تكفي العلاقات الأساسية الدقيقة.

## وحدات شائعة

| الوحدة | الرمز | الثواني |
|---|---|---|
| مللي ثانية | ms | 0.001 |
| ثانية | s | 1 |
| دقيقة | min | 60 |
| ساعة | h | 3,600 |
| يوم | d | 86,400 |
| أسبوع | wk | 604,800 |
| سنة متوسطة | yr | 31,557,600 |

## علاقات دقيقة

- 1 دقيقة = 60 ثانية
- 1 ساعة = 60 دقيقة = 3,600 ثانية
- 1 يوم = 24 ساعة = 86,400 ثانية
- 1 أسبوع = 7 أيام
- 1 سنة عادية = 365 يوماً
- 1 سنة كبيسة = 366 يوماً

## أمثلة عملية

يوم عمل من 8 h يساوي 28,800 ثانية. فيلم مدته 2 h يساوي 120 دقيقة. مدة 30 سنة تساوي تقريباً 946 مليون ثانية عند استخدام السنة المتوسطة.

استخدم [محول الثواني إلى دقائق](${convertLink('ar', 'second-to-minute')}) أو [محول الساعات إلى أيام](${convertLink('ar', 'hour-to-day')}) للتحقق من المدة.`,
      hi: `समय एक सार्वभौमिक माप है, लेकिन seconds से weeks, सामान्य years और leap years तक जाते समय रूपांतरण कम सीधा हो जाता है। रोजमर्रा की गणना के लिए मूल संबंध पर्याप्त हैं।

## सामान्य इकाइयां

| इकाई | प्रतीक | सेकंड |
|---|---|---|
| मिलीसेकंड | ms | 0.001 |
| सेकंड | s | 1 |
| मिनट | min | 60 |
| घंटा | h | 3,600 |
| दिन | d | 86,400 |
| सप्ताह | wk | 604,800 |
| औसत वर्ष | yr | 31,557,600 |

## सटीक संबंध

- 1 minute = 60 seconds
- 1 hour = 60 minutes = 3,600 seconds
- 1 day = 24 hours = 86,400 seconds
- 1 week = 7 days
- 1 common year = 365 days
- 1 leap year = 366 days

## व्यावहारिक उदाहरण

8 h का work day 28,800 seconds होता है। 2 h की movie 120 minutes है। average year मानकर 30 years लगभग 946 million seconds होते हैं।

तेज जांच के लिए [seconds से minutes कनवर्टर](${convertLink('hi', 'second-to-minute')}) या [hours से days कनवर्टर](${convertLink('hi', 'hour-to-day')}) का उपयोग करें।`,
      it: `Il tempo è una misura universale, ma le conversioni diventano meno immediate quando si passa da secondi a settimane, anni comuni e anni bisestili. Per i calcoli quotidiani bastano le relazioni di base.

## Unità comuni

| Unità | Simbolo | Secondi |
|---|---|---|
| Millisecondo | ms | 0,001 |
| Secondo | s | 1 |
| Minuto | min | 60 |
| Ora | h | 3.600 |
| Giorno | d | 86.400 |
| Settimana | wk | 604.800 |
| Anno medio | yr | 31.557.600 |

## Relazioni esatte

- 1 minuto = 60 secondi
- 1 ora = 60 minuti = 3.600 secondi
- 1 giorno = 24 ore = 86.400 secondi
- 1 settimana = 7 giorni
- 1 anno comune = 365 giorni
- 1 anno bisestile = 366 giorni

## Esempi pratici

Una giornata lavorativa di 8 h equivale a 28.800 secondi. Un film di 2 h dura 120 minuti. Un periodo di 30 anni corrisponde a circa 946 milioni di secondi usando l'anno medio.

Usa il [convertitore da secondi a minuti](${convertLink('it', 'second-to-minute')}) o il [convertitore da ore a giorni](${convertLink('it', 'hour-to-day')}) per controllare una durata.`,
    },
  },

  {
    slug: 'cooking-metric',
    title: {
      en: 'Global Cooking Measurement Differences: US Cup System vs Metric Weighing',
      zh: '全球烹饪度量差异：美国杯制 vs 公制称重',
      ja: '世界の料理計量の違い：アメリカのカップ法 vs メートル法の計量',
      ko: '세계 요리 계량 차이: 미국 컵 시스템 vs 미터법 중량 측정',
      es: 'Diferencias Globales en Mediciones de Cocina: Sistema de Tazas EE.UU. vs Pesaje Métrico',
      pt: 'Diferenças Globais em Medições Culinárias: Sistema de Xícaras dos EUA vs Pesagem Métrica',
      fr: 'Mesures de cuisine dans le monde : tasses US ou pesée métrique',
      de: 'Küchenmaße weltweit: US-Cups oder metrisches Wiegen',
      ru: 'Кухонные меры в разных странах: чашки США и метрическое взвешивание',
      ar: 'مقاييس الطبخ عالمياً: الأكواب الأمريكية أم الوزن المتري',
      hi: 'दुनिया की cooking measurements: US cup system बनाम metric weighing',
      it: 'Misure in cucina nel mondo: tazze US o pesatura metrica',
    },
    description: {
      en: 'Explore how different countries measure ingredients for cooking and baking. Understand the cup system, metric weight, and why volume vs weight matters.',
      zh: '探索不同国家如何测量烹饪和烘焙食材。了解杯制、公制称重以及体积与重量之差异的重要性。',
      ja: '世界各国の料理の材料計量方法を探ります。カップ法、メートル法による計量、そして体積と重量の違いが重要な理由を理解します。',
      ko: '각국이 요리와 베이킹 재료를 계량하는 방법을 알아보세요. 컵 시스템, 미터법 중량 측정 및 부피와 무게의 차이가 중요한 이유를 이해합니다.',
      es: 'Explora cómo diferentes países miden los ingredientes para cocinar y hornear. Comprende el sistema de tazas, el peso métrico y por qué el volumen vs el peso importa.',
      pt: 'Explore como diferentes países medem ingredientes para cozinhar e assar. Entenda o sistema de xícaras, a pesagem métrica e por que volume vs peso é importante.',
      fr: 'Comparez les mesures de cuisine par pays : cups, cuillères, grammes, millilitres et températures de four.',
      de: 'Vergleichen Sie Küchenmaße nach Ländern: Cups, Löffel, Gramm, Milliliter und Ofentemperaturen.',
      ru: 'Сравните кухонные меры разных стран: чашки, ложки, граммы, миллилитры и температуру духовки.',
      ar: 'قارن مقاييس الطبخ بين الدول: الأكواب والملاعق والغرامات والملليلترات وحرارة الفرن.',
      hi: 'देशों के cooking measures की तुलना करें: cups, spoons, grams, milliliters और oven temperature।',
      it: 'Confronta le misure da cucina nei vari paesi: tazze, cucchiai, grammi, millilitri e temperatura del forno.',
    },
    date: '2025-02-25',
    body: {
      en: `If you've ever tried to follow a recipe from a different country, you know the frustration of unfamiliar measurements. American recipes use cups and spoons; European recipes use grams and milliliters. Understanding these differences is the key to international cooking success.

## Three Major Systems

**1. US Customary (Volume-Based)**: Cups, tablespoons, teaspoons for most ingredients. Fahrenheit for ovens. No scale needed, but less accurate for dry ingredients.

**2. Metric (Weight-Based)**: Used in Europe, Australia, most of Asia. Grams and kilograms for dry, mL and L for liquids. Celsius for ovens. Requires a scale but gives consistent results.

**3. British Imperial**: Hybrid system using both metric and imperial. Gas Mark for ovens.

## Key Differences

**Cup Sizes Worldwide**: US cup = 236.6 mL, Metric cup (AU/NZ) = 250 mL, Japanese cup = 200 mL, UK cup = 284 mL (older recipes).

**Spoon Sizes**: US tbsp = 14.8 mL, UK tbsp = 15 mL, Australian tbsp = 20 mL. US/UK tsp ≈ 5 mL.

**Oven Temperatures**: 350°F (US) = 180°C (metric) = Gas Mark 4 (UK).

## Why Weight Is More Accurate

Baking is science. One cup of flour can vary from 120g (spooned and leveled) to 150g (scooped directly) — a 25% difference! This is why professional pastry chefs worldwide use grams. Volume measurements for dry ingredients are inherently inconsistent due to compaction, humidity, and technique.

## Country Guide

- **US**: "1 cup flour, 1/2 cup sugar, preheat to 350°F"
- **UK**: "200g flour, 150g sugar, 180°C / Gas 4"
- **France/Germany**: "250g farine, 200g sucre, 180°C"
- **Japan**: Metric with 200 mL cup standard. Rice in "gou" (180 mL)

Use our [Cups to mL Converter](${convertLink('en', 'cup-to-ml')}) and [Oven Temperature Converter](${convertLink('en', 'celsius-to-fahrenheit')}) for reliable recipe conversions.`,
      zh: `不同国家的食谱使用不同的计量系统。美国食谱用杯和勺（体积），欧洲食谱用克和毫升（重量）。理解这些差异是国际烹饪成功的关键。

**杯容量差异**：美制杯236.6 mL，公制杯250 mL，日本杯200 mL。**汤匙**：美制14.8 mL，澳大利亚20 mL。

**为何重量更精确**：一杯面粉从120g（勺入刮平）到150g（直接舀取）不等——相差25%！专业糕点师使用克为单位。

使用我们的[杯到毫升换算器](https://unit.toolconv.com/zh/convert/cup-to-ml/)进行可靠的食谱换算。`,
      ja: `異なる国のレシピは異なる計量システムを使用します。アメリカのレシピはカップとスプーン（体積）、ヨーロッパのレシピはグラムとミリリットル（重量）を使用します。

当社の[カップからmLへの変換ツール](${convertLink('ja', 'cup-to-ml')})をご利用ください。`,
      ko: `다른 나라의 레시피는 다른 계량 시스템을 사용합니다. 미국 레시피는 컵과 스푼(부피), 유럽 레시피는 그램과 밀리리터(무게)를 사용합니다.

[컵에서 mL 변환기](${convertLink('ko', 'cup-to-ml')})를 사용해보세요.`,
      es: `Las recetas de diferentes países usan diferentes sistemas de medición. Las recetas americanas usan tazas y cucharas (volumen); las europeas usan gramos y mililitros (peso).

Use nuestro [Conversor de Tazas a mL](${convertLink('es', 'cup-to-ml')}).`,
      pt: `Receitas de diferentes países usam sistemas de medição diferentes. Receitas americanas usam xícaras e colheres (volume); receitas europeias usam gramas e mililitros (peso).

Use nosso [Conversor de Xícaras para mL](${convertLink('pt', 'cup-to-ml')}).`,
      fr: `Les recettes américaines utilisent souvent des cups et des cuillères, tandis que les recettes européennes privilégient les grammes et les millilitres. Pour réussir une recette étrangère, il faut comprendre si la mesure indique un volume ou un poids.

## Trois approches courantes

- États-Unis : cups, tablespoons, teaspoons, four en Fahrenheit
- Europe : grammes, kilogrammes, mL, litres, four en Celsius
- Royaume-Uni : système mixte, parfois Gas Mark pour le four

## Repères essentiels

| Mesure | Valeur approximative |
|---|---|
| 1 cup US | 236,6 mL |
| 1 cup métrique | 250 mL |
| 1 cup japonaise | 200 mL |
| 1 tbsp US | 14,8 mL |
| 350°F | environ 180°C |

La pesée est plus fiable pour la farine, le cacao et le sucre. Une cup de farine peut varier fortement selon qu'elle est tassée ou simplement nivelée.

Utilisez le [convertisseur cup vers mL](${convertLink('fr', 'cup-to-ml')}) et le [convertisseur Celsius vers Fahrenheit](${convertLink('fr', 'celsius-to-fahrenheit')}) pour adapter une recette.`,
      de: `US-Rezepte verwenden oft Cups und Löffel, während europäische Rezepte Gramm und Milliliter bevorzugen. Wer internationale Rezepte nachkocht, muss wissen, ob eine Angabe Volumen oder Gewicht meint.

## Drei häufige Ansätze

- USA: Cups, tablespoons, teaspoons, Ofen in Fahrenheit
- Europa: Gramm, Kilogramm, mL, Liter, Ofen in Celsius
- Großbritannien: Mischsystem, teils Gas Mark für den Ofen

## Wichtige Richtwerte

| Maß | Ungefährer Wert |
|---|---|
| 1 US cup | 236,6 mL |
| 1 metrischer Cup | 250 mL |
| 1 japanischer Cup | 200 mL |
| 1 US tbsp | 14,8 mL |
| 350°F | etwa 180°C |

Wiegen ist bei Mehl, Kakao und Zucker zuverlässiger. Eine Cup Mehl kann je nach Verdichtung deutlich unterschiedlich schwer sein.

Nutzen Sie den [Cup-in-mL-Rechner](${convertLink('de', 'cup-to-ml')}) und den [Celsius-in-Fahrenheit-Rechner](${convertLink('de', 'celsius-to-fahrenheit')}) zum Anpassen von Rezepten.`,
      ru: `Американские рецепты часто используют cups и ложки, а европейские — граммы и миллилитры. Чтобы точно повторить иностранный рецепт, важно понять, указана ли мера объема или веса.

## Три подхода

- США: cups, tablespoons, teaspoons, духовка в Fahrenheit
- Европа: граммы, килограммы, mL, литры, духовка в Celsius
- Великобритания: смешанная система, иногда Gas Mark

## Основные ориентиры

| Мера | Примерное значение |
|---|---|
| 1 US cup | 236,6 mL |
| 1 metric cup | 250 mL |
| 1 Japanese cup | 200 mL |
| 1 US tbsp | 14,8 mL |
| 350°F | около 180°C |

Взвешивание надежнее для муки, какао и сахара. Одна cup муки может сильно отличаться по весу из-за уплотнения.

Используйте [конвертер cup в mL](${convertLink('ru', 'cup-to-ml')}) и [конвертер Celsius в Fahrenheit](${convertLink('ru', 'celsius-to-fahrenheit')}) для адаптации рецепта.`,
      ar: `تستخدم الوصفات الأمريكية غالباً الأكواب والملاعق، بينما تفضل الوصفات الأوروبية الغرامات والملليلترات. لنجاح وصفة من بلد آخر يجب معرفة هل القياس حجم أم وزن.

## ثلاث طرق شائعة

- الولايات المتحدة: cups وtablespoons وteaspoons وحرارة الفرن Fahrenheit
- أوروبا: غرامات، كيلوغرامات، mL، لترات، وحرارة Celsius
- المملكة المتحدة: نظام مختلط وأحياناً Gas Mark للفرن

## مراجع مهمة

| القياس | القيمة التقريبية |
|---|---|
| 1 US cup | 236.6 mL |
| 1 metric cup | 250 mL |
| 1 Japanese cup | 200 mL |
| 1 US tbsp | 14.8 mL |
| 350°F | حوالي 180°C |

الوزن أدق للدقيق والكاكاو والسكر، لأن كوب الدقيق قد يختلف كثيراً حسب الضغط وطريقة القياس.

استخدم [محول cup إلى mL](${convertLink('ar', 'cup-to-ml')}) و[محول Celsius إلى Fahrenheit](${convertLink('ar', 'celsius-to-fahrenheit')}) لتعديل الوصفات.`,
      hi: `अमेरिकी recipes अक्सर cups और spoons उपयोग करती हैं, जबकि European recipes grams और milliliters पर ज्यादा निर्भर होती हैं। किसी दूसरे देश की recipe बनाते समय यह समझना जरूरी है कि measurement volume है या weight।

## तीन आम प्रणालियां

- US: cups, tablespoons, teaspoons, oven Fahrenheit में
- Europe: grams, kilograms, mL, liters, oven Celsius में
- UK: mixed system, कभी-कभी Gas Mark

## जरूरी संदर्भ

| माप | लगभग मान |
|---|---|
| 1 US cup | 236.6 mL |
| 1 metric cup | 250 mL |
| 1 Japanese cup | 200 mL |
| 1 US tbsp | 14.8 mL |
| 350°F | लगभग 180°C |

आटा, cocoa और sugar के लिए weight ज्यादा भरोसेमंद है। 1 cup flour का वजन scoop करने के तरीके से काफी बदल सकता है।

recipe बदलने के लिए [cup से mL कनवर्टर](${convertLink('hi', 'cup-to-ml')}) और [Celsius से Fahrenheit कनवर्टर](${convertLink('hi', 'celsius-to-fahrenheit')}) का उपयोग करें।`,
      it: `Le ricette americane usano spesso tazze e cucchiai, mentre quelle europee preferiscono grammi e millilitri. Per seguire una ricetta straniera bisogna capire se la misura indica volume o peso.

## Tre approcci comuni

- Stati Uniti: cups, tablespoons, teaspoons, forno in Fahrenheit
- Europa: grammi, chilogrammi, mL, litri, forno in Celsius
- Regno Unito: sistema misto, talvolta Gas Mark

## Riferimenti essenziali

| Misura | Valore approssimativo |
|---|---|
| 1 cup US | 236,6 mL |
| 1 cup metrica | 250 mL |
| 1 cup giapponese | 200 mL |
| 1 tbsp US | 14,8 mL |
| 350°F | circa 180°C |

Pesare è più affidabile per farina, cacao e zucchero. Una cup di farina può cambiare molto peso in base a quanto viene compattata.

Usa il [convertitore da cup a mL](${convertLink('it', 'cup-to-ml')}) e il [convertitore da Celsius a Fahrenheit](${convertLink('it', 'celsius-to-fahrenheit')}) per adattare una ricetta.`,
    },
  },

  {
    slug: 'construction-units',
    title: {
      en: 'Construction Industry Unit Conversions: Feet, Inches, Millimeters, and Meters',
      zh: '建筑行业常用单位换算：英尺、英寸、毫米',
      ja: '建築業界でよく使う単位変換：フィート、インチ、ミリメートル',
      ko: '건설 산업常用 단위 변환: 피트, 인치, 밀리미터',
      es: 'Conversiones de Unidades en la Construcción: Pies, Pulgadas, Milímetros y Metros',
      pt: 'Conversões de Unidades na Construção Civil: Pés, Polegadas, Milímetros e Metros',
      fr: 'Conversions pour la construction : pieds, pouces, millimètres et mètres',
      de: 'Einheiten im Bauwesen: Fuß, Zoll, Millimeter und Meter umrechnen',
      ru: 'Единицы в строительстве: футы, дюймы, миллиметры и метры',
      ar: 'تحويلات وحدات البناء: القدم والبوصة والملليمتر والمتر',
      hi: 'निर्माण इकाई रूपांतरण: feet, inches, millimeters और meters',
      it: 'Conversioni per edilizia: piedi, pollici, millimetri e metri',
    },
    description: {
      en: 'Essential unit conversions for architects, builders, and DIY enthusiasts. Master feet, inches, millimeters, and meters for construction and woodworking.',
      zh: '建筑师、建筑商和DIY爱好者必备的单位换算。掌握建筑和木工中的英尺、英寸、毫米和米。',
      ja: '建築家、建設業者、DIY愛好家のための必須単位変換。建築と木工のためのフィート、インチ、ミリメートル、メートルをマスター。',
      ko: '건축가, 건축업자 및 DIY 애호가를 위한 필수 단위 변환. 건설 및 목공에서 피트, 인치, 밀리미터, 미터를 마스터하세요.',
      es: 'Conversiones de unidades esenciales para arquitectos, constructores y entusiastas del bricolaje. Domina pies, pulgadas, milímetros y metros.',
      pt: 'Conversões de unidades essenciais para arquitetos, construtores e entusiastas do faça-você-mesmo. Domine pés, polegadas, milímetros e metros.',
      fr: 'Conversions essentielles pour architectes, artisans et bricolage : ft, inch, mm, m, surfaces et bois de construction.',
      de: 'Wichtige Bauumrechnungen für Planung, Handwerk und DIY: ft, inch, mm, m, Flächen und Holzmaße.',
      ru: 'Важные строительные переводы для архитекторов, мастеров и DIY: ft, inch, mm, m, площади и размеры пиломатериалов.',
      ar: 'تحويلات مهمة للمهندسين والحرفيين والأعمال المنزلية: ft وinch وmm وm والمساحات وأبعاد الخشب.',
      hi: 'architects, builders और DIY के लिए ft, inch, mm, m, area और lumber sizes की जरूरी conversions।',
      it: 'Conversioni essenziali per architetti, artigiani e fai-da-te: ft, inch, mm, m, superfici e legname.',
    },
    date: '2025-03-01',
    body: {
      en: `The construction industry is uniquely split between measurement systems. While many countries use metric, the US construction industry predominantly uses imperial. Even in metric countries, some imperial sizes persist — a 4×8 ft plywood sheet is universal.

## Key Construction Units

**Imperial**: Inch (25.4 mm), Foot (304.8 mm), Yard (0.9144 m), Mile (1.609 km)
**Metric**: Millimeter, Centimeter, Meter, Kilometer

## Lumber Sizing — A Common Confusion

A "2×4" is NOT actually 2" × 4"! This is one of the most confusing aspects of construction.

| Nominal Size | Actual (US) | Metric |
|---|---|---|
| 2×4 | 1.5 × 3.5 in | 38 × 89 mm |
| 2×6 | 1.5 × 5.5 in | 38 × 140 mm |
| 4×4 | 3.5 × 3.5 in | 89 × 89 mm |
| 4×8 plywood | 0.375-0.75 in thick | 9.5-19 mm |

US standard sheets: 4×8 ft (1219 × 2438 mm). European: 1250 × 2500 mm — close but NOT interchangeable.

## Fasteners

Screws: US uses #6, #8, #10, 1/4". Metric uses M3, M4, M5, M6. Approximate equivalents: #8 ≈ M4, #10 ≈ M5.

## Conversion Formulas

**Feet-Inches to Decimal Feet**: 5 ft 6 in = 5 + 6/12 = 5.5 ft
**Feet-Inches to Meters**: Convert to inches × 0.0254. 5 ft 6 in = 66 × 0.0254 = 1.6764 m
**ft² to m²**: × 0.092903
**cubic yards to m³**: × 0.7646

## Practical Examples

A 12 ft × 14 ft bedroom = 168 ft² = 15.61 m². Concrete volume: a 10×10 ft slab, 4 inches thick = 1.23 cubic yards.

Use our [Feet to Meters Converter](${convertLink('en', 'foot-to-m')}) and [Inches to mm Converter](${convertLink('en', 'inch-to-mm')}) for construction conversions.`,
      zh: `建筑行业在测量体系上存在独特划分。美国建筑行业主要使用英制，但许多国家使用公制。"2×4"实际上并不是2英寸×4英寸——实际尺寸是1.5×3.5英寸（38×89 mm）。

**木材标称vs实际尺寸**：2×4实际1.5×3.5英寸，2×6实际1.5×5.5英寸，4×4实际3.5×3.5英寸。

**换算**：5英尺6英寸 = 5.5英尺 = 1.6764米。平方英尺转平方米：×0.092903。

使用我们的[英尺到米换算器](https://unit.toolconv.com/zh/convert/foot-to-m/)。`,
      ja: `建設業界は測定システム間で分割されています。米国はヤードポンド法、多くの国はメートル法を使用します。「2×4」は実際には2インチ×4インチではありません。

当社の[フィートからメートルへの変換ツール](${convertLink('ja', 'foot-to-m')})をご利用ください。`,
      ko: `건설 산업은 측정 체계 간에 분할되어 있습니다. 미국은 야드파운드법, 많은 국가는 미터법을 사용합니다. "2×4"는 실제로 2인치×4인치가 아닙니다.

[피트에서 미터 변환기](${convertLink('ko', 'foot-to-m')})를 사용해보세요.`,
      es: `La industria de la construcción está dividida entre sistemas de medición. EE.UU. usa imperial, muchos países usan métrico. ¡Un "2×4" no es realmente 2" × 4"!

Use nuestro [Conversor de Pies a Metros](${convertLink('es', 'foot-to-m')}).`,
      pt: `A indústria da construção está dividida entre sistemas de medição. Os EUA usam imperial, muitos países usam métrico. Uma "2×4" não é realmente 2" × 4"!

Use nosso [Conversor de Pés para Metros](${convertLink('pt', 'foot-to-m')}).`,
      fr: `La construction mélange souvent les systèmes métrique et impérial. Aux États-Unis, les plans et matériaux utilisent beaucoup les pieds et pouces, tandis que de nombreux pays travaillent en millimètres et mètres. Les fiches de produits importés peuvent donc demander une conversion fiable.

## Conversions clés

- 1 inch = 25,4 mm
- 1 foot = 304,8 mm = 0,3048 m
- 1 yard = 0,9144 m
- 1 ft² = 0,092903 m²
- 1 cubic yard = 0,7646 m³

## Bois de construction

Un "2x4" américain ne mesure pas réellement 2 x 4 inches. Sa taille finie typique est 1,5 x 3,5 inches, soit environ 38 x 89 mm. Une plaque 4x8 ft vaut environ 1 219 x 2 438 mm.

## Exemple

Une pièce de 12 x 14 ft fait 168 ft², soit environ 15,6 m². Pour convertir 5 ft 6 in en mètres, calculez 66 inches × 0,0254 = 1,6764 m.

Utilisez le [convertisseur feet vers mètres](${convertLink('fr', 'foot-to-m')}) ou le [convertisseur inches vers mm](${convertLink('fr', 'inch-to-mm')}) pour vos plans.`,
      de: `Im Bauwesen treffen metrische und imperiale Einheiten häufig aufeinander. In den USA werden Pläne und Materialien oft in Fuß und Zoll angegeben, während viele Länder in Millimetern und Metern arbeiten. Importierte Produktdaten benötigen daher zuverlässige Umrechnung.

## Wichtige Umrechnungen

- 1 inch = 25,4 mm
- 1 foot = 304,8 mm = 0,3048 m
- 1 yard = 0,9144 m
- 1 ft² = 0,092903 m²
- 1 cubic yard = 0,7646 m³

## Bauholz

Ein amerikanisches "2x4" misst nicht wirklich 2 x 4 Zoll. Das typische Fertigmaß beträgt 1,5 x 3,5 Zoll, also ungefähr 38 x 89 mm. Eine 4x8-ft-Platte entspricht etwa 1.219 x 2.438 mm.

## Beispiel

Ein Raum mit 12 x 14 ft hat 168 ft² oder etwa 15,6 m². Für 5 ft 6 in: 66 inches × 0,0254 = 1,6764 m.

Nutzen Sie den [foot-in-m-Rechner](${convertLink('de', 'foot-to-m')}) oder den [inch-in-mm-Rechner](${convertLink('de', 'inch-to-mm')}) für Baupläne.`,
      ru: `В строительстве часто смешиваются метрические и имперские единицы. В США планы и материалы часто используют футы и дюймы, а во многих странах — миллиметры и метры. Поэтому импортные спецификации требуют точного перевода.

## Основные переводы

- 1 inch = 25,4 mm
- 1 foot = 304,8 mm = 0,3048 m
- 1 yard = 0,9144 m
- 1 ft² = 0,092903 m²
- 1 cubic yard = 0,7646 m³

## Пиломатериалы

Американская доска "2x4" фактически не равна 2 x 4 inches. Типичный готовый размер — 1,5 x 3,5 inches, примерно 38 x 89 mm. Лист 4x8 ft — около 1 219 x 2 438 mm.

## Пример

Комната 12 x 14 ft имеет площадь 168 ft², то есть около 15,6 m². Для 5 ft 6 in: 66 inches × 0,0254 = 1,6764 m.

Используйте [конвертер foot в m](${convertLink('ru', 'foot-to-m')}) или [конвертер inch в mm](${convertLink('ru', 'inch-to-mm')}) для планов и материалов.`,
      ar: `في البناء تختلط الوحدات المترية والإمبراطورية كثيراً. في الولايات المتحدة تستخدم المخططات والمواد القدم والبوصة، بينما تعمل دول كثيرة بالملليمتر والمتر. لذلك تحتاج مواصفات المنتجات المستوردة إلى تحويل دقيق.

## تحويلات أساسية

- 1 inch = 25.4 mm
- 1 foot = 304.8 mm = 0.3048 m
- 1 yard = 0.9144 m
- 1 ft² = 0.092903 m²
- 1 cubic yard = 0.7646 m³

## أخشاب البناء

لوح "2x4" الأمريكي لا يقيس فعلياً 2 x 4 inches. المقاس النهائي المعتاد هو 1.5 x 3.5 inches، أي حوالي 38 x 89 mm. لوح 4x8 ft يساوي تقريباً 1,219 x 2,438 mm.

## مثال

غرفة 12 x 14 ft مساحتها 168 ft²، أي حوالي 15.6 m². لتحويل 5 ft 6 in إلى أمتار: 66 inches × 0.0254 = 1.6764 m.

استخدم [محول foot إلى m](${convertLink('ar', 'foot-to-m')}) أو [محول inch إلى mm](${convertLink('ar', 'inch-to-mm')}) للمخططات.`,
      hi: `निर्माण में metric और imperial units अक्सर साथ मिलती हैं। अमेरिका में plans और materials feet और inches में होते हैं, जबकि कई देशों में millimeters और meters उपयोग होते हैं। Imported product specs के लिए सही conversion जरूरी है।

## मुख्य conversions

- 1 inch = 25.4 mm
- 1 foot = 304.8 mm = 0.3048 m
- 1 yard = 0.9144 m
- 1 ft² = 0.092903 m²
- 1 cubic yard = 0.7646 m³

## lumber sizes

American "2x4" असल में 2 x 4 inches नहीं होता। सामान्य finished size 1.5 x 3.5 inches, यानी करीब 38 x 89 mm है। 4x8 ft sheet लगभग 1,219 x 2,438 mm होती है।

## उदाहरण

12 x 14 ft का room 168 ft² है, यानी लगभग 15.6 m²। 5 ft 6 in को meters में बदलने के लिए: 66 inches × 0.0254 = 1.6764 m.

plans के लिए [foot से m कनवर्टर](${convertLink('hi', 'foot-to-m')}) या [inch से mm कनवर्टर](${convertLink('hi', 'inch-to-mm')}) का उपयोग करें।`,
      it: `Nell'edilizia si mescolano spesso sistema metrico e imperiale. Negli Stati Uniti piani e materiali usano molto piedi e pollici, mentre molti paesi lavorano in millimetri e metri. Le schede tecniche importate richiedono quindi conversioni affidabili.

## Conversioni chiave

- 1 inch = 25,4 mm
- 1 foot = 304,8 mm = 0,3048 m
- 1 yard = 0,9144 m
- 1 ft² = 0,092903 m²
- 1 cubic yard = 0,7646 m³

## Legname da costruzione

Un "2x4" americano non misura davvero 2 x 4 inches. La dimensione finita tipica è 1,5 x 3,5 inches, circa 38 x 89 mm. Un pannello 4x8 ft misura circa 1.219 x 2.438 mm.

## Esempio

Una stanza di 12 x 14 ft misura 168 ft², cioè circa 15,6 m². Per convertire 5 ft 6 in in metri: 66 inches × 0,0254 = 1,6764 m.

Usa il [convertitore da foot a m](${convertLink('it', 'foot-to-m')}) o il [convertitore da inch a mm](${convertLink('it', 'inch-to-mm')}) per i tuoi progetti.`,
    },
  },

  {
    slug: 'fuel-consumption',
    title: {
      en: 'Fuel Consumption Unit Conversion: How to Convert L/100km and MPG',
      zh: '油耗单位换算：L/100km vs MPG 怎么换算？',
      ja: '燃費単位変換：L/100km vs MPG の変換方法',
      ko: '연비 단위 변환: L/100km vs MPG 변환 방법',
      es: 'Conversión de Unidades de Consumo de Combustible: Cómo Convertir L/100km y MPG',
      pt: 'Conversão de Unidades de Consumo de Combustível: Como Converter L/100km e MPG',
      fr: 'Conversion de consommation : L/100km et MPG',
      de: 'Kraftstoffverbrauch umrechnen: L/100km und MPG',
      ru: 'Перевод расхода топлива: L/100km и MPG',
      ar: 'تحويل استهلاك الوقود: L/100km وMPG',
      hi: 'ईंधन खपत रूपांतरण: L/100km और MPG',
      it: 'Conversione consumo carburante: L/100km e MPG',
    },
    description: {
      en: 'Master fuel consumption unit conversions. Understand the difference between L/100km and MPG, learn the formulas, and compare fuel economy across countries.',
      zh: '掌握油耗单位换算。了解L/100km和MPG的区别，学习公式，比较各国燃油经济性。',
      ja: '燃費単位変換をマスター。L/100kmとMPGの違いを理解し、公式を学び、各国の燃費を比較します。',
      ko: '연비 단위 변환을 마스터하세요. L/100km와 MPG의 차이를 이해하고, 공식을 배우며, 각국의 연비를 비교합니다.',
      es: 'Domina las conversiones de unidades de consumo de combustible. Comprende la diferencia entre L/100km y MPG, aprende las fórmulas y compara la economía de combustible entre países.',
      pt: 'Domine as conversões de unidades de consumo de combustível. Entenda a diferença entre L/100km e MPG, aprenda as fórmulas e compare a economia de combustível entre países.',
      fr: 'Convertissez la consommation entre L/100km, MPG US et MPG UK, avec formules et exemples pour comparer les véhicules.',
      de: 'Rechnen Sie Verbrauch zwischen L/100km, US MPG und UK MPG um, mit Formeln und Beispielen für Fahrzeugvergleiche.',
      ru: 'Переводите расход между L/100km, US MPG и UK MPG с формулами и примерами для сравнения автомобилей.',
      ar: 'حوّل استهلاك الوقود بين L/100km وUS MPG وUK MPG مع الصيغ والأمثلة لمقارنة السيارات.',
      hi: 'वाहनों की तुलना के लिए L/100km, US MPG और UK MPG के बीच ईंधन खपत बदलें।',
      it: 'Converti il consumo tra L/100km, MPG US e MPG UK con formule ed esempi per confrontare veicoli.',
    },
    date: '2025-03-05',
    body: {
      en: `Fuel consumption is one of the most confusing areas of unit conversion because different countries use inverse metrics. In Europe and most of the world, fuel consumption is measured in liters per 100 kilometers (L/100km), where **lower is better**. In the US and UK, it's measured in miles per gallon (MPG), where **higher is better**.

## The Two Systems

**L/100km (Liters per 100km)**: Used in Europe, Canada, Australia, China, Japan, Korea. Lower is better. Typical range: 3-15 L/100km. A Toyota Prius gets about 4.5 L/100km; a large SUV might get 12 L/100km.

**MPG (Miles per Gallon)**: Used in US and UK. Higher is better. Typical range: 15-50 MPG. The same Prius gets about 52 MPG (US).

## Critical: US vs UK Gallons

**US MPG and UK MPG are different** because the gallons differ:
- 1 US gallon = 3.78541 L
- 1 UK gallon = 4.54609 L
- UK MPG values are about 20% **higher** than US MPG for the same vehicle

## Conversion Formulas

- **L/100km to US MPG**: MPG = 235.215 ÷ L/100km
- **US MPG to L/100km**: L/100km = 235.215 ÷ MPG
- **L/100km to UK MPG**: MPG = 282.481 ÷ L/100km
- **km/L to MPG (US)**: × 2.35215

## Quick Reference

| L/100km | US MPG | UK MPG | Rating |
|---|---|---|---|
| 3 | 78.4 | 94.2 | Excellent (hybrid) |
| 5 | 47.0 | 56.5 | Very good |
| 7 | 33.6 | 40.4 | Average |
| 10 | 23.5 | 28.2 | Poor (large SUV) |
| 15 | 15.7 | 18.8 | Very thirsty |

## Real Cars

- Toyota Prius: 4.5 L/100km = 52 MPG (US) = 63 MPG (UK)
- Honda Civic: 6.5 L/100km = 36 MPG (US)
- Ford F-150: 12 L/100km = 20 MPG (US)

## Trip Cost Calculation

**L/100km method**: (Distance × Consumption) ÷ 100 × Fuel Price
Example: 500 km × 8 L/100km = 40 L × $1.50/L = $60

**MPG method**: Distance ÷ MPG × Fuel Price per gallon
Example: 300 miles ÷ 30 MPG = 10 gal × $4.00 = $40

## Tips

1. Always check whether MPG is US or UK (20% difference)
2. Improving from 15→20 MPG saves more fuel than 30→50 MPG (nonlinear)
3. Electric vehicles use MPGe or kWh/100km

Use our [Fuel Consumption Converter](${convertLink('en', 'l100km-to-mpg_us')}) to convert between L/100km and MPG instantly.`,
      zh: `油耗是单位换算中最令人困惑的领域之一。欧洲和世界大部分地区使用**升/百公里（L/100km）**，数值越低越好。美国和英国使用**英里/加仑（MPG）**，数值越高越好。

**关键区别**：美制MPG和英制MPG不同——1美制加仑=3.78541 L，1英制加仑=4.54609 L。英制MPG比美制高约20%。

**公式**：MPG（美制）= 235.215 ÷ L/100km。L/100km = 235.215 ÷ MPG（美制）。

**示例**：丰田普锐斯4.5 L/100km = 52 MPG（美制）。福特F-150：12 L/100km = 20 MPG（美制）。

使用我们的[油耗换算器](https://unit.toolconv.com/zh/convert/l100km-to-mpg_us/)进行即时换算。`,
      ja: `燃費は、L/100km（欧州、日本、中国、韓国など、低いほど良い）とMPG（米国、英国、高いほど良い）の2つの主要なシステムがあります。

**公式**：MPG（米国）= 235.215 ÷ L/100km。**米国MPGと英国MPGは20%異なります。**

当社の[燃費変換ツール](${convertLink('ja', 'l100km-to-mpg_us')})をご利用ください。`,
      ko: `연비는 L/100km(유럽, 일본, 중국, 한국 등, 낮을수록 좋음)와 MPG(미국, 영국, 높을수록 좋음)의 두 가지 주요 시스템이 있습니다.

**공식**：MPG(미국) = 235.215 ÷ L/100km. **미국 MPG와 영국 MPG는 20% 다릅니다.**

[연비 변환기](${convertLink('ko', 'l100km-to-mpg_us')})를 사용해보세요.`,
      es: `El consumo de combustible tiene dos sistemas principales: L/100km (Europa, etc., cuanto más bajo mejor) y MPG (EE.UU., RU, cuanto más alto mejor).

**Fórmula**：MPG (US) = 235.215 ÷ L/100km. **MPG US y UK difieren en un 20%.**

Use nuestro [Conversor de Consumo](${convertLink('es', 'l100km-to-mpg_us')}).`,
      pt: `O consumo de combustível tem dois sistemas principais: L/100km (Europa, etc., quanto menor melhor) e MPG (EUA, RU, quanto maior melhor).

**Fórmula**：MPG (US) = 235,215 ÷ L/100km. **MPG dos EUA e do RU diferem em 20%.**

Use nosso [Conversor de Consumo](${convertLink('pt', 'l100km-to-mpg_us')}).`,
      fr: `La consommation de carburant est déroutante parce que les unités vont dans des sens opposés. En Europe et dans beaucoup de pays, on utilise L/100km : plus le nombre est bas, mieux c'est. Aux États-Unis et au Royaume-Uni, on utilise MPG : plus le nombre est haut, mieux c'est.

## Formules principales

- MPG US = 235,215 ÷ L/100km
- L/100km = 235,215 ÷ MPG US
- MPG UK = 282,481 ÷ L/100km
- 1 gallon US = 3,78541 L
- 1 gallon UK = 4,54609 L

## Repères rapides

| L/100km | MPG US | MPG UK |
|---|---|---|
| 4 | 58,8 | 70,6 |
| 5 | 47,0 | 56,5 |
| 7 | 33,6 | 40,4 |
| 10 | 23,5 | 28,2 |
| 12 | 19,6 | 23,5 |

Attention : les valeurs MPG UK sont environ 20% plus élevées que les valeurs MPG US pour le même véhicule. Utilisez le [convertisseur L/100km vers MPG US](${convertLink('fr', 'l100km-to-mpg_us')}) pour comparer correctement.`,
      de: `Kraftstoffverbrauch ist verwirrend, weil die Einheiten entgegengesetzt funktionieren. In Europa und vielen Ländern gilt L/100km: niedriger ist besser. In den USA und Großbritannien gilt MPG: höher ist besser.

## Hauptformeln

- US MPG = 235,215 ÷ L/100km
- L/100km = 235,215 ÷ US MPG
- UK MPG = 282,481 ÷ L/100km
- 1 US-Gallone = 3,78541 L
- 1 UK-Gallone = 4,54609 L

## Schnelle Richtwerte

| L/100km | US MPG | UK MPG |
|---|---|---|
| 4 | 58,8 | 70,6 |
| 5 | 47,0 | 56,5 |
| 7 | 33,6 | 40,4 |
| 10 | 23,5 | 28,2 |
| 12 | 19,6 | 23,5 |

Wichtig: UK-MPG-Werte sind für dasselbe Fahrzeug etwa 20% höher als US-MPG-Werte. Nutzen Sie den [L/100km-in-US-MPG-Rechner](${convertLink('de', 'l100km-to-mpg_us')}) für korrekte Vergleiche.`,
      ru: `Расход топлива путает тем, что единицы работают в противоположных направлениях. В Европе и многих странах используют L/100km: чем меньше, тем лучше. В США и Великобритании используют MPG: чем больше, тем лучше.

## Основные формулы

- US MPG = 235,215 ÷ L/100km
- L/100km = 235,215 ÷ US MPG
- UK MPG = 282,481 ÷ L/100km
- 1 US gallon = 3,78541 L
- 1 UK gallon = 4,54609 L

## Быстрые ориентиры

| L/100km | US MPG | UK MPG |
|---|---|---|
| 4 | 58,8 | 70,6 |
| 5 | 47,0 | 56,5 |
| 7 | 33,6 | 40,4 |
| 10 | 23,5 | 28,2 |
| 12 | 19,6 | 23,5 |

Важно: UK MPG примерно на 20% выше US MPG для той же машины. Используйте [конвертер L/100km в US MPG](${convertLink('ru', 'l100km-to-mpg_us')}) для корректного сравнения.`,
      ar: `استهلاك الوقود مربك لأن الوحدات تعمل باتجاهين مختلفين. في أوروبا وكثير من الدول يستخدم L/100km، والرقم الأقل أفضل. في الولايات المتحدة وبريطانيا يستخدم MPG، والرقم الأعلى أفضل.

## الصيغ الأساسية

- US MPG = 235.215 ÷ L/100km
- L/100km = 235.215 ÷ US MPG
- UK MPG = 282.481 ÷ L/100km
- 1 US gallon = 3.78541 L
- 1 UK gallon = 4.54609 L

## مراجع سريعة

| L/100km | US MPG | UK MPG |
|---|---|---|
| 4 | 58.8 | 70.6 |
| 5 | 47.0 | 56.5 |
| 7 | 33.6 | 40.4 |
| 10 | 23.5 | 28.2 |
| 12 | 19.6 | 23.5 |

انتبه: قيم UK MPG أعلى بحوالي 20% من US MPG لنفس السيارة. استخدم [محول L/100km إلى US MPG](${convertLink('ar', 'l100km-to-mpg_us')}) للمقارنة الصحيحة.`,
      hi: `ईंधन खपत में confusion इसलिए होता है क्योंकि units उल्टी दिशा में काम करती हैं। Europe और कई देशों में L/100km उपयोग होता है: कम संख्या बेहतर है। US और UK में MPG उपयोग होता है: ज्यादा संख्या बेहतर है।

## मुख्य सूत्र

- US MPG = 235.215 ÷ L/100km
- L/100km = 235.215 ÷ US MPG
- UK MPG = 282.481 ÷ L/100km
- 1 US gallon = 3.78541 L
- 1 UK gallon = 4.54609 L

## त्वरित संदर्भ

| L/100km | US MPG | UK MPG |
|---|---|---|
| 4 | 58.8 | 70.6 |
| 5 | 47.0 | 56.5 |
| 7 | 33.6 | 40.4 |
| 10 | 23.5 | 28.2 |
| 12 | 19.6 | 23.5 |

ध्यान दें: same vehicle के लिए UK MPG लगभग 20% ज्यादा दिखता है। सही तुलना के लिए [L/100km से US MPG कनवर्टर](${convertLink('hi', 'l100km-to-mpg_us')}) का उपयोग करें।`,
      it: `Il consumo carburante confonde perché le unità funzionano in modo opposto. In Europa e in molti paesi si usa L/100km: più basso è meglio. Negli Stati Uniti e nel Regno Unito si usa MPG: più alto è meglio.

## Formule principali

- MPG US = 235,215 ÷ L/100km
- L/100km = 235,215 ÷ MPG US
- MPG UK = 282,481 ÷ L/100km
- 1 gallon US = 3,78541 L
- 1 gallon UK = 4,54609 L

## Riferimenti rapidi

| L/100km | MPG US | MPG UK |
|---|---|---|
| 4 | 58,8 | 70,6 |
| 5 | 47,0 | 56,5 |
| 7 | 33,6 | 40,4 |
| 10 | 23,5 | 28,2 |
| 12 | 19,6 | 23,5 |

Attenzione: i valori MPG UK sono circa il 20% più alti degli MPG US per lo stesso veicolo. Usa il [convertitore da L/100km a MPG US](${convertLink('it', 'l100km-to-mpg_us')}) per confronti corretti.`,
    },
  },
];
