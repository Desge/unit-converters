#!/usr/bin/env python3
"""
Generate complete patched privacy/page.tsx and terms/page.tsx with fr/de/ru/ar/hi/it translations.
Reads the original file, parses each Record<Locale,string> block, inserts missing locale entries.
"""

import re, sys

BASE = "/Users/wubin/workspace/toolconv/unit-converters(unit.toolconv.com)/src/app/[locale]"

# ══════════════════════════════════════════════════
# PRIVACY PAGE TRANSLATIONS
# ══════════════════════════════════════════════════

privacy_translations = {
    # title
    "title": {
        "fr": "Politique de Confidentialité",
        "de": "Datenschutzrichtlinie",
        "ru": "Политика конфиденциальности",
        "ar": "سياسة الخصوصية",
        "hi": "गोपनीयता नीति",
        "it": "Informativa sulla Privacy",
    },
    # lastUpdated
    "lastUpdated": {
        "fr": "Dernière mise à jour : 1er juin 2025",
        "de": "Zuletzt aktualisiert: 1. Juni 2025",
        "ru": "Последнее обновление: 1 июня 2025 г.",
        "ar": "آخر تحديث: 1 يونيو 2025",
        "hi": "अंतिम अपडेट: 1 जून 2025",
        "it": "Ultimo aggiornamento: 1 giugno 2025",
    },
    # Section headings (by section index)
    "headings_0": {  # Introduction
        "fr": "1. Introduction",
        "de": "1. Einleitung",
        "ru": "1. Введение",
        "ar": "1. المقدمة",
        "hi": "1. परिचय",
        "it": "1. Introduzione",
    },
    "headings_1": {  # Information We Collect
        "fr": "2. Informations que nous collectons",
        "de": "2. Von uns erhobene Informationen",
        "ru": "2. Собираемая нами информация",
        "ar": "2. المعلومات التي نجمعها",
        "hi": "2. हमारे द्वारा एकत्र की गई जानकारी",
        "it": "2. Informazioni che raccogliamo",
    },
    "headings_2": {  # Cookies
        "fr": "3. Cookies et suivi tiers",
        "de": "3. Cookies und Drittanbieter-Tracking",
        "ru": "3. Файлы cookie и отслеживание третьими сторонами",
        "ar": "3. ملفات تعريف الارتباط والتتبع من طرف ثالث",
        "hi": "3. कुकीज़ और तृतीय-पक्ष ट्रैकिंग",
        "it": "3. Cookie e tracciamento di terze parti",
    },
    "headings_3": {  # Google AdSense
        "fr": "4. Déclaration Google AdSense et cookies tiers",
        "de": "4. Google AdSense- und Drittanbieter-Cookie-Erklärung",
        "ru": "4. Декларация Google AdSense и сторонних файлов cookie",
        "ar": "4. إعلان Google AdSense وملفات تعريف الارتباط من طرف ثالث",
        "hi": "4. Google AdSense और तृतीय-पक्ष कुकी घोषणा",
        "it": "4. Dichiarazione Google AdSense e cookie di terze parti",
    },
    "headings_4": {  # How We Use
        "fr": "5. Comment nous utilisons vos informations",
        "de": "5. Wie wir Ihre Informationen nutzen",
        "ru": "5. Как мы используем вашу информацию",
        "ar": "5. كيف نستخدم معلوماتك",
        "hi": "5. हम आपकी जानकारी का उपयोग कैसे करते हैं",
        "it": "5. Come utilizziamo le vostre informazioni",
    },
    "headings_5": {  # Data Retention
        "fr": "6. Conservation et sécurité des données",
        "de": "6. Datenaufbewahrung und Sicherheit",
        "ru": "6. Хранение и защита данных",
        "ar": "6. الاحتفاظ بالبيانات والأمان",
        "hi": "6. डेटा प्रतिधारण और सुरक्षा",
        "it": "6. Conservazione e sicurezza dei dati",
    },
    "headings_6": {  # Third-Party Links
        "fr": "7. Liens et services tiers",
        "de": "7. Drittanbieter-Links und -Dienste",
        "ru": "7. Ссылки и сервисы третьих сторон",
        "ar": "7. روابط وخدمات طرف ثالث",
        "hi": "7. तृतीय-पक्ष लिंक और सेवाएँ",
        "it": "7. Link e servizi di terze parti",
    },
    "headings_7": {  # Children's Privacy
        "fr": "8. Confidentialité des enfants",
        "de": "8. Datenschutz für Kinder",
        "ru": "8. Конфиденциальность детей",
        "ar": "8. خصوصية الأطفال",
        "hi": "8. बच्चों की गोपनीयता",
        "it": "8. Privacy dei minori",
    },
    "headings_8": {  # Your Rights
        "fr": "9. Vos droits (RGPD, CCPA et autres réglementations)",
        "de": "9. Ihre Rechte (DSGVO, CCPA und andere Vorschriften)",
        "ru": "9. Ваши права (GDPR, CCPA и другие нормативные акты)",
        "ar": "9. حقوقك (GDPR، CCPA واللوائح الأخرى)",
        "hi": "9. आपके अधिकार (GDPR, CCPA और अन्य विनियम)",
        "it": "9. I vostri diritti (GDPR, CCPA e altre normative)",
    },
    "headings_9": {  # Changes
        "fr": "10. Modifications de la présente politique",
        "de": "10. Änderungen dieser Datenschutzrichtlinie",
        "ru": "10. Изменения в Политике конфиденциальности",
        "ar": "10. التغييرات على سياسة الخصوصية هذه",
        "hi": "10. इस गोपनीयता नीति में परिवर्तन",
        "it": "10. Modifiche alla presente Informativa sulla Privacy",
    },
    # Section bodies - these are long legal texts
    "bodies_0": {  # Introduction
        "fr": "Chez {siteName}, nous prenons votre vie privée au sérieux. La présente Politique de Confidentialité explique comment nous collectons, utilisons, divulguons et protégeons vos informations lorsque vous visitez notre site web {domain} (le « Site »). Veuillez lire attentivement cette Politique de Confidentialité. En accédant au Site ou en l'utilisant, vous reconnaissez avoir lu, compris et accepté d'être lié par tous les termes de la présente Politique de Confidentialité. Si vous n'acceptez pas nos politiques et pratiques, veuillez ne pas utiliser le Site.",
        "de": "Bei {siteName} nehmen wir Ihre Privatsphäre ernst. Diese Datenschutzrichtlinie erläutert, wie wir Ihre Informationen erheben, nutzen, offenlegen und schützen, wenn Sie unsere Website {domain} (die « Website ») besuchen. Bitte lesen Sie diese Datenschutzrichtlinie sorgfältig durch. Durch den Zugriff auf oder die Nutzung der Website erkennen Sie an, dass Sie diese Datenschutzrichtlinie gelesen, verstanden und sich mit allen Bestimmungen einverstanden erklärt haben. Wenn Sie unseren Richtlinien und Praktiken nicht zustimmen, nutzen Sie die Website bitte nicht.",
        "ru": "В {siteName} мы серьезно относимся к вашей конфиденциальности. Настоящая Политика конфиденциальности объясняет, как мы собираем, используем, раскрываем и защищаем вашу информацию при посещении нашего веб-сайта {domain} («Сайт»). Пожалуйста, внимательно ознакомьтесь с настоящей Политикой конфиденциальности. Получая доступ к Сайту или используя его, вы подтверждаете, что прочитали, поняли и согласны соблюдать все условия настоящей Политики конфиденциальности. Если вы не согласны с нашими политиками и практиками, пожалуйста, не используйте Сайт.",
        "ar": "في {siteName}، نأخذ خصوصيتك على محمل الجد. توضح سياسة الخصوصية هذه كيف نجمع ونستخدم ونفصح عن المعلومات ونحميها عند زيارة موقعنا الإلكتروني {domain} (\"الموقع\"). يرجى قراءة سياسة الخصوصية هذه بعناية. بالوصول إلى الموقع أو استخدامه، فإنك تقر بأنك قد قرأت وفهمت ووافقت على الالتزام بجميع شروط سياسة الخصوصية هذه. إذا كنت لا توافق على سياساتنا وممارساتنا، يرجى عدم استخدام الموقع.",
        "hi": "{siteName} में, हम आपकी गोपनीयता को गंभीरता से लेते हैं। यह गोपनीयता नीति बताती है कि जब आप हमारी वेबसाइट {domain} (\"साइट\") पर आते हैं तो हम आपकी जानकारी को कैसे एकत्र, उपयोग, प्रकट और सुरक्षित करते हैं। कृपया इस गोपनीयता नीति को ध्यानपूर्वक पढ़ें। साइट तक पहुँचने या उसका उपयोग करके, आप स्वीकार करते हैं कि आपने इस गोपनीयता नीति के सभी शर्तों को पढ़ा, समझा है और उनसे बंधे होने पर सहमत हैं। यदि आप हमारी नीतियों और प्रथाओं से सहमत नहीं हैं, तो कृपया साइट का उपयोग न करें।",
        "it": "In {siteName}, prendiamo sul serio la vostra privacy. La presente Informativa sulla Privacy spiega come raccogliamo, utilizziamo, divulghiamo e proteggiamo le vostre informazioni quando visitate il nostro sito web {domain} (il \"Sito\"). Vi preghiamo di leggere attentamente questa Informativa sulla Privacy. Accedendo o utilizzando il Sito, riconoscete di aver letto, compreso e accettato di essere vincolati da tutti i termini della presente Informativa sulla Privacy. Se non siete d'accordo con le nostre politiche e pratiche, vi preghiamo di non utilizzare il Sito.",
    },
}

# Due to the massive size of body translations, I'll output them to a JSON file
# and use a separate approach to patch the files.
import json
out_path = "/tmp/privacy_translations_partial.json"
with open(out_path, 'w') as f:
    json.dump(privacy_translations, f, ensure_ascii=False, indent=2)

print(f"Partial translations written to {out_path}")
print(f"Total keys: {len(privacy_translations)}")
print("Need to add: bodies_1 through bodies_9, and metaDescriptions")
