import { LearningUnit } from '../types/curriculum';

export const CURRICULUM_VERSION_TIMESTAMP = 1770800000000;

export const INITIAL_CURRICULUM: LearningUnit[] = [
  {
    "id": "unit-1-david-erez",
    "order": 1,
    "title": "יחידה 1: אותיות \"דוד ארז\" (حروف الانفصال)",
    "subtitle": "שש האותיות המיוחדות שאינן מתחברות משמאל לעולם",
    "description": "האותיות ا, د, ذ, ر, ز, ו נקראות \"אותיות דוד ארז\" (חורוף אל-אינפיסאל). כלל הזהב שלהן: הן מתחברות לאות שלפניהן (מימין), אך לעולם אינן מתחברות לאות שבאה אחריהן (משמאל)! לכן יש להן רק שתי צורות כתיבה בפועל (בודדת וסופית).",
    "category": "letters",
    "badgeColor": "indigo",
    "googleFormUrl": "",
    "googleFormTitle": "משימת סיכום וחזרה: אותיות דוד ארז",
    "letters": [
      {
        "id": "alif",
        "char": "ا",
        "name": "אליף",
        "nameArabic": "ألف",
        "hebrewSound": "מקבילה לאות א",
        "nonConnecting": true,
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"10\" y1=\"80\" x2=\"90\" y2=\"80\"/><path class=\"draw-path\" d=\"M50,20 L50,80\" stroke-dasharray=\"60\" stroke-dashoffset=\"60\"><animate attributeName=\"stroke-dashoffset\" from=\"60\" to=\"0\" dur=\"1.2s\" fill=\"freeze\"/></path></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"10\" y1=\"80\" x2=\"90\" y2=\"80\"/><path class=\"draw-path\" d=\"M50,20 L50,80\" stroke-dasharray=\"60\" stroke-dashoffset=\"60\"><animate attributeName=\"stroke-dashoffset\" from=\"60\" to=\"0\" dur=\"1.2s\" fill=\"freeze\"/></path></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"10\" y1=\"80\" x2=\"90\" y2=\"80\"/><path class=\"draw-path\" d=\"M80,80 L50,80 L50,20\" stroke-dasharray=\"90\" stroke-dashoffset=\"90\"><animate attributeName=\"stroke-dashoffset\" from=\"90\" to=\"0\" dur=\"1.3s\" fill=\"freeze\"/></path></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"10\" y1=\"80\" x2=\"90\" y2=\"80\"/><path class=\"draw-path\" d=\"M80,80 L50,80 L50,20\" stroke-dasharray=\"90\" stroke-dashoffset=\"90\"><animate attributeName=\"stroke-dashoffset\" from=\"90\" to=\"0\" dur=\"1.3s\" fill=\"freeze\"/></path></svg>"
        },
        "explanation": "קו אנכי ישר — כמו א עברית. כשאין ניקוד — אות אילמת שמאריכה תנועת פתחה!\nכאשר נוסף ניקוד (תנועות), האליף מקבלת המזה (ء):\n• أَ — נשמע כ-a: הפתחה מעל האות בתוספת המזה\n• أُ — נשמע כ-u: הדמה מעל האות בתוספת המזה\n• أْ — נשמע כ-e: הסוכון מעל האות בתוספת המזה\n• إِ — נשמע כ-אי: הכסרה מתחת עם המזה חוצצת\nדוגמה: أَرْز (ארזים)",
        "memoryTip": "חושבים על מקל אנכי ישר. נכתבת תמיד מלמעלה למטה עד קו הבסיס!",
        "exampleWord": "أَرْز",
        "exampleTranslation": "אַרְז (ארזים)"
      },
      {
        "id": "dal",
        "char": "د",
        "name": "דאל",
        "nameArabic": "دال",
        "hebrewSound": "מקבילה לאות ד",
        "nonConnecting": true,
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"72\" x2=\"95\" y2=\"72\"/><path class=\"draw-path\" d=\"M25,31 L45,55 L15,74\" stroke-dasharray=\"100\" stroke-dashoffset=\"100\"><animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1s\" fill=\"freeze\"/></path></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"72\" x2=\"95\" y2=\"72\"/><path class=\"draw-path\" d=\"M25,31 L45,55 L15,74\" stroke-dasharray=\"100\" stroke-dashoffset=\"100\"><animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1s\" fill=\"freeze\"/></path></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"72\" x2=\"95\" y2=\"72\"/><path class=\"draw-path\" d=\"M25,31 L45,55 L21,72 M33.5,41 L57,70 L65,70\" stroke-dasharray=\"140\" stroke-dashoffset=\"140\"><animate attributeName=\"stroke-dashoffset\" from=\"140\" to=\"0\" dur=\"1.4s\" fill=\"freeze\"/></path></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"72\" x2=\"95\" y2=\"72\"/><path class=\"draw-path\" d=\"M25,31 L45,55 L21,72 M33.5,41 L57,70 L65,70\" stroke-dasharray=\"140\" stroke-dashoffset=\"140\"><animate attributeName=\"stroke-dashoffset\" from=\"140\" to=\"0\" dur=\"1.4s\" fill=\"freeze\"/></path></svg>"
        },
        "explanation": "דאל — קשת פונה שמאלה. דוגמה: دَار (בית)",
        "memoryTip": "זווית פתוחה שיושבת יפה על קו הבסיס, לא יורדת מתחתיו!",
        "exampleWord": "دَار",
        "exampleTranslation": "דַאר (בית)"
      },
      {
        "id": "dhal",
        "char": "ذ",
        "name": "ד'אל",
        "nameArabic": "ذال",
        "hebrewSound": "מקבילה ל-ד' רפה (th באנגלית כמו the)",
        "nonConnecting": true,
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"72\" x2=\"95\" y2=\"72\"/><path class=\"draw-path\" d=\"M25,31 L45,55 L15,74\" stroke-dasharray=\"100\" stroke-dashoffset=\"100\"><animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1s\" fill=\"freeze\"/></path><circle cx=\"21\" cy=\"20\" r=\"3.5\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"72\" x2=\"95\" y2=\"72\"/><path class=\"draw-path\" d=\"M25,31 L45,55 L15,74\" stroke-dasharray=\"100\" stroke-dashoffset=\"100\"><animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1s\" fill=\"freeze\"/></path><circle cx=\"21\" cy=\"20\" r=\"3.5\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"72\" x2=\"95\" y2=\"72\"/><path class=\"draw-path\" d=\"M25,31 L45,55 L21,72 M33.5,41 L57,70 L65,70\" stroke-dasharray=\"140\" stroke-dashoffset=\"140\"><animate attributeName=\"stroke-dashoffset\" from=\"140\" to=\"0\" dur=\"1.4s\" fill=\"freeze\"/></path><circle cx=\"21\" cy=\"20\" r=\"3.5\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.4s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"72\" x2=\"95\" y2=\"72\"/><path class=\"draw-path\" d=\"M25,31 L45,55 L21,72 M33.5,41 L57,70 L65,70\" stroke-dasharray=\"140\" stroke-dashoffset=\"140\"><animate attributeName=\"stroke-dashoffset\" from=\"140\" to=\"0\" dur=\"1.4s\" fill=\"freeze\"/></path><circle cx=\"21\" cy=\"20\" r=\"3.5\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.4s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>"
        },
        "explanation": "בדיוק כמו דאל (د) — רק עם נקודה אחת מעל\nדוגמה: ذِئْب (זאב)",
        "memoryTip": "זוכרים: דאל + כתר נקודה מעל = ד'אל בעלת צליל מיוחד עם הלשון בין השיניים.",
        "exampleWord": "ذِئْب",
        "exampleTranslation": "דִ'אְבּ (זאב)"
      },
      {
        "id": "ra",
        "char": "ر",
        "name": "רא",
        "nameArabic": "راء",
        "hebrewSound": "מקבילה לאות ר מתגלגלת",
        "nonConnecting": true,
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"40\" x2=\"95\" y2=\"40\"/><path class=\"draw-path\" d=\"M60,37 C60,52 55,77 20,82\" stroke-dasharray=\"100\" stroke-dashoffset=\"100\"><animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1.2s\" fill=\"freeze\"/></path></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"40\" x2=\"95\" y2=\"40\"/><path class=\"draw-path\" d=\"M60,37 C60,52 55,77 20,82\" stroke-dasharray=\"100\" stroke-dashoffset=\"100\"><animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1.2s\" fill=\"freeze\"/></path></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"40\" x2=\"95\" y2=\"40\"/><path class=\"draw-path\" d=\"M60,37 C60,52 55,77 20,82 M60,37 L60,40 L68,40\" stroke-dasharray=\"115\" stroke-dashoffset=\"115\"><animate attributeName=\"stroke-dashoffset\" from=\"115\" to=\"0\" dur=\"1.3s\" fill=\"freeze\"/></path></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"40\" x2=\"95\" y2=\"40\"/><path class=\"draw-path\" d=\"M60,37 C60,52 55,77 20,82 M60,37 L60,40 L68,40\" stroke-dasharray=\"115\" stroke-dashoffset=\"115\"><animate attributeName=\"stroke-dashoffset\" from=\"115\" to=\"0\" dur=\"1.3s\" fill=\"freeze\"/></path></svg>"
        },
        "explanation": "מגלשה חלקה שיורדת מתחת לשורה. דוגמה: دَار (בית)",
        "memoryTip": "כמו בננה או מגלשה שמתחילה על הקו וגולשת עמוק למטה.",
        "exampleWord": "دَار",
        "exampleTranslation": "דַאר (בית)"
      },
      {
        "id": "zayn",
        "char": "ز",
        "name": "זאי",
        "nameArabic": "زاي",
        "hebrewSound": "מקבילה לאות ז",
        "nonConnecting": true,
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"40\" x2=\"95\" y2=\"40\"/><path class=\"draw-path\" d=\"M60,37 C60,52 55,77 20,82\" stroke-dasharray=\"100\" stroke-dashoffset=\"100\"><animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1.2s\" fill=\"freeze\"/></path><circle cx=\"60\" cy=\"24\" r=\"3.5\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.2s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"40\" x2=\"95\" y2=\"40\"/><path class=\"draw-path\" d=\"M60,37 C60,52 55,77 20,82\" stroke-dasharray=\"100\" stroke-dashoffset=\"100\"><animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1.2s\" fill=\"freeze\"/></path><circle cx=\"60\" cy=\"24\" r=\"3.5\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.2s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"40\" x2=\"95\" y2=\"40\"/><path class=\"draw-path\" d=\"M60,37 C60,52 55,77 20,82 M60,37 L60,40 L68,40\" stroke-dasharray=\"115\" stroke-dashoffset=\"115\"><animate attributeName=\"stroke-dashoffset\" from=\"115\" to=\"0\" dur=\"1.3s\" fill=\"freeze\"/></path><circle cx=\"60\" cy=\"24\" r=\"3.5\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.3s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"40\" x2=\"95\" y2=\"40\"/><path class=\"draw-path\" d=\"M60,37 C60,52 55,77 20,82 M60,37 L60,40 L68,40\" stroke-dasharray=\"115\" stroke-dashoffset=\"115\"><animate attributeName=\"stroke-dashoffset\" from=\"115\" to=\"0\" dur=\"1.3s\" fill=\"freeze\"/></path><circle cx=\"60\" cy=\"24\" r=\"3.5\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.3s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>"
        },
        "explanation": "בדיוק כמו רא (ر) — מגלשה מתחת לשורה, רק עם נקודה מעל\n דוגמה: أَرْز (ארזים)",
        "memoryTip": "רא עם נקודה מעליה",
        "exampleWord": "أَرْز",
        "exampleTranslation": "אַרְז (ארזים)"
      },
      {
        "id": "waw",
        "char": "و",
        "name": "ואו",
        "nameArabic": "واو",
        "hebrewSound": "מקבילה לאות W עיצורית או תנועת O/U)",
        "nonConnecting": true,
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"60\" x2=\"95\" y2=\"60\"/><path class=\"draw-path\" d=\"M45,45 C45,35 30,35 30,45 C30,55 45,55 45,45 Q40,70 15,85\" stroke-dasharray=\"130\" stroke-dashoffset=\"130\"><animate attributeName=\"stroke-dashoffset\" from=\"130\" to=\"0\" dur=\"1.3s\" fill=\"freeze\"/></path></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"60\" x2=\"95\" y2=\"60\"/><path class=\"draw-path\" d=\"M45,45 C45,35 30,35 30,45 C30,55 45,55 45,45 Q40,70 15,85\" stroke-dasharray=\"130\" stroke-dashoffset=\"130\"><animate attributeName=\"stroke-dashoffset\" from=\"130\" to=\"0\" dur=\"1.3s\" fill=\"freeze\"/></path></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"60\" x2=\"95\" y2=\"60\"/><path class=\"draw-path\" d=\"M80,60 L50,60 C50,45 35,45 35,55 C35,60 50,60 50,55 Q45,75 20,85\" stroke-dasharray=\"130\" stroke-dashoffset=\"130\"><animate attributeName=\"stroke-dashoffset\" from=\"130\" to=\"0\" dur=\"1.3s\" fill=\"freeze\"/></path></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"60\" x2=\"95\" y2=\"60\"/><path class=\"draw-path\" d=\"M80,60 L50,60 C50,45 35,45 35,55 C35,60 50,60 50,55 Q45,75 20,85\" stroke-dasharray=\"130\" stroke-dashoffset=\"130\"><animate attributeName=\"stroke-dashoffset\" from=\"130\" to=\"0\" dur=\"1.3s\" fill=\"freeze\"/></path></svg>"
        },
        "explanation": "ראש עגול מעל השורה וזנב שגולש מתחת. משמשת גם כעיצור (W) וגם כהארכה לתנועות אוּ/אוֹ. \nדוגמה: وَرْد (ורדים)",
        "memoryTip": "נראית כמו הספרה 9 או פסיק שמן שיושב על הקו וגולש למטה.",
        "exampleWord": "وَرْد",
        "exampleTranslation": "וַרְד (ורדים)"
      }
    ]
  },
  {
    "id": "unit-2-vowels",
    "order": 2,
    "title": "יחידה 2: התנועות וסימני העזר בערבית (الحركات)",
    "subtitle": "פתחה, כסרה, דמה, סוכון ושדה - צלילים, מיקומים וכללים",
    "description": "בערבית התנועות הקצרות וסימני העזר נכתבים כסימנים גרפיים עדינים (חַרַכַּאת) מעל או מתחת לאותיות. שליטה מדויקת בצליל ובמיקום של כל סימן היא המפתח לקריאה שוטפת והגייה נכונה!",
    "category": "vowels",
    "badgeColor": "emerald",
    "googleFormUrl": "",
    "googleFormTitle": "משימת סיכום וחזרה: תנועות וסימני עזר בערבית",
    "letters": [
      {
        "id": "fatha",
        "char": "ـَ",
        "name": "פַתְחָה (فَتْحَة)",
        "nameArabic": "فتحة",
        "hebrewSound": "תנועת פַּתַח / A קצרה",
        "soundDescription": "צליל: תנועת A קצרה ופתוחה (כמו פתח בעברית - \"אַה\")",
        "positionDescription": "מיקום: קו אלכסוני קצר הנכתב מעל האות",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#10B981;stroke-width:7;stroke-linecap:round;}.letter-base{fill:none;stroke:#cbd5e1;stroke-width:5;stroke-dasharray:4,4;}</style><line class=\"letter-base\" x1=\"15\" y1=\"70\" x2=\"85\" y2=\"70\"/><text x=\"50\" y=\"77\" font-size=\"32\" font-family=\"Amiri, serif\" text-anchor=\"middle\" fill=\"#94a3b8\">د</text><path class=\"draw-path\" d=\"M65,30 L40,45\" stroke-dasharray=\"50\" stroke-dashoffset=\"50\"><animate attributeName=\"stroke-dashoffset\" from=\"50\" to=\"0\" dur=\"0.8s\" fill=\"freeze\"/></path></svg>"
        },
        "explanation": "קו אלכסוני קצר הנכתב מעל האות, ומסמן תנועת A קצרה (כמו פתח בעברית). למשל מעל דאל: דַ (دَ).",
        "memoryTip": "פתחה מגיעה מהשורש פ.ת.ח — פותחים את הפה בתנועת A פתוחה למעלה",
        "exampleWord": "دَرَسَ",
        "exampleTranslation": "דַרַסַ (למד)"
      },
      {
        "id": "kasra",
        "char": "ـِ",
        "name": "כַּסְרָה (كَسْرَة)",
        "nameArabic": "كسرة",
        "hebrewSound": "תנועת חִירִיק / I קצרה",
        "soundDescription": "צליל: תנועת I קצרה וחדה (כמו חיריק בעברית - \"אִי\")",
        "positionDescription": "מיקום: קו אלכסוני קצר הנכתב מתחת לאות ",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#10B981;stroke-width:7;stroke-linecap:round;}.letter-base{fill:none;stroke:#cbd5e1;stroke-width:5;stroke-dasharray:4,4;}</style><line class=\"letter-base\" x1=\"15\" y1=\"45\" x2=\"85\" y2=\"45\"/><text x=\"50\" y=\"52\" font-size=\"32\" font-family=\"Amiri, serif\" text-anchor=\"middle\" fill=\"#94a3b8\">د</text><path class=\"draw-path\" d=\"M65,70 L40,85\" stroke-dasharray=\"50\" stroke-dashoffset=\"50\"><animate attributeName=\"stroke-dashoffset\" from=\"50\" to=\"0\" dur=\"0.8s\" fill=\"freeze\"/></path></svg>"
        },
        "explanation": "קו אלכסוני קצר הנכתב מתחת לאות, ומסמן תנועת I קצרה (כמו חיריק בעברית). למשל מתחת לדאל: דִ (دِ).",
        "memoryTip": "כסרה מלשון \"נשברה\" (כַּסַרַ) — נפלה למטה מתחת לקו האות אל הרצפה",
        "exampleWord": "بِنْت",
        "exampleTranslation": "בִּנְת (ילדה / בת)"
      },
      {
        "id": "damma",
        "char": "ـُ",
        "name": "דַֿמָּה (ضَمَّة)",
        "nameArabic": "ضمة",
        "hebrewSound": "תנועת קֻבּוּץ / U קצרה",
        "soundDescription": "צליל: תנועת U קצרה ומעוגלת (כמו קובוץ בעברית - \"אוּ\")",
        "positionDescription": "מיקום: צורת האות ואו (و) קטנטנה מעל האות ",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#10B981;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.letter-base{fill:none;stroke:#cbd5e1;stroke-width:5;stroke-dasharray:4,4;}</style><line class=\"letter-base\" x1=\"15\" y1=\"70\" x2=\"85\" y2=\"70\"/><text x=\"50\" y=\"77\" font-size=\"32\" font-family=\"Amiri, serif\" text-anchor=\"middle\" fill=\"#94a3b8\">د</text><path class=\"draw-path\" d=\"M58,32 C58,26 50,26 50,32 C50,38 58,38 58,32 L52,48\" stroke-dasharray=\"60\" stroke-dashoffset=\"60\"><animate attributeName=\"stroke-dashoffset\" from=\"60\" to=\"0\" dur=\"1s\" fill=\"freeze\"/></path></svg>"
        },
        "explanation": "נראית כמו ואו זעירה מעל האות, ומסמנת תנועת U קצרה. למשל מעל דאל: דוּ (دُ).",
        "memoryTip": "דמה מלשון איסוף — מעגלים את השפתיים בצורת ואו קטנה!",
        "exampleWord": "أُمّ",
        "exampleTranslation": "אֻם (אם / אמא)"
      },
      {
        "id": "sukun",
        "char": "ـْ",
        "name": "סֻכּוּן (سُكُون)",
        "nameArabic": "سكون",
        "hebrewSound": "תנועת -e (אֶ) / היעדר תנועה ושווָא נח",
        "soundDescription": "צליל: -e (אֶ) — היעדר תנועה ועצירה על העיצור (כמו שווא נח)",
        "positionDescription": "מיקום: עיגול קטן ומושלם מעל האות",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#10B981;stroke-width:5;stroke-linecap:round;}.letter-base{fill:none;stroke:#cbd5e1;stroke-width:5;stroke-dasharray:4,4;}</style><line class=\"letter-base\" x1=\"15\" y1=\"70\" x2=\"85\" y2=\"70\"/><text x=\"50\" y=\"77\" font-size=\"32\" font-family=\"Amiri, serif\" text-anchor=\"middle\" fill=\"#94a3b8\">د</text><circle class=\"draw-path\" cx=\"50\" cy=\"35\" r=\"11\" stroke-dasharray=\"80\" stroke-dashoffset=\"80\"><animate attributeName=\"stroke-dashoffset\" from=\"80\" to=\"0\" dur=\"1s\" fill=\"freeze\"/></circle></svg>"
        },
        "explanation": "עיגול קטן מעל האות המעיד על היעדר תנועה וצליל -e (אֶ). למשל: דְ (دْ). נפוץ מאוד בסופי מילים ובעצירות.",
        "memoryTip": "סוּכּוּן מלשון שקט ושלווה (סַכַּנַ) — עוצרים ונחים על האות ללא תנועה (צליל e קצר ועצור).",
        "exampleWord": "بَيْت",
        "exampleTranslation": "בַּיְת (בית)"
      },
      {
        "id": "shadda",
        "char": "ـّ",
        "name": "שַׁדָּה / תַשְׁדִיד (شَدَّة)",
        "nameArabic": "شدة",
        "hebrewSound": "הכפלת האות ודגש חזק",
        "soundDescription": "צליל: הכפלת העיצור והדגשתו (כמו דגש חזק בעברית - שוהים על העיצור לרגע כפול)",
        "positionDescription": "מיקום: נראית כמו האות ש קטנטנה (w) מעל האות",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#10B981;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.letter-base{fill:none;stroke:#cbd5e1;stroke-width:5;stroke-dasharray:4,4;}</style><line class=\"letter-base\" x1=\"15\" y1=\"70\" x2=\"85\" y2=\"70\"/><text x=\"50\" y=\"77\" font-size=\"32\" font-family=\"Amiri, serif\" text-anchor=\"middle\" fill=\"#94a3b8\">د</text><path class=\"draw-path\" d=\"M65,35 C65,45 55,45 55,35 C55,45 45,45 45,35\" stroke-dasharray=\"80\" stroke-dashoffset=\"80\"><animate attributeName=\"stroke-dashoffset\" from=\"80\" to=\"0\" dur=\"1.1s\" fill=\"freeze\"/></path></svg>"
        },
        "explanation": "מעידה על כך שהאות כפולה ומודגשת. במקום לכתוב שתי אותיות, כותבים אות אחת עם שדה מעליה",
        "memoryTip": "נראית כמו ציפור או האות w מעל האות – מכפילה ומחזקת את העיצור (שַׁדַּ = לחזק).",
        "exampleWord": "رَبّ",
        "exampleTranslation": "רַבּ (אדון / ריבון - נהגה rab-ba)"
      }
    ]
  },
  {
    "id": "unit-3-boat-letters",
    "order": 3,
    "title": "יחידה 3: קבוצת ה\"קערות\" (ב, ת, ת', נון, יא / ب-ت-ث-ن-ي)",
    "subtitle": "חמש אותיות אחיות הנבדלות במספר הנקודות ומיקומן",
    "description": "האותיות ب, ت, ث, ن, ي חולקות את מבנה הקערה (ובעיקר בחיבור תחילי ואמצעי שן אחת). הן נבדלות במספר הנקודות ומיקומן מעל או מתחת לאות!",
    "category": "letters",
    "badgeColor": "sky",
    "googleFormUrl": "",
    "googleFormTitle": "משימת סיכום וחזרה: אותיות הקערות (ב, ת, ת', נון, יא)",
    "letters": [
      {
        "id": "ba",
        "char": "ب",
        "name": "בא",
        "nameArabic": "باء",
        "hebrewSound": "מקבילה לאות ב דגושה (B)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"10\" y1=\"70\" x2=\"90\" y2=\"70\"/><path class=\"draw-path\" d=\"M75,55 C75,70 25,70 25,55\" stroke-dasharray=\"100\" stroke-dashoffset=\"100\"><animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1.3s\" fill=\"freeze\"/></path><circle cx=\"50\" cy=\"88\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.3s\" dur=\"0.3s\" fill=\"freeze\"/></circle></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"10\" y1=\"60\" x2=\"90\" y2=\"60\"/><path class=\"draw-path\" d=\"M70,40 L70,55 Q70,60 65,60 L40,60\" stroke-dasharray=\"70\" stroke-dashoffset=\"70\"><animate attributeName=\"stroke-dashoffset\" from=\"70\" to=\"0\" dur=\"1s\" fill=\"freeze\"/></path><circle cx=\"60\" cy=\"80\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1s\" dur=\"0.3s\" fill=\"freeze\"/></circle></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"60\" x2=\"95\" y2=\"60\"/><path class=\"draw-path\" d=\"M90,60 L65,60 Q60,60 60,55 L60,40 L60,55 Q60,60 55,60 L35,60\" stroke-dasharray=\"100\" stroke-dashoffset=\"100\"><animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1.8s\" fill=\"freeze\"/></path><circle cx=\"60\" cy=\"75\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.8s\" dur=\"0.3s\" fill=\"freeze\"/></circle></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"70\" x2=\"95\" y2=\"70\"/><path class=\"draw-path\" d=\"M90,70 L75,70 L75,55 C75,70 25,70 25,55\" stroke-dasharray=\"120\" stroke-dashoffset=\"120\"><animate attributeName=\"stroke-dashoffset\" from=\"120\" to=\"0\" dur=\"1.5s\" fill=\"freeze\"/></path><circle cx=\"50\" cy=\"88\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.5s\" dur=\"0.3s\" fill=\"freeze\"/></circle></svg>"
        },
        "explanation": "קשת שטוחה עם נקודה אחת מתחת — כמו בור מתחת לקערה! דוגמה: بَيْت (בית)",
        "memoryTip": "נקודה אחת בודדת בַּתַּחְתִּית = בא (בור מתחת לסירה).",
        "exampleWord": "بَيْت",
        "exampleTranslation": "בַּיְת (בית)"
      },
      {
        "id": "ta",
        "char": "ت",
        "name": "תא",
        "nameArabic": "تاء",
        "hebrewSound": "מקבילה לאות ת (T)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"10\" y1=\"70\" x2=\"90\" y2=\"70\"/><path class=\"draw-path\" d=\"M80,50 C80,75 20,75 20,50\" stroke-dasharray=\"150\" stroke-dashoffset=\"150\"><animate attributeName=\"stroke-dashoffset\" from=\"150\" to=\"0\" dur=\"1.5s\" fill=\"freeze\"/></path><circle cx=\"43\" cy=\"45\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.5s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"57\" cy=\"45\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.7s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"10\" y1=\"65\" x2=\"90\" y2=\"65\"/><path class=\"draw-path\" d=\"M65,40 L65,65 L25,65\" stroke-dasharray=\"75\" stroke-dashoffset=\"75\"><animate attributeName=\"stroke-dashoffset\" from=\"75\" to=\"0\" dur=\"1s\" fill=\"freeze\"/></path><circle cx=\"58\" cy=\"30\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"72\" cy=\"30\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.2s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"70\" x2=\"95\" y2=\"70\"/><path class=\"draw-path\" d=\"M90,70 L65,70 Q60,70 60,65 L60,50 L60,65 Q60,70 55,70 L35,70\" stroke-dasharray=\"100\" stroke-dashoffset=\"100\"><animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1.8s\" fill=\"freeze\"/></path><circle cx=\"53\" cy=\"40\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.8s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"67\" cy=\"40\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"2s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"70\" x2=\"95\" y2=\"70\"/><path class=\"draw-path\" d=\"M90,70 L75,70 L75,55 C75,70 25,70 25,55\" stroke-dasharray=\"120\" stroke-dashoffset=\"120\"><animate attributeName=\"stroke-dashoffset\" from=\"120\" to=\"0\" dur=\"1.5s\" fill=\"freeze\"/></path><circle cx=\"43\" cy=\"45\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.5s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"57\" cy=\"45\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.7s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>"
        },
        "explanation": "כמו בא אבל עם תקרה מעל הקערה — שתי נקודות! בכתב יד שתי הנקודות מתחברות לקו קצר\nדוגמה: بَيْت (בית)",
        "memoryTip": "תא= כמו בא אבל עם תקרה מעל הקערה",
        "exampleWord": "بَيْت",
        "exampleTranslation": "בַּיְת (בית)"
      },
      {
        "id": "tha",
        "char": "ث",
        "name": "ת'א",
        "nameArabic": "ثاء",
        "hebrewSound": "מקבילה ל-ת' רפה (th כמו three)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"10\" y1=\"70\" x2=\"90\" y2=\"70\"/><path class=\"draw-path\" d=\"M80,55 C80,80 20,80 20,55\" stroke-dasharray=\"150\" stroke-dashoffset=\"150\"><animate attributeName=\"stroke-dashoffset\" from=\"150\" to=\"0\" dur=\"1.5s\" fill=\"freeze\"/></path><circle cx=\"50\" cy=\"40\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.5s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"43\" cy=\"50\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.7s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"57\" cy=\"50\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.9s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"10\" y1=\"70\" x2=\"90\" y2=\"70\"/><path class=\"draw-path\" d=\"M70,50 L70,65 Q70,70 65,70 L45,70\" stroke-dasharray=\"60\" stroke-dashoffset=\"60\"><animate attributeName=\"stroke-dashoffset\" from=\"60\" to=\"0\" dur=\"1s\" fill=\"freeze\"/></path><circle cx=\"70\" cy=\"30\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"63\" cy=\"40\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.2s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"77\" cy=\"40\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.4s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"70\" x2=\"95\" y2=\"70\"/><path class=\"draw-path\" d=\"M90,70 L65,70 Q60,70 60,65 L60,50 L60,65 Q60,70 55,70 L35,70\" stroke-dasharray=\"100\" stroke-dashoffset=\"100\"><animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1.8s\" fill=\"freeze\"/></path><circle cx=\"60\" cy=\"27\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.8s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"53\" cy=\"37\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"2s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"67\" cy=\"37\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"2.2s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"70\" x2=\"95\" y2=\"70\"/><path class=\"draw-path\" d=\"M90,70 L75,70 L75,55 C75,70 25,70 25,55\" stroke-dasharray=\"120\" stroke-dashoffset=\"120\"><animate attributeName=\"stroke-dashoffset\" from=\"120\" to=\"0\" dur=\"1.5s\" fill=\"freeze\"/></path><circle cx=\"50\" cy=\"40\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.5s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"43\" cy=\"50\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.7s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"57\" cy=\"50\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.9s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>"
        },
        "explanation": "ת'א — קערה עם שלוש נקודות (משולש). נהגית כמו th באנגלית במילה think. \nבכתב יד 3 הנקודות מתחברות לv הפוך.\nדוגמה: ثَوْب (בגד)",
        "memoryTip": "שלוש נקודות (משולש) מעל הקערה = ת'א (Three = שלוש נקודות!).",
        "exampleWord": "ثَوْب",
        "exampleTranslation": "תַ'וְבּ (בגד / שמלה)"
      },
      {
        "id": "nun",
        "char": "ن",
        "name": "נון",
        "nameArabic": "نون",
        "hebrewSound": "מקבילה לאות נ (N)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"55\" x2=\"95\" y2=\"55\"/><path class=\"draw-path\" d=\"M75,50 C75,80 25,80 25,50\" stroke-dasharray=\"120\" stroke-dashoffset=\"120\"><animate attributeName=\"stroke-dashoffset\" from=\"120\" to=\"0\" dur=\"1.4s\" fill=\"freeze\"/></path><circle cx=\"50\" cy=\"45\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.4s\" dur=\"0.3s\" fill=\"freeze\"/></circle></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"65\" x2=\"95\" y2=\"65\"/><path class=\"draw-path\" d=\"M70,45 L70,65 L30,65\" stroke-dasharray=\"70\" stroke-dashoffset=\"70\"><animate attributeName=\"stroke-dashoffset\" from=\"70\" to=\"0\" dur=\"1s\" fill=\"freeze\"/></path><circle cx=\"70\" cy=\"30\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1s\" dur=\"0.3s\" fill=\"freeze\"/></circle></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"65\" x2=\"95\" y2=\"65\"/><path class=\"draw-path\" d=\"M90,65 L60,65 L60,45 L60,65 L30,65\" stroke-dasharray=\"90\" stroke-dashoffset=\"90\"><animate attributeName=\"stroke-dashoffset\" from=\"90\" to=\"0\" dur=\"1.2s\" fill=\"freeze\"/></path><circle cx=\"60\" cy=\"30\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.2s\" dur=\"0.3s\" fill=\"freeze\"/></circle></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#5B4FCF;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"55\" x2=\"95\" y2=\"55\"/><path class=\"draw-path\" d=\"M90,55 L75,55 C75,80 25,80 25,50\" stroke-dasharray=\"140\" stroke-dashoffset=\"140\"><animate attributeName=\"stroke-dashoffset\" from=\"140\" to=\"0\" dur=\"1.4s\" fill=\"freeze\"/></path><circle cx=\"50\" cy=\"45\" r=\"3.5\" fill=\"#5B4FCF\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.4s\" dur=\"0.3s\" fill=\"freeze\"/></circle></svg>"
        },
        "explanation": "נון — קערה עמוקה שיורדת מתחת לשורה עם נקודה אחת במרכזה. בתחילת מילה שן אחת עם נקודה מעל. דוגמה: نَهْر (נהר)",
        "memoryTip": "נון = נורה מעל הקערה",
        "exampleWord": "نَهْر",
        "exampleTranslation": "נַהְר (נהר)"
      },
      {
        "id": "ya",
        "char": "ي",
        "name": "יא",
        "nameArabic": "ياء",
        "hebrewSound": "מקבילה לאות י עיצורית ותנועת אי ארוכה",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"55\" x2=\"95\" y2=\"55\"/><path class=\"draw-path\" d=\"M70,40 C55,40 55,50 65,55 C65,75 25,75 25,55\" stroke-dasharray=\"130\" stroke-dashoffset=\"130\"><animate attributeName=\"stroke-dashoffset\" from=\"130\" to=\"0\" dur=\"1.4s\" fill=\"freeze\"/></path><circle cx=\"45\" cy=\"88\" r=\"3.5\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.4s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"55\" cy=\"88\" r=\"3.5\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.6s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"65\" x2=\"95\" y2=\"65\"/><path class=\"draw-path\" d=\"M70,45 L70,65 L30,65\" stroke-dasharray=\"70\" stroke-dashoffset=\"70\"><animate attributeName=\"stroke-dashoffset\" from=\"70\" to=\"0\" dur=\"1s\" fill=\"freeze\"/></path><circle cx=\"50\" cy=\"80\" r=\"3.5\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"60\" cy=\"80\" r=\"3.5\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.2s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"65\" x2=\"95\" y2=\"65\"/><path class=\"draw-path\" d=\"M90,65 L60,65 L60,45 L60,65 L30,65\" stroke-dasharray=\"90\" stroke-dashoffset=\"90\"><animate attributeName=\"stroke-dashoffset\" from=\"90\" to=\"0\" dur=\"1.2s\" fill=\"freeze\"/></path><circle cx=\"55\" cy=\"80\" r=\"3.5\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.2s\" dur=\"0.2s\" fill=\"freeze\"/></circle><circle cx=\"65\" cy=\"80\" r=\"3.5\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.4s\" dur=\"0.2s\" fill=\"freeze\"/></circle></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 70 120 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}.point{fill:#2c3e50;opacity:0;}</style><line class=\"baseline\" x1=\"0\" y1=\"110\" x2=\"110\" y2=\"110\"/><path class=\"draw-path\" d=\"M110,110 L85,110\" stroke-dasharray=\"25\" stroke-dashoffset=\"25\"><animate attributeName=\"stroke-dashoffset\" from=\"25\" to=\"0\" dur=\"0.4s\" begin=\"0s\" fill=\"freeze\"/></path><path class=\"draw-path\" d=\"M85,110 C85,135 65,145 45,145 C20,145 5,130 5,110 C5,95 12,90 20,88\" stroke-dasharray=\"150\" stroke-dashoffset=\"150\"><animate attributeName=\"stroke-dashoffset\" from=\"150\" to=\"0\" begin=\"0.4s\" dur=\"1s\" fill=\"freeze\"/></path><circle class=\"point\" cx=\"42\" cy=\"155\" r=\"3.5\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" dur=\"0.1s\" begin=\"1.4s\" fill=\"freeze\"/></circle><circle class=\"point\" cx=\"54\" cy=\"155\" r=\"3.5\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" dur=\"0.1s\" begin=\"1.4s\" fill=\"freeze\"/></circle></svg>"
        },
        "explanation": "יא — בצורתה הבודדת נראית כמו ברווז השט על המים עם שתי נקודות מתחת. בתחילת מילה דומה לאותיות הקערות אך עם שתי נקודות למטה\nבכתב יד שתי הנקודות מתחברות לקו קטן\nדוגמה: يَد (יד)",
        "memoryTip": "יא = ים מתחת לאות",
        "exampleWord": "يَد",
        "exampleTranslation": "יַד (יד)"
      }
    ]
  },
  {
    "id": "unit-4-jim-ha-kha",
    "order": 4,
    "title": "יחידה 4: קבוצת ה\"ג'ימיות\" (ג'ים, חא, ח'א / ج-ح-خ)",
    "subtitle": "שלוש אותיות אחיות בעלות ראש גלי ובטן עגולה מתחת לשורה",
    "description": "האותיות ج, ح, خ חולקות מבנה גוף זהה: ראש גלי שיושב מעל הקו, ובטן עמוקה שצוללת מתחת לשורה כשהן בודדות או בסוף מילה. הן נבדלות בנקודות: ג'ים בבטן, חא חלקה בלי נקודה, וח'א עם נקודה מעל הראש!",
    "category": "letters",
    "badgeColor": "amber",
    "googleFormUrl": "",
    "googleFormTitle": "משימת סיכום וחזרה: אותיות ג'ים, חא, ח'א",
    "letters": [
      {
        "id": "jim",
        "char": "ج",
        "name": "ג'ים",
        "nameArabic": "جيم",
        "hebrewSound": "מקבילה לאות ג' (J / כמו ג'ינס)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 160\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }</style><line class=\"baseline\" x1=\"5\" y1=\"90\" x2=\"95\" y2=\"90\" /><path class=\"draw-path\" d=\"M45,72 L75,72 C85,72 85,85 75,95 C60,110 40,115 40,130 C40,145 60,150 80,140\" stroke-dasharray=\"180\" stroke-dashoffset=\"180\"><animate attributeName=\"stroke-dashoffset\" from=\"180\" to=\"0\" dur=\"2s\" fill=\"freeze\" /></path><path class=\"draw-path\" d=\"M70,125 L70.1,125\" stroke-dasharray=\"0, 10\" opacity=\"0\"><animate attributeName=\"opacity\" to=\"1\" begin=\"2s\" dur=\"0.01s\" fill=\"freeze\" /><animate attributeName=\"stroke-dasharray\" from=\"0, 10\" to=\"10, 0\" begin=\"2s\" dur=\"0.2s\" fill=\"freeze\" /></path></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 140\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }.dot { fill: #2c3e50; opacity: 0; }</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" /><path class=\"draw-path\" d=\"M40,103 L55,73 L70,103 L40,103 L10,103\" stroke-dasharray=\"160\" stroke-dashoffset=\"160\"><animate attributeName=\"stroke-dashoffset\" from=\"160\" to=\"0\" dur=\"1.2s\" fill=\"freeze\" /></path><circle class=\"dot\" cx=\"55\" cy=\"125\" r=\"4\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.2s\" dur=\"0.3s\" fill=\"freeze\" /></circle></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 140\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }.dot { fill: #2c3e50; opacity: 0; }</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" /><path class=\"draw-path\" d=\"M80,75 L30,75 L70,103 L10,103\" stroke-dasharray=\"200\" stroke-dashoffset=\"200\"><animate attributeName=\"stroke-dashoffset\" from=\"200\" to=\"0\" dur=\"1.5s\" fill=\"freeze\" /></path><circle class=\"dot\" cx=\"40\" cy=\"125\" r=\"4\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.5s\" dur=\"0.3s\" fill=\"freeze\" /></circle></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 230\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }.dot { fill: #2c3e50; opacity: 0; }</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" /><path class=\"draw-path\" d=\"M85,65 L30,85 L70,100 C50,100 25,120 25,150 C25,180 60,200 80,180 C95,165 90,140 75,130\" stroke-dasharray=\"350\" stroke-dashoffset=\"350\"><animate attributeName=\"stroke-dashoffset\" from=\"350\" to=\"0\" dur=\"2s\" fill=\"freeze\" /></path><circle class=\"dot\" cx=\"55\" cy=\"145\" r=\"4\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"2s\" dur=\"0.3s\" fill=\"freeze\" /></circle></svg>"
        },
        "explanation": "ג'ים — גל עליון עם בטן עגולה ובתוכה נקודה אחת (או מתחתיה בחיבור). דוגמה: جَمَل (גמל)",
        "memoryTip": "כמו חא רק עם נקודה ",
        "exampleWord": "جَمَل",
        "exampleTranslation": "גַ'מַל (גמל)"
      },
      {
        "id": "ha",
        "char": "ح",
        "name": "חא",
        "nameArabic": "حاء",
        "hebrewSound": "מקבילה לאות ח גרונית צרודה (H עמוקה)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 160\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"90\" x2=\"95\" y2=\"90\"/><path class=\"draw-path\" d=\"M45,72 L75,72 C85,72 85,85 75,95 C60,110 40,115 40,130 C40,145 60,150 80,140\" stroke-dasharray=\"180\" stroke-dashoffset=\"180\"><animate attributeName=\"stroke-dashoffset\" from=\"180\" to=\"0\" dur=\"2s\" fill=\"freeze\"/></path></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 130\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\"/><path class=\"draw-path\" d=\"M40,103 L55,73 L70,103 L40,103 L10,103\" stroke-dasharray=\"160\" stroke-dashoffset=\"160\"><animate attributeName=\"stroke-dashoffset\" from=\"160\" to=\"0\" dur=\"1.2s\" fill=\"freeze\"/></path></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 130\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\"/><path class=\"draw-path\" d=\"M80,75 L30,75 L70,103 L10,103\" stroke-dasharray=\"200\" stroke-dashoffset=\"200\"><animate attributeName=\"stroke-dashoffset\" from=\"200\" to=\"0\" dur=\"1.5s\" fill=\"freeze\"/></path></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 230\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\"/><path class=\"draw-path\" d=\"M85,65 L30,85 L70,100 C50,100 25,120 25,150 C25,180 60,200 80,180 C95,165 90,140 75,130\" stroke-dasharray=\"350\" stroke-dashoffset=\"350\"><animate attributeName=\"stroke-dashoffset\" from=\"350\" to=\"0\" dur=\"2.5s\" fill=\"freeze\"/></path></svg>"
        },
        "explanation": "חא — בדיוק כמו ג'ים, אך חלקה לחלוטין ללא שום נקודה.  צליל גרוני עמוק. דוגמה: حُبّ (אהבה)",
        "memoryTip": "חא חלקה ונקייה – אין עליה שום נקודה.",
        "exampleWord": "حُبّ",
        "exampleTranslation": "חֻבּ (אהבה)"
      },
      {
        "id": "kha",
        "char": "خ",
        "name": "ח'א",
        "nameArabic": "خاء",
        "hebrewSound": " Kh / ח מחוספסת",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 160\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }</style><line class=\"baseline\" x1=\"5\" y1=\"90\" x2=\"95\" y2=\"90\" /><path class=\"draw-path\" d=\"M45,72 L75,72 C85,72 85,85 75,95 C60,110 40,115 40,130 C40,145 60,150 80,140\" stroke-dasharray=\"180\" stroke-dashoffset=\"180\"><animate attributeName=\"stroke-dashoffset\" from=\"180\" to=\"0\" dur=\"2s\" fill=\"freeze\" /></path><path class=\"draw-path\" d=\"M60,50 L60.1,50\" stroke-dasharray=\"0, 10\" opacity=\"0\"><animate attributeName=\"opacity\" to=\"1\" begin=\"2s\" dur=\"0.01s\" fill=\"freeze\" /><animate attributeName=\"stroke-dasharray\" from=\"0, 10\" to=\"10, 0\" begin=\"2s\" dur=\"0.2s\" fill=\"freeze\" /></path></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 130\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }.dot { fill: #2c3e50; opacity: 0; }</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" /><path class=\"draw-path\" d=\"M40,103 L55,73 L70,103 L40,103 L10,103\" stroke-dasharray=\"160\" stroke-dashoffset=\"160\"><animate attributeName=\"stroke-dashoffset\" from=\"160\" to=\"0\" dur=\"1.2s\" fill=\"freeze\" /></path><circle class=\"dot\" cx=\"55\" cy=\"55\" r=\"4\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.2s\" dur=\"0.3s\" fill=\"freeze\" /></circle></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 130\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }.dot { fill: #2c3e50; opacity: 0; }</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" /><path class=\"draw-path\" d=\"M80,75 L30,75 L70,103 L10,103\" stroke-dasharray=\"200\" stroke-dashoffset=\"200\"><animate attributeName=\"stroke-dashoffset\" from=\"200\" to=\"0\" dur=\"1.5s\" fill=\"freeze\" /></path><circle class=\"dot\" cx=\"55\" cy=\"55\" r=\"4\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.5s\" dur=\"0.3s\" fill=\"freeze\" /></circle></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 230\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }.dot { fill: #2c3e50; opacity: 0; }</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" /><path class=\"draw-path\" d=\"M85,65 L30,85 L70,100 C50,100 25,120 25,150 C25,180 60,200 80,180 C95,165 90,140 75,130\" stroke-dasharray=\"350\" stroke-dashoffset=\"350\"><animate attributeName=\"stroke-dashoffset\" from=\"350\" to=\"0\" dur=\"2s\" fill=\"freeze\" /></path><circle class=\"dot\" cx=\"60\" cy=\"45\" r=\"4\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"2s\" dur=\"0.3s\" fill=\"freeze\" /></circle></svg>"
        },
        "explanation": "ח'א — בדיוק כמו ג'ים וחא, אך עם נקודה אחת מעל הראש! צליל כף רפה גרוני. דוגמה: خُبْز (לחם)",
        "memoryTip": "הנקודה עלתה לראש – ח'א עם כובע של נקודה!",
        "exampleWord": "خُبْز",
        "exampleTranslation": "חֻבְּז (לחם)"
      }
    ]
  },
  {
    "id": "unit-5-sin-shin",
    "order": 5,
    "title": "יחידה 5: קבוצת השיניים (סין ושין / س-ש)",
    "subtitle": "אותיות בעלות שלוש שיניים קטנות וקערה עמוקה",
    "description": "האותיות س ו-ش מורכבות משלוש \"שיניים\" קטנות הצמודות זו לזו. סין חלקה ללא נקודות (ס), ושין נושאת מעליה כתר של שלוש נקודות (ש).",
    "category": "letters",
    "badgeColor": "teal",
    "googleFormUrl": "",
    "googleFormTitle": "משימת סיכום וחזרה: אותיות סין ושין",
    "letters": [
      {
        "id": "sin",
        "char": "س",
        "name": "סין",
        "nameArabic": "سين",
        "hebrewSound": "מקבילה לאות ס (S)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 130\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }</style><line class=\"baseline\" x1=\"5\" y1=\"90\" x2=\"95\" y2=\"90\" /><path class=\"draw-path\" d=\"M85,90 L40,90 C40,120 10,120 10,95\" stroke-dasharray=\"115\" stroke-dashoffset=\"115\"><animate attributeName=\"stroke-dashoffset\" from=\"115\" to=\"0\" dur=\"1.4s\" fill=\"freeze\" /></path></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 110\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }</style><line class=\"baseline\" x1=\"5\" y1=\"90\" x2=\"95\" y2=\"90\" /><path class=\"draw-path\" d=\"M90,90 L10,90\" stroke-dasharray=\"80\" stroke-dashoffset=\"80\"><animate attributeName=\"stroke-dashoffset\" from=\"80\" to=\"0\" dur=\"1.2s\" fill=\"freeze\" /></path></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 110\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }</style><line class=\"baseline\" x1=\"5\" y1=\"90\" x2=\"95\" y2=\"90\" /><path class=\"draw-path\" d=\"M90,90 L10,90\" stroke-dasharray=\"80\" stroke-dashoffset=\"80\"><animate attributeName=\"stroke-dashoffset\" from=\"80\" to=\"0\" dur=\"1.2s\" fill=\"freeze\" /></path></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 130\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }</style><line class=\"baseline\" x1=\"5\" y1=\"90\" x2=\"95\" y2=\"90\" /><path class=\"draw-path\" d=\"M85,90 L40,90 C40,120 10,120 10,95\" stroke-dasharray=\"115\" stroke-dashoffset=\"115\"><animate attributeName=\"stroke-dashoffset\" from=\"115\" to=\"0\" dur=\"1.4s\" fill=\"freeze\" /></path></svg>"
        },
        "explanation": "סין — שלוש שיניים חדות שיושבות על הקו ובסופן קערה עמוקה. \nבכתב יד השיניים הופכות לקו ישר.\nדוגמה: سَبَب (סיבה)",
        "memoryTip": "",
        "exampleWord": "سَبَب",
        "exampleTranslation": "סַבַּבּ (סיבה)"
      },
      {
        "id": "shin",
        "char": "ش",
        "name": "שין",
        "nameArabic": "شين",
        "hebrewSound": "מקבילה לאות שׁ ימנית (Sh)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 130\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }</style><line class=\"baseline\" x1=\"5\" y1=\"90\" x2=\"95\" y2=\"90\" /><path class=\"draw-path\" d=\"M85,90 L40,90 C40,120 10,120 10,95\" stroke-dasharray=\"115\" stroke-dashoffset=\"115\"><animate attributeName=\"stroke-dashoffset\" from=\"115\" to=\"0\" dur=\"1.4s\" fill=\"freeze\" /></path><path class=\"draw-path\" d=\"M60,79 L60.1,79\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.4s\" dur=\"0.15s\" fill=\"freeze\" /></path><path class=\"draw-path\" d=\"M50,79 L50.1,79\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.55s\" dur=\"0.15s\" fill=\"freeze\" /></path><path class=\"draw-path\" d=\"M55,68 L55.1,68\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.7s\" dur=\"0.15s\" fill=\"freeze\" /></path></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 110\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }</style><line class=\"baseline\" x1=\"5\" y1=\"90\" x2=\"95\" y2=\"90\" /><path class=\"draw-path\" d=\"M90,90 L10,90\" stroke-dasharray=\"80\" stroke-dashoffset=\"80\"><animate attributeName=\"stroke-dashoffset\" from=\"80\" to=\"0\" dur=\"1.2s\" fill=\"freeze\" /></path><path class=\"draw-path\" d=\"M55,79 L55.1,79\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.2s\" dur=\"0.15s\" fill=\"freeze\" /></path><path class=\"draw-path\" d=\"M45,79 L45.1,79\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.35s\" dur=\"0.15s\" fill=\"freeze\" /></path><path class=\"draw-path\" d=\"M50,68 L50.1,68\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.5s\" dur=\"0.15s\" fill=\"freeze\" /></path></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 110\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }</style><line class=\"baseline\" x1=\"5\" y1=\"90\" x2=\"95\" y2=\"90\" /><path class=\"draw-path\" d=\"M90,90 L10,90\" stroke-dasharray=\"80\" stroke-dashoffset=\"80\"><animate attributeName=\"stroke-dashoffset\" from=\"80\" to=\"0\" dur=\"1.2s\" fill=\"freeze\" /></path><path class=\"draw-path\" d=\"M55,79 L55.1,79\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.2s\" dur=\"0.15s\" fill=\"freeze\" /></path><path class=\"draw-path\" d=\"M45,79 L45.1,79\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.35s\" dur=\"0.15s\" fill=\"freeze\" /></path><path class=\"draw-path\" d=\"M50,68 L50.1,68\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.5s\" dur=\"0.15s\" fill=\"freeze\" /></path></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 130\"><style>.draw-path { fill: none; stroke: #2c3e50; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }</style><line class=\"baseline\" x1=\"5\" y1=\"90\" x2=\"95\" y2=\"90\" /><path class=\"draw-path\" d=\"M85,90 L40,90 C40,120 10,120 10,95\" stroke-dasharray=\"115\" stroke-dashoffset=\"115\"><animate attributeName=\"stroke-dashoffset\" from=\"115\" to=\"0\" dur=\"1.4s\" fill=\"freeze\" /></path><path class=\"draw-path\" d=\"M60,79 L60.1,79\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.4s\" dur=\"0.15s\" fill=\"freeze\" /></path><path class=\"draw-path\" d=\"M50,79 L50.1,79\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.55s\" dur=\"0.15s\" fill=\"freeze\" /></path><path class=\"draw-path\" d=\"M55,68 L55.1,68\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.7s\" dur=\"0.15s\" fill=\"freeze\" /></path></svg>"
        },
        "explanation": "שין — בדיוק כמו סין, עם שלוש נקודות מעל השיניים (כתר משולש). \nבכתב יד השיניים הופכות לקו ישר ושלוש הנקודות מתחברות לv הפוך. \nדוגמה: شَمْس (שמש)",
        "memoryTip": "סין עם משולש מעל",
        "exampleWord": "شَمْس",
        "exampleTranslation": "שַׁמְס (שמש)"
      }
    ]
  },
  {
    "id": "unit-6-sad-dad",
    "order": 6,
    "title": "יחידה 6: אותיות צאד ודאד (צ'אד) (ص-ض)",
    "subtitle": "אותיות נחציות בעלות לולאה עגולה ושן קטנה",
    "description": "האותיות ص ו-ض הן אותיות \"נחציות\" (כבדות ועמוקות). הן מתחילות בלולאה עגולה שיושבת על הקו, שן קטנה, וקערה צוללת מתחת לשורה.",
    "category": "letters",
    "badgeColor": "rose",
    "googleFormUrl": "",
    "googleFormTitle": "משימת סיכום וחזרה: אותיות צאד ודאד",
    "letters": [
      {
        "id": "sad",
        "char": "ص",
        "name": "צאד",
        "nameArabic": "صاد",
        "hebrewSound": "מקבילה לאות צ נחצית עמוקה (S מודגשת)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 50 120 100\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"0\" y1=\"110\" x2=\"110\" y2=\"110\" />\n\n<path class=\"draw-path\"\nd=\"M40,100\nC 40,85 75,80 85,95\nC 90,105 85,112 65,110\nC 50,108 40,105 40,100\"\nstroke-dasharray=\"140\"\nstroke-dashoffset=\"140\">\n<animate attributeName=\"stroke-dashoffset\" from=\"140\" to=\"0\" dur=\"1s\" begin=\"0s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\"\nd=\"M39,90\nC 39,125 14,125 9,110\nC 7,100 11,95 17,92\"\nstroke-dasharray=\"100\"\nstroke-dashoffset=\"100\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"100\"\nto=\"0\"\nbegin=\"1s\"\ndur=\"0.8s\"\nfill=\"freeze\" />\n</path>\n</svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 50 120 100\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"0\" y1=\"110\" x2=\"110\" y2=\"110\" />\n\n<path class=\"draw-path\"\nd=\"M40,100\nC 40,85 75,80 85,95\nC 90,105 85,112 65,110\nC 50,108 40,105 40,100\"\nstroke-dasharray=\"140\"\nstroke-dashoffset=\"140\">\n<animate attributeName=\"stroke-dashoffset\" from=\"140\" to=\"0\" dur=\"1s\" begin=\"0s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\"\nd=\"M39,90\nC 39,110 35,110 15,110\"\nstroke-dasharray=\"45\"\nstroke-dashoffset=\"45\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"45\"\nto=\"0\"\nbegin=\"1s\"\ndur=\"0.5s\"\nfill=\"freeze\" />\n</path>\n</svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 50 140 100\">\n<style>\n.draw-path { fill: none; stroke: #2c3e50; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }\n.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }\n</style>\n<line class=\"baseline\" x1=\"0\" y1=\"110\" x2=\"140\" y2=\"110\" />\n<path class=\"draw-path\" d=\"M115,110 C 100,110 90,110 85,108\" stroke-dasharray=\"35\" stroke-dashoffset=\"35\">\n<animate attributeName=\"stroke-dashoffset\" from=\"35\" to=\"0\" dur=\"0.4s\" begin=\"0s\" fill=\"freeze\" />\n</path>\n<path class=\"draw-path\" d=\"M85,108 C 87,100 85,90 65,92 C 50,94 40,98 40,103 C 40,108 55,112 85,108\" stroke-dasharray=\"160\" stroke-dashoffset=\"160\">\n<animate attributeName=\"stroke-dashoffset\" from=\"160\" to=\"0\" dur=\"1s\" begin=\"0.4s\" fill=\"freeze\" />\n</path>\n<path class=\"draw-path\" d=\"M39,90 C 39,110 35,110 15,110\" stroke-dasharray=\"45\"\nstroke-dashoffset=\"45\">\n<animate attributeName=\"stroke-dashoffset\" from=\"45\" to=\"0\" dur=\"0.5s\" begin=\"1.4s\" fill=\"freeze\" />\n</path>\n</svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 50 120 100\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"0\" y1=\"110\" x2=\"110\" y2=\"110\" />\n\n<path class=\"draw-path\"\nd=\"M95,110 C 90,110 87,110 85,108\"\nstroke-dasharray=\"20\"\nstroke-dashoffset=\"20\">\n<animate attributeName=\"stroke-dashoffset\" from=\"20\" to=\"0\" dur=\"0.3s\" begin=\"0s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\"\nd=\"M85,108\nC 85,95 75,80 40,100\nC 40,105 50,108 65,110\nC 80,111 87,108 85,108\"\nstroke-dasharray=\"160\"\nstroke-dashoffset=\"160\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"160\"\nto=\"0\"\nbegin=\"0.3s\"\ndur=\"1s\"\nfill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\"\nd=\"M39,90\nC 39,125 14,125 9,110\nC 7,100 11,95 17,92\"\nstroke-dasharray=\"100\"\nstroke-dashoffset=\"100\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"100\"\nto=\"0\"\nbegin=\"1.3s\"\ndur=\"0.8s\"\nfill=\"freeze\" />\n</path>\n</svg>"
        },
        "explanation": "צאד — לולאה אליפטית עם שן קטנה וקערה. צליל ס/צ נחצי ועמוק. דוגמה: صَبَاح (בוקר)",
        "memoryTip": "לולאה רחבה שיושבת על הקו ומסתיימת בשן קטנה.",
        "exampleWord": "صَبَاح",
        "exampleTranslation": "סַבַּאח (בוקר)"
      },
      {
        "id": "dad",
        "char": "ض",
        "name": "דאד (צ'אד)",
        "nameArabic": "ضاد",
        "hebrewSound": "מקבילה לאות ד נחצית עמוקה (D כבדה)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 50 120 100\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n.point {\nfill: #2c3e50;\nopacity: 0;\n}\n</style>\n\n<line class=\"baseline\" x1=\"0\" y1=\"110\" x2=\"110\" y2=\"110\" />\n\n<path class=\"draw-path\"\nd=\"M40,100\nC 40,85 75,80 85,95\nC 90,105 85,112 65,110\nC 50,108 40,105 40,100\"\nstroke-dasharray=\"140\"\nstroke-dashoffset=\"140\">\n<animate attributeName=\"stroke-dashoffset\" from=\"140\" to=\"0\" dur=\"1s\"\nbegin=\"0s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\"\nd=\"M39,90\nC 39,125 14,125 9,110\nC 7,100 11,95 17,92\"\nstroke-dasharray=\"100\"\nstroke-dashoffset=\"100\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"100\"\nto=\"0\"\nbegin=\"1s\"\ndur=\"0.8s\"\nfill=\"freeze\" />\n</path>\n\n<circle class=\"point\" cx=\"65\" cy=\"60\" r=\"4\">\n<animate attributeName=\"opacity\" from=\"0\" to=\"1\" dur=\"0.1s\" begin=\"1.8s\" fill=\"freeze\" />\n<animate attributeName=\"r\" from=\"0\" to=\"4\" dur=\"0.2s\" begin=\"1.8s\" fill=\"freeze\" />\n</circle>\n</svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 50 120 100\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n.point {\nfill: #2c3e50;\nopacity: 0;\n}\n</style>\n\n<line class=\"baseline\" x1=\"0\" y1=\"110\" x2=\"110\" y2=\"110\" />\n\n<path class=\"draw-path\"\nd=\"M40,100\nC 40,85 75,80 85,95\nC 90,105 85,112 65,110\nC 50,108 40,105 40,100\"\nstroke-dasharray=\"140\"\nstroke-dashoffset=\"140\">\n<animate attributeName=\"stroke-dashoffset\" from=\"140\" to=\"0\" dur=\"1s\"\nbegin=\"0s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\"\nd=\"M39,90\nC 39,110 35,110 15,110\"\nstroke-dasharray=\"45\"\nstroke-dashoffset=\"45\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"45\"\nto=\"0\"\nbegin=\"1s\"\ndur=\"0.5s\"\nfill=\"freeze\" />\n</path>\n\n<circle class=\"point\" cx=\"65\" cy=\"60\" r=\"4\">\n<animate attributeName=\"opacity\" from=\"0\" to=\"1\" dur=\"0.1s\" begin=\"1.5s\" fill=\"freeze\" />\n<animate attributeName=\"r\" from=\"0\" to=\"4\" dur=\"0.2s\" begin=\"1.5s\" fill=\"freeze\" />\n</circle>\n</svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 50 140 100\">\n<style>\n.draw-path { fill: none; stroke: #2c3e50; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }\n.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }\n.point { fill: #2c3e50; opacity: 0; }\n</style>\n<line class=\"baseline\" x1=\"0\" y1=\"110\" x2=\"140\" y2=\"110\" />\n<path class=\"draw-path\" d=\"M115,110 C 100,110 90,110 85,108\" stroke-dasharray=\"35\" stroke-dashoffset=\"35\">\n<animate attributeName=\"stroke-dashoffset\" from=\"35\" to=\"0\" dur=\"0.4s\" begin=\"0s\" fill=\"freeze\" />\n</path>\n<path class=\"draw-path\" d=\"M85,108 C 87,100 85,90 65,92 C 50,94 40,98 40,103 C 40,108 55,112 85,108\" stroke-dasharray=\"160\" stroke-dashoffset=\"160\">\n<animate attributeName=\"stroke-dashoffset\" from=\"160\" to=\"0\" dur=\"1s\" begin=\"0.4s\" fill=\"freeze\" />\n</path>\n<path class=\"draw-path\" d=\"M39,90 C 39,110 35,110 15,110\" stroke-dasharray=\"45\" stroke-dashoffset=\"45\">\n<animate attributeName=\"stroke-dashoffset\" from=\"45\" to=\"0\" dur=\"0.5s\" begin=\"1.4s\" fill=\"freeze\" />\n</path>\n<circle class=\"point\" cx=\"65\" cy=\"60\" r=\"4\">\n<animate attributeName=\"opacity\" from=\"0\" to=\"1\" dur=\"0.1s\" begin=\"1.9s\" fill=\"freeze\" />\n<animate attributeName=\"r\" from=\"0\" to=\"4\" dur=\"0.2s\" begin=\"1.9s\" fill=\"freeze\" />\n</circle>\n</svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 50 120 100\">\n<style>\n.draw-path { fill: none; stroke: #2c3e50; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }\n.baseline { stroke: #d3d3d3; stroke-width: 1; stroke-dasharray: 3, 3; }\n.point { fill: #2c3e50; opacity: 0; }\n</style>\n<line class=\"baseline\" x1=\"0\" y1=\"110\" x2=\"110\" y2=\"110\" />\n<path class=\"draw-path\" d=\"M95,110 C 90,110 87,110 85,108\" stroke-dasharray=\"20\" stroke-dashoffset=\"20\">\n<animate attributeName=\"stroke-dashoffset\" from=\"20\" to=\"0\" dur=\"0.3s\" begin=\"0s\" fill=\"freeze\" />\n</path>\n<path class=\"draw-path\" d=\"M85,108 C 85,95 75,80 40,100 C 40,105 50,108 65,110 C 80,111 87,108 85,108\" stroke-dasharray=\"160\" stroke-dashoffset=\"160\">\n<animate attributeName=\"stroke-dashoffset\" from=\"160\" to=\"0\" dur=\"1s\" begin=\"0.3s\" fill=\"freeze\" />\n</path>\n<path class=\"draw-path\" d=\"M39,90 C 39,125 14,125 9,110 C 7,100 11,95 17,92\" stroke-dasharray=\"100\" stroke-dashoffset=\"100\">\n<animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" begin=\"1.3s\" dur=\"0.8s\" fill=\"freeze\" />\n</path>\n<circle class=\"point\" cx=\"65\" cy=\"60\" r=\"4\">\n<animate attributeName=\"opacity\" from=\"0\" to=\"1\" dur=\"0.1s\" begin=\"2.1s\" fill=\"freeze\" />\n<animate attributeName=\"r\" from=\"0\" to=\"4\" dur=\"0.2s\" begin=\"2.1s\" fill=\"freeze\" />\n</circle>\n</svg>"
        },
        "explanation": "בדיוק כמו צאד עם נקודה אחת מעל\nדוגמה: ضَيْف (אורח)",
        "memoryTip": "כמו צאד עם נקודה מעל",
        "exampleWord": "ضَيْف",
        "exampleTranslation": "דַ'יְף (אורח)"
      }
    ]
  },
  {
    "id": "unit-7-ta-dha",
    "order": 7,
    "title": "יחידה 7: אותיות טא וט'א (ط-ظ)",
    "subtitle": "אותיות נחציות יציבות בעלות אליף זקופה, שאינן יורדות מהשורה",
    "description": "האותיות ط ו-ظ דומות במבנה הלולאה ל-ص אך במקום שן וקערה יורדת, יש להן קו אנכי זקוף (כמו אליף) המחובר אליהן ישירות. הן נשארות מעל קו הבסיס בכל הצורות!",
    "category": "letters",
    "badgeColor": "amber",
    "googleFormUrl": "",
    "googleFormTitle": "משימת סיכום וחזרה: אותיות טא וט'א",
    "letters": [
      {
        "id": "ta-heavy",
        "char": "ط",
        "name": "טא",
        "nameArabic": "طاء",
        "hebrewSound": "מקבילה לאות ט נחצית מודגשת (T עמוקה)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<path class=\"draw-path\"\nd=\"M45,110\nC 58,88 82,92 75,105\nQ 60,116 45,110\nL 30,110\"\nstroke-dasharray=\"130\"\nstroke-dashoffset=\"130\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"130\"\nto=\"0\"\ndur=\"1.8s\"\nfill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M45,70 L45,110\" stroke-dasharray=\"40\" stroke-dashoffset=\"40\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"40\"\nto=\"0\"\nbegin=\"1.8s\"\ndur=\"0.5s\"\nfill=\"freeze\" />\n</path>\n</svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<path class=\"draw-path\"\nd=\"M45,110\nC 58,88 82,92 75,105\nQ 60,116 45,110\nL 30,110\"\nstroke-dasharray=\"130\"\nstroke-dashoffset=\"130\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"130\"\nto=\"0\"\ndur=\"1.8s\"\nfill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M45,70 L45,110\" stroke-dasharray=\"40\" stroke-dashoffset=\"40\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"40\"\nto=\"0\"\nbegin=\"1.8s\"\ndur=\"0.5s\"\nfill=\"freeze\" />\n</path>\n</svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"30\" y2=\"110\" />\n<line class=\"baseline\" x1=\"45\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<path class=\"draw-path\" d=\"M95,110 L70,110\"\nstroke-dasharray=\"25\" stroke-dashoffset=\"25\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"25\" to=\"0\"\ndur=\"0.4s\"\nfill=\"freeze\"\nbegin=\"0s\" />\n</path>\n\n<path class=\"draw-path\"\nd=\"M70,110\nC 85,92 61,88 49,110\nQ 63,116 70,110\"\nstroke-dasharray=\"130\"\nstroke-dashoffset=\"130\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"130\"\nto=\"0\"\nbegin=\"0.4s\"\ndur=\"1.2s\"\nfill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M47,110 L22,110\"\nstroke-dasharray=\"25\" stroke-dashoffset=\"25\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"25\"\nto=\"0\"\nbegin=\"1.6s\"\ndur=\"0.4s\"\nfill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M46,70 L46,110\"\nstroke-dasharray=\"40\" stroke-dashoffset=\"40\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"40\"\nto=\"0\"\nbegin=\"2.0s\"\ndur=\"0.4s\"\nfill=\"freeze\" />\n</path>\n</svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"30\" y2=\"110\" />\n<line class=\"baseline\" x1=\"45\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<path class=\"draw-path\" d=\"M95,110 L70,110\"\nstroke-dasharray=\"25\" stroke-dashoffset=\"25\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"25\" to=\"0\"\ndur=\"0.4s\"\nfill=\"freeze\"\nbegin=\"0s\" />\n</path>\n\n<path class=\"draw-path\"\nd=\"M70,110\nC 85,92 61,88 49,110\nQ 63,116 70,110\"\nstroke-dasharray=\"130\"\nstroke-dashoffset=\"130\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"130\"\nto=\"0\"\nbegin=\"0.4s\"\ndur=\"1.2s\"\nfill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M47,110 L22,110\"\nstroke-dasharray=\"25\" stroke-dashoffset=\"25\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"25\"\nto=\"0\"\nbegin=\"1.6s\"\ndur=\"0.4s\"\nfill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M46,70 L46,110\"\nstroke-dasharray=\"40\" stroke-dashoffset=\"40\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"40\"\nto=\"0\"\nbegin=\"2.0s\"\ndur=\"0.4s\"\nfill=\"freeze\" />\n</path>\n</svg>"
        },
        "explanation": "טא — לולאה שיושבת יציב על קו הבסיס עם קו אנכי גבוה כמו אליף. דוגמה: طَبِيب (רופא)",
        "memoryTip": "לולאה עם אנטנה ישרה",
        "exampleWord": "طَبِيب",
        "exampleTranslation": "טַבִּיבּ (רופא)"
      },
      {
        "id": "dha-heavy",
        "char": "ظ",
        "name": "ט'א / ז'א",
        "nameArabic": "ظاء",
        "hebrewSound": "מקבילה לאות ט' נחצית רפה z",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.dot {\nfill: #2c3e50;\nstroke: none;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<path class=\"draw-path\"\nd=\"M45,110\nC 58,88 82,92 75,105\nQ 60,116 45,110\nL 30,110\"\nstroke-dasharray=\"130\"\nstroke-dashoffset=\"130\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"130\"\nto=\"0\"\ndur=\"1.8s\"\nfill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M45,70 L45,110\" stroke-dasharray=\"40\" stroke-dashoffset=\"40\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"40\"\nto=\"0\"\nbegin=\"1.8s\"\ndur=\"0.5s\"\nfill=\"freeze\" />\n</path>\n\n<circle class=\"dot\" cx=\"62\" cy=\"75\"\nr=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\"\nfrom=\"0\"\nto=\"1\"\nbegin=\"2.3s\"\ndur=\"0.3s\"\nfill=\"freeze\" />\n</circle>\n</svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.dot {\nfill: #2c3e50;\nstroke: none;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<path class=\"draw-path\"\nd=\"M45,110\nC 58,88 82,92 75,105\nQ 60,116 45,110\nL 30,110\"\nstroke-dasharray=\"130\"\nstroke-dashoffset=\"130\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"130\"\nto=\"0\"\ndur=\"1.8s\"\nfill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M45,70 L45,110\" stroke-dasharray=\"40\" stroke-dashoffset=\"40\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"40\"\nto=\"0\"\nbegin=\"1.8s\"\ndur=\"0.5s\"\nfill=\"freeze\" />\n</path>\n\n<circle class=\"dot\" cx=\"62\" cy=\"75\"\nr=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\"\nfrom=\"0\"\nto=\"1\"\nbegin=\"2.3s\"\ndur=\"0.3s\"\nfill=\"freeze\" />\n</circle>\n</svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.dot {\nfill: #2c3e50;\nstroke: none;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"30\" y2=\"110\" />\n<line class=\"baseline\" x1=\"45\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<!-- קו ימני -->\n<path class=\"draw-path\" d=\"M95,110 L70,110\"\nstroke-dasharray=\"25\" stroke-dashoffset=\"25\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"25\" to=\"0\"\ndur=\"0.4s\"\nfill=\"freeze\"\nbegin=\"0s\" />\n</path>\n\n<!-- לולאה מתוקנת: מתחילה מימין -->\n<path class=\"draw-path\"\nd=\"M70,110\nC 85,92 61,88 49,110\nQ 63,116 70,110\"\nstroke-dasharray=\"130\"\nstroke-dashoffset=\"130\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"130\"\nto=\"0\"\nbegin=\"0.4s\"\ndur=\"1.2s\"\nfill=\"freeze\" />\n</path>\n\n<!-- קו שמאלי -->\n<path class=\"draw-path\" d=\"M47,110 L22,110\"\nstroke-dasharray=\"25\" stroke-dashoffset=\"25\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"25\"\nto=\"0\"\nbegin=\"1.6s\"\ndur=\"0.4s\"\nfill=\"freeze\" />\n</path>\n\n<!-- קו אנכי -->\n<path class=\"draw-path\"\nd=\"M46,70 L46,110\"\nstroke-dasharray=\"40\" stroke-dashoffset=\"40\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"40\"\nto=\"0\"\nbegin=\"2.0s\"\ndur=\"0.4s\"\nfill=\"freeze\" />\n</path>\n\n<!-- נקודה -->\n<circle class=\"dot\" cx=\"62\" cy=\"75\" r=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\"\nfrom=\"0\"\nto=\"1\"\nbegin=\"2.4s\"\ndur=\"0.2s\"\nfill=\"freeze\" />\n</circle>\n\n</svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.dot {\nfill: #2c3e50;\nstroke: none;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"30\" y2=\"110\" />\n<line class=\"baseline\" x1=\"45\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<!-- קו ימני -->\n<path class=\"draw-path\" d=\"M95,110 L70,110\"\nstroke-dasharray=\"25\" stroke-dashoffset=\"25\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"25\" to=\"0\"\ndur=\"0.4s\"\nfill=\"freeze\"\nbegin=\"0s\" />\n</path>\n\n<!-- לולאה מתוקנת: מתחילה מימין -->\n<path class=\"draw-path\"\nd=\"M70,110\nC 85,92 61,88 49,110\nQ 63,116 70,110\"\nstroke-dasharray=\"130\"\nstroke-dashoffset=\"130\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"130\"\nto=\"0\"\nbegin=\"0.4s\"\ndur=\"1.2s\"\nfill=\"freeze\" />\n</path>\n\n<!-- קו שמאלי -->\n<path class=\"draw-path\" d=\"M47,110 L22,110\"\nstroke-dasharray=\"25\" stroke-dashoffset=\"25\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"25\"\nto=\"0\"\nbegin=\"1.6s\"\ndur=\"0.4s\"\nfill=\"freeze\" />\n</path>\n\n<!-- קו אנכי -->\n<path class=\"draw-path\"\nd=\"M46,70 L46,110\"\nstroke-dasharray=\"40\" stroke-dashoffset=\"40\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"40\"\nto=\"0\"\nbegin=\"2.0s\"\ndur=\"0.4s\"\nfill=\"freeze\" />\n</path>\n\n<!-- נקודה -->\n<circle class=\"dot\" cx=\"62\" cy=\"75\" r=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\"\nfrom=\"0\"\nto=\"1\"\nbegin=\"2.4s\"\ndur=\"0.2s\"\nfill=\"freeze\" />\n</circle>\n\n</svg>"
        },
        "explanation": "ט'א — בדיוק כמו טא (ط), בתוספת נקודה אחת מעל הלולאה\nדוגמה: ظَرْف (מעטפה)",
        "memoryTip": "טא עם נקודה = ט'א.",
        "exampleWord": "ظَرْف",
        "exampleTranslation": "זַ'רְף (מעטפה)"
      }
    ]
  },
  {
    "id": "unit-8-ayn-ghayn",
    "order": 8,
    "title": "יחידה 8: האותיות עין וע'ין",
    "subtitle": "אותיות גרוניות בעלות ראש קטן ובטן עגולה",
    "description": "האותיות ع ו-غ בעלות ראש קטן מעל השורה ובטן עגולה מתחתיה. שימו לב: באמצע ובסוף מילה הראש שלהן נסגר והופך למשולש מלא!",
    "category": "letters",
    "badgeColor": "cyan",
    "googleFormUrl": "",
    "googleFormTitle": "משימת סיכום וחזרה: האותיות עין וע'ין",
    "letters": [
      {
        "id": "ayn",
        "char": "ع",
        "name": "עין",
        "nameArabic": "عين",
        "hebrewSound": "מקבילה לאות ע גרונית אמיתית",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 180\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\"/><path class=\"draw-path\" d=\"M75,80 C60,75 45,85 45,95 C45,105 55,110 70,110 C55,110 30,120 30,140 C30,165 65,175 80,160 C88,150 90,140 90,135\" stroke-dasharray=\"220\" stroke-dashoffset=\"220\"><animate attributeName=\"stroke-dashoffset\" from=\"220\" to=\"0\" dur=\"2s\" fill=\"freeze\"/></path></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 140\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\"/><path class=\"draw-path\" d=\"M75,80 C60,75 45,85 45,95 C45,105 55,110 70,110 L15,110\" stroke-dasharray=\"140\" stroke-dashoffset=\"140\"><animate attributeName=\"stroke-dashoffset\" from=\"140\" to=\"0\" dur=\"1.2s\" fill=\"freeze\"/></path></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 130\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\"/><path class=\"draw-path\" d=\"M90,110 L75,110 C65,110 55,100 50,90 L75,90 C75,100 65,110 45,110\" stroke-dasharray=\"160\" stroke-dashoffset=\"160\"><animate attributeName=\"stroke-dashoffset\" from=\"160\" to=\"0\" dur=\"1.8s\" fill=\"freeze\"/></path></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 180\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\"/><path class=\"draw-path\" d=\"M90,110 L75,110 C65,110 55,100 50,90 L75,90 C60,110 35,120 35,140 C35,165 65,175 80,160 C88,150 90,140 90,135\" stroke-dasharray=\"230\" stroke-dashoffset=\"230\"><animate attributeName=\"stroke-dashoffset\" from=\"230\" to=\"0\" dur=\"2s\" fill=\"freeze\"/></path></svg>"
        },
        "explanation": "עין — חצי עיגול קטן מלמעלה ובטן עגולה גדולה מלמטה. צליל עין גרונית עמוקה. \nדוגמה: עַיְן (עין / מעיין)",
        "memoryTip": "נראית כמו חצי עיגול שיושב מעל בטן גדולה.",
        "exampleWord": "عَيْن",
        "exampleTranslation": "עַיְן (עין / מעיין)"
      },
      {
        "id": "ghayn",
        "char": "غ",
        "name": "ע'ין",
        "nameArabic": "غين",
        "hebrewSound": "מקבילה לאות ע' רפה / ר גרונית צרפתית",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 180\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\"/><path class=\"draw-path\" d=\"M75,80 C60,75 45,85 45,95 C45,105 55,110 70,110 C55,110 30,120 30,140 C30,165 65,175 80,160 C88,150 90,140 90,135\" stroke-dasharray=\"220\" stroke-dashoffset=\"220\"><animate attributeName=\"stroke-dashoffset\" from=\"220\" to=\"0\" dur=\"2s\" fill=\"freeze\"/></path><circle cx=\"60\" cy=\"58\" r=\"4\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"2s\" dur=\"0.3s\" fill=\"freeze\"/></circle></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 140\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\"/><path class=\"draw-path\" d=\"M75,80 C60,75 45,85 45,95 C45,105 55,110 70,110 L15,110\" stroke-dasharray=\"140\" stroke-dashoffset=\"140\"><animate attributeName=\"stroke-dashoffset\" from=\"140\" to=\"0\" dur=\"1.2s\" fill=\"freeze\"/></path><circle cx=\"60\" cy=\"58\" r=\"4\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.2s\" dur=\"0.3s\" fill=\"freeze\"/></circle></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 130\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\"/><path class=\"draw-path\" d=\"M90,110 L75,110 C65,110 55,100 50,90 L75,90 C75,100 65,110 45,110\" stroke-dasharray=\"160\" stroke-dashoffset=\"160\"><animate attributeName=\"stroke-dashoffset\" from=\"160\" to=\"0\" dur=\"1.8s\" fill=\"freeze\"/></path><circle cx=\"62\" cy=\"74\" r=\"4\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"1.8s\" dur=\"0.3s\" fill=\"freeze\"/></circle></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 180\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\"/><path class=\"draw-path\" d=\"M90,110 L75,110 C65,110 55,100 50,90 L75,90 C60,110 35,120 35,140 C35,165 65,175 80,160 C88,150 90,140 90,135\" stroke-dasharray=\"230\" stroke-dashoffset=\"230\"><animate attributeName=\"stroke-dashoffset\" from=\"230\" to=\"0\" dur=\"2s\" fill=\"freeze\"/></path><circle cx=\"62\" cy=\"74\" r=\"4\" fill=\"#2c3e50\" opacity=\"0\"><animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"2s\" dur=\"0.3s\" fill=\"freeze\"/></circle></svg>"
        },
        "explanation": "ע'ין — בדיוק כמו עין (ع) עם נקודה אחת מעל הראש. צליל ע' רפה או ר צרפתית גרונית. דוגמה: غَابَة (יער)",
        "memoryTip": "עין + נקודה מעל = ע'ין.",
        "exampleWord": "غَابَة",
        "exampleTranslation": "עַ'אבַּה (יער)"
      }
    ]
  },
  {
    "id": "unit-9-fa-qaf",
    "order": 9,
    "title": "יחידה 9: אותיות פא וקאף (ف-ק)",
    "subtitle": "אותיות בעלות ראש עגול לולאתי מעל השורה",
    "description": "האותיות ف ו-ق מתחילות בלולאה עגולה. פא יושבת על קו הבסיס כמו קערה שטוחה עם נקודה אחת, וקאף צוללת מתחת לשורה עם שתי נקודות מעל.",
    "category": "letters",
    "badgeColor": "blue",
    "googleFormUrl": "",
    "googleFormTitle": "משימת סיכום וחזרה: אותיות פא וקאף",
    "letters": [
      {
        "id": "fa",
        "char": "ف",
        "name": "פא",
        "nameArabic": "فاء",
        "hebrewSound": "מקבילה לאות פ רפה (F)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.dot {\nfill: #2c3e50;\nstroke: none;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<path class=\"draw-path\"\nd=\"M68,95\nA 8,8 0 1,1 68,94.9\nQ 65,110 45,110\nL 35,110\nQ 15,110 15,95\"\nstroke-dasharray=\"200\"\nstroke-dashoffset=\"200\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"200\"\nto=\"0\"\ndur=\"2.5s\"\nfill=\"freeze\" />\n</path>\n\n<circle class=\"dot\" cx=\"60\" cy=\"75\" r=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\"\nfrom=\"0\"\nto=\"1\"\nbegin=\"2.5s\"\ndur=\"0.3s\"\nfill=\"freeze\" />\n</circle>\n</svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.dot {\nfill: #2c3e50;\nstroke: none;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<path class=\"draw-path\"\nd=\"M68,95\nA 8,8 0 1,1 68,94.9\nQ 65,110 45,110\nL 32,110\"\nstroke-dasharray=\"155\"\nstroke-dashoffset=\"155\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"155\"\nto=\"0\"\ndur=\"2s\"\nfill=\"freeze\" />\n</path>\n\n<circle class=\"dot\" cx=\"60\" cy=\"75\" r=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\"\nfrom=\"0\"\nto=\"1\"\nbegin=\"2s\"\ndur=\"0.3s\"\nfill=\"freeze\" />\n</circle>\n</svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.dot {\nfill: #2c3e50;\nstroke: none;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<path class=\"draw-path\" d=\"M85,110 L65,110\" stroke-dasharray=\"20\" stroke-dashoffset=\"20\">\n<animate attributeName=\"stroke-dashoffset\" from=\"20\" to=\"0\" dur=\"0.4s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\"\nd=\"M65,110 A 15,13 0 0,1 49,97\" stroke-dasharray=\"35\" stroke-dashoffset=\"35\">\n<animate attributeName=\"stroke-dashoffset\" from=\"35\" to=\"0\" begin=\"0.4s\" dur=\"0.5s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M49,97 A 8,8 0 1,1 65,97\" stroke-dasharray=\"50\" stroke-dashoffset=\"50\">\n<animate attributeName=\"stroke-dashoffset\" from=\"50\" to=\"0\" begin=\"0.9s\" dur=\"0.7s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M65,97 A 15,13 0 0,1 49,110\" stroke-dasharray=\"35\" stroke-dashoffset=\"35\">\n<animate attributeName=\"stroke-dashoffset\" from=\"35\" to=\"0\" begin=\"1.6s\" dur=\"0.5s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M49,110 L29,110\" stroke-dasharray=\"20\" stroke-dashoffset=\"20\">\n<animate attributeName=\"stroke-dashoffset\" from=\"20\" to=\"0\" begin=\"2.1s\"\ndur=\"0.4s\" fill=\"freeze\" />\n</path>\n\n<circle class=\"dot\" cx=\"57\" cy=\"81\" r=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"2.5s\" dur=\"0.3s\" fill=\"freeze\" />\n</circle>\n</svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.dot {\nfill: #2c3e50;\nstroke: none;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<path class=\"draw-path\" d=\"M85,110 L65,110\" stroke-dasharray=\"20\" stroke-dashoffset=\"20\">\n<animate attributeName=\"stroke-dashoffset\" from=\"20\" to=\"0\" dur=\"0.4s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\"\nd=\"M65,110 A 15,13 0 0,1 49,97\" stroke-dasharray=\"35\" stroke-dashoffset=\"35\">\n<animate attributeName=\"stroke-dashoffset\" from=\"35\" to=\"0\" begin=\"0.4s\" dur=\"0.5s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M49,97 A 8,8 0 1,1 65,97\" stroke-dasharray=\"50\" stroke-dashoffset=\"50\">\n<animate attributeName=\"stroke-dashoffset\" from=\"50\" to=\"0\" begin=\"0.9s\" dur=\"0.7s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M65,97 A 15,13 0 0,1 49,110\" stroke-dasharray=\"35\" stroke-dashoffset=\"35\">\n<animate attributeName=\"stroke-dashoffset\" from=\"35\" to=\"0\" begin=\"1.6s\" dur=\"0.5s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M49,110 L30,110 A 15,15 0 0,1 15,95\" stroke-dasharray=\"60\" stroke-dashoffset=\"60\">\n<animate attributeName=\"stroke-dashoffset\" from=\"60\" to=\"0\" begin=\"2.1s\"\ndur=\"0.8s\" fill=\"freeze\" />\n</path>\n\n<circle class=\"dot\" cx=\"57\" cy=\"81\" r=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"2.9s\" dur=\"0.3s\" fill=\"freeze\" />\n</circle>\n</svg>"
        },
        "explanation": "פא — עיגול מעל הקו, קערה שטוחה ונקודה אחת מעל. דוגמה: ظَرْف (מעטפה)",
        "memoryTip": "נקודה אחת מעל עיגול שיושב על קו הבסיס.",
        "exampleWord": "ظَرْف",
        "exampleTranslation": "זַרְף (מעטפה)"
      },
      {
        "id": "qaf",
        "char": "ق",
        "name": "קאף",
        "nameArabic": "قاف",
        "hebrewSound": "מקבילה לאות ק גרונית עמוקה",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.dot {\nfill: #2c3e50;\nstroke: none;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<path class=\"draw-path\"\nd=\"M68,95\nA 8,8 0 1,1 68,94.9\nQ 65,110 45,110\nL 35,110\nQ 15,110 15,95\"\nstroke-dasharray=\"200\"\nstroke-dashoffset=\"200\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"200\"\nto=\"0\"\ndur=\"2.5s\"\nfill=\"freeze\" />\n</path>\n\n<circle class=\"dot\" cx=\"58\" cy=\"75\" r=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\"\nfrom=\"0\"\nto=\"1\"\nbegin=\"2.5s\"\ndur=\"0.3s\"\nfill=\"freeze\" />\n</circle>\n<circle class=\"dot\" cx=\"68\" cy=\"75\" r=\"3\" opacity=\"0\">\n<animate\nattributeName=\"opacity\"\nfrom=\"0\"\nto=\"1\"\nbegin=\"2.5s\"\ndur=\"0.3s\"\nfill=\"freeze\" />\n</circle>\n</svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.dot {\nfill: #2c3e50;\nstroke: none;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<path class=\"draw-path\"\nd=\"M68,95\nA 8,8 0 1,1 68,94.9\nQ 65,110 45,110\nL 32,110\"\nstroke-dasharray=\"155\"\nstroke-dashoffset=\"155\">\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"155\"\nto=\"0\"\ndur=\"2s\"\nfill=\"freeze\" />\n</path>\n\n<circle class=\"dot\" cx=\"55.5\" cy=\"75\" r=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\"\nfrom=\"0\"\nto=\"1\"\nbegin=\"2s\"\ndur=\"0.3s\"\nfill=\"freeze\" />\n</circle>\n<circle class=\"dot\" cx=\"65.5\" cy=\"75\" r=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\"\nfrom=\"0\"\nto=\"1\"\nbegin=\"2s\"\ndur=\"0.3s\"\nfill=\"freeze\" />\n</circle>\n</svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.dot {\nfill: #2c3e50;\nstroke: none;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<path class=\"draw-path\" d=\"M85,110 L65,110\" stroke-dasharray=\"20\" stroke-dashoffset=\"20\">\n<animate attributeName=\"stroke-dashoffset\" from=\"20\" to=\"0\" dur=\"0.4s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\"\nd=\"M65,110 A 15,13 0 0,1 49,97\" stroke-dasharray=\"35\" stroke-dashoffset=\"35\">\n<animate attributeName=\"stroke-dashoffset\" from=\"35\" to=\"0\" begin=\"0.4s\" dur=\"0.5s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M49,97 A 8,8 0 1,1 65,97\" stroke-dasharray=\"50\" stroke-dashoffset=\"50\">\n<animate attributeName=\"stroke-dashoffset\" from=\"50\" to=\"0\" begin=\"0.9s\" dur=\"0.7s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M65,97 A 15,13 0 0,1 49,110\" stroke-dasharray=\"35\" stroke-dashoffset=\"35\">\n<animate attributeName=\"stroke-dashoffset\" from=\"35\" to=\"0\" begin=\"1.6s\" dur=\"0.5s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M49,110 L29,110\" stroke-dasharray=\"20\" stroke-dashoffset=\"20\">\n<animate attributeName=\"stroke-dashoffset\" from=\"20\" to=\"0\" begin=\"2.1s\"\ndur=\"0.4s\" fill=\"freeze\" />\n</path>\n\n<circle class=\"dot\" cx=\"52\" cy=\"81\" r=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"2.5s\" dur=\"0.3s\" fill=\"freeze\" />\n</circle>\n\n<circle class=\"dot\" cx=\"62\" cy=\"81\" r=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"2.5s\" dur=\"0.3s\" fill=\"freeze\" />\n</circle>\n\n</svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 150\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.dot {\nfill: #2c3e50;\nstroke: none;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"110\" x2=\"95\" y2=\"110\" />\n\n<path class=\"draw-path\" d=\"M85,110 L65,110\" stroke-dasharray=\"20\" stroke-dashoffset=\"20\">\n<animate attributeName=\"stroke-dashoffset\" from=\"20\" to=\"0\" dur=\"0.4s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\"\nd=\"M65,110 A 15,13 0 0,1 49,97\" stroke-dasharray=\"35\" stroke-dashoffset=\"35\">\n<animate attributeName=\"stroke-dashoffset\" from=\"35\" to=\"0\" begin=\"0.4s\" dur=\"0.5s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M49,97 A 8,8 0 1,1 65,97\" stroke-dasharray=\"50\" stroke-dashoffset=\"50\">\n<animate attributeName=\"stroke-dashoffset\" from=\"50\" to=\"0\" begin=\"0.9s\" dur=\"0.7s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M65,97 A 15,13 0 0,1 49,110\" stroke-dasharray=\"35\" stroke-dashoffset=\"35\">\n<animate attributeName=\"stroke-dashoffset\" from=\"35\" to=\"0\" begin=\"1.6s\" dur=\"0.5s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M49,110 L30,110 A 15,15 0 0,1 15,95\" stroke-dasharray=\"60\" stroke-dashoffset=\"60\">\n<animate attributeName=\"stroke-dashoffset\" from=\"60\" to=\"0\" begin=\"2.1s\"\ndur=\"0.8s\" fill=\"freeze\" />\n</path>\n\n<circle class=\"dot\" cx=\"52\" cy=\"81\" r=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"2.9s\" dur=\"0.3s\" fill=\"freeze\" />\n</circle>\n<circle class=\"dot\" cx=\"62\" cy=\"81\" r=\"3\" opacity=\"0\">\n<animate attributeName=\"opacity\" from=\"0\" to=\"1\" begin=\"2.9s\" dur=\"0.3s\" fill=\"freeze\" />\n</circle>\n</svg>"
        },
        "explanation": "קאף — שתי נקודות מעל ראש עגול וקערה עמוקה שצוללת מתחת לשורה. \nבכתב יד שתי הנקודות מתחברות לקו קטן. \nדוגמה: قَرِيب (קרוב)",
        "memoryTip": "פא עם קו מעל",
        "exampleWord": "قَرِيب",
        "exampleTranslation": "קַרִיבּ (קרוב)"
      }
    ]
  },
  {
    "id": "unit-10-kaf-lam-mim-ha",
    "order": 10,
    "title": "יחידה 10: אותיות כאף, לאם, מים, הא ותא מרבוטה (ك-ل-م-ه-ة)",
    "subtitle": "אותיות הסיום של האלפבית ותא מרבוטה (הקשורה)",
    "description": "האותיות כאף (ك), לאם (ل), מים (م), הא (ه) וכן תא מרבוטה (ة) המופיעה בסיומות מילים בלבד ומסמנת נקבה. הא ותא מרבוטה חולקות קשר צורני ודקדוקי עמוק!",
    "category": "letters",
    "badgeColor": "emerald",
    "googleFormUrl": "",
    "googleFormTitle": "משימת סיכום וחזרה: אותיות כ-ל-מ-ה-תא מרבוטה",
    "letters": [
      {
        "id": "kaf",
        "char": "ك",
        "name": "כּאף",
        "nameArabic": "كاف",
        "hebrewSound": "מקבילה לאות כ דגושה (K)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 6;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.inner-detail {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 3;\nstroke-linecap: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n.scaled-sign {\ntransform: scale(0.8);\ntransform-origin: 47px 38px;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"70\" x2=\"95\" y2=\"70\" />\n\n<path class=\"draw-path\"\nd=\"M70,20 L70,70 C70,80 30,80 30,70\"\nstroke-dasharray=\"100\" stroke-dashoffset=\"100\">\n<animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1.2s\" fill=\"freeze\" />\n</path>\n\n<g class=\"scaled-sign\">\n<path class=\"inner-detail\" d=\"M58,35 C53,30 47,30 47,38\"\nstroke-dasharray=\"0, 20\" opacity=\"0\">\n<animate attributeName=\"opacity\" to=\"1\" begin=\"1.2s\" dur=\"0.01s\"\nfill=\"freeze\" />\n<animate attributeName=\"stroke-dasharray\" from=\"0, 20\" to=\"20, 0\" begin=\"1.2s\" dur=\"0.4s\" fill=\"freeze\" />\n</path>\n\n<path class=\"inner-detail\" d=\"M47,38 C47,45 58,45 58,50 L52,55\"\nstroke-dasharray=\"0, 25\" opacity=\"0\">\n<animate attributeName=\"opacity\" to=\"1\" begin=\"1.6s\" dur=\"0.01s\" fill=\"freeze\" />\n<animate attributeName=\"stroke-dasharray\"\nfrom=\"0, 25\" to=\"25, 0\" begin=\"1.6s\" dur=\"0.4s\" fill=\"freeze\" />\n</path>\n</g>\n</svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 6;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"10\" y1=\"70\" x2=\"90\" y2=\"70\" />\n\n<path class=\"draw-path\"\nd=\"M 75 20 L 50 35 L 77 66 Q 80 70 70 70 L 30 70\"\nstroke-dasharray=\"200\"\nstroke-dashoffset=\"200\">\n\n<animate attributeName=\"stroke-dashoffset\"\nfrom=\"200\"\nto=\"0\"\ndur=\"1.8s\"\nfill=\"freeze\" />\n</path>\n</svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 6;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"70\" x2=\"95\" y2=\"70\" />\n\n<path class=\"draw-path\" d=\"M95,70 L85,70\" stroke-dasharray=\"20\" stroke-dashoffset=\"20\">\n<animate attributeName=\"stroke-dashoffset\" from=\"20\" to=\"0\" dur=\"0.3s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M85,70 Q80,70 77,66 L50,35 L75,20 L50,35\" stroke-dasharray=\"150\" stroke-dashoffset=\"150\">\n<animate attributeName=\"stroke-dashoffset\" from=\"150\" to=\"0\" begin=\"0.3s\" dur=\"1.2s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M50,35 L77,66 Q80,70 70,70 L35,70\" stroke-dasharray=\"150\" stroke-dashoffset=\"150\">\n<animate attributeName=\"stroke-dashoffset\" from=\"150\" to=\"0\" begin=\"1.5s\" dur=\"1s\" fill=\"freeze\" />\n</path>\n</svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 6;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.inner-detail {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 3;\nstroke-linecap: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n.scaled-sign {\ntransform: scale(0.8);\ntransform-origin: 47px 38px;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"70\" x2=\"95\" y2=\"70\" />\n\n<path class=\"draw-path\"\nd=\"M90,70 L70,70 L70,20 L70,70 C70,80 30,80 30,70\"\nstroke-dasharray=\"170\" stroke-dashoffset=\"170\">\n<animate attributeName=\"stroke-dashoffset\" from=\"170\" to=\"0\" dur=\"1.5s\" fill=\"freeze\" />\n</path>\n\n<g class=\"scaled-sign\">\n<path class=\"inner-detail\" d=\"M58,35 C53,30 47,30 47,38\"\nstroke-dasharray=\"0, 20\" opacity=\"0\">\n<animate attributeName=\"opacity\" to=\"1\" begin=\"1.5s\" dur=\"0.01s\" fill=\"freeze\" />\n<animate attributeName=\"stroke-dasharray\" from=\"0, 20\" to=\"20, 0\" begin=\"1.5s\"\ndur=\"0.4s\" fill=\"freeze\" />\n</path>\n\n<path class=\"inner-detail\" d=\"M47,38 C47,45 58,45 58,50 L52,55\"\nstroke-dasharray=\"0, 25\" opacity=\"0\">\n<animate attributeName=\"opacity\" to=\"1\" begin=\"1.9s\" dur=\"0.01s\" fill=\"freeze\" />\n<animate attributeName=\"stroke-dasharray\" from=\"0, 25\" to=\"25, 0\" begin=\"1.9s\" dur=\"0.4s\" fill=\"freeze\" />\n</path>\n</g>\n</svg>"
        },
        "explanation": "כּאף — קערה גדולה עם המזה קטנה בתוכה (בצורתה הבודדת), וצורת זווית אלכסונית בחיבור. דוגמה: كِتَاب (ספר)",
        "memoryTip": "בצורתה הבודדת היא מכילה המזה קטנה בבטן.",
        "exampleWord": "كِتَاب",
        "exampleTranslation": "כִּתַאבּ (ספר)"
      },
      {
        "id": "lam",
        "char": "ل",
        "name": "לאם",
        "nameArabic": "لام",
        "hebrewSound": "מקבילה לאות ל (L)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 6;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"65\" x2=\"95\" y2=\"65\" />\n\n<path class=\"draw-path\"\nd=\"M70,20 L70,65 C70,95 20,95 20,70\"\nstroke-dasharray=\"130\"\nstroke-dashoffset=\"130\">\n<animate attributeName=\"stroke-dashoffset\" from=\"130\" to=\"0\" dur=\"1.5s\" fill=\"freeze\" />\n</path>\n</svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\">\n  <style>\n    .draw-path { \n      fill: none; \n      stroke: #2c3e50; \n      stroke-width: 6; \n      stroke-linecap: round; \n      stroke-linejoin: round; \n    }\n    .baseline {\n      stroke: #d3d3d3;\n      stroke-width: 1;\n      stroke-dasharray: 3, 3;\n    }\n  </style>\n\n  <line class=\"baseline\" x1=\"5\" y1=\"65\" x2=\"95\" y2=\"65\" />\n\n  <path class=\"draw-path\" \n        d=\"M60,10 L60,50 Q60,65 50,65 L25,65\" \n        stroke-dasharray=\"130\" \n        stroke-dashoffset=\"130\">\n    <animate attributeName=\"stroke-dashoffset\" from=\"130\" to=\"0\" dur=\"2s\" fill=\"freeze\" />\n  </path>\n</svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\">\n  <style>\n    .draw-path { \n      fill: none; \n      stroke: #2c3e50; \n      stroke-width: 6; \n      stroke-linecap: round; \n      stroke-linejoin: round; \n    }\n    .baseline {\n      stroke: #d3d3d3;\n      stroke-width: 1;\n      stroke-dasharray: 3, 3;\n    }\n  </style>\n\n  <line class=\"baseline\" x1=\"5\" y1=\"65\" x2=\"95\" y2=\"65\" />\n\n  <path class=\"draw-path\" \n        d=\"M90,65 L65,65 Q60,65 60,60 L60,10 L60,50 Q60,65 50,65 L25,65\" \n        stroke-dasharray=\"200\" \n        stroke-dashoffset=\"200\">\n    <animate attributeName=\"stroke-dashoffset\" from=\"200\" to=\"0\" dur=\"2s\" fill=\"freeze\" />\n  </path>\n</svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\">\n  <style>\n    .draw-path { \n      fill: none; \n      stroke: #2c3e50; \n      stroke-width: 6; \n      stroke-linecap: round; \n      stroke-linejoin: round; \n    }\n    .baseline {\n      stroke: #d3d3d3;\n      stroke-width: 1;\n      stroke-dasharray: 3, 3;\n    }\n  </style>\n\n  <line class=\"baseline\" x1=\"5\" y1=\"65\" x2=\"95\" y2=\"65\" />\n\n  <path class=\"draw-path\" \n        d=\"M90,65 L70,65 L70,20 L70,65 C70,95 20,95 20,70\" \n        stroke-dasharray=\"180\" \n        stroke-dashoffset=\"180\">\n    <animate attributeName=\"stroke-dashoffset\" from=\"180\" to=\"0\" dur=\"2s\" fill=\"freeze\" />\n  </path>\n</svg>"
        },
        "explanation": "לאם — קו אנכי גבוה שיורד מתחת לשורה בצורת קרס. מתחברת משני צדדיה (בשונה מאליף!). דוגמה: لَيْمُون (לימון)",
        "memoryTip": "שונה מאליף: לאם מתחברת גם משמאל ויורדת עמוק מתחת לשורה",
        "exampleWord": "لَيْمُون",
        "exampleTranslation": "לַיְמוּן (לימון)"
      },
      {
        "id": "mim",
        "char": "م",
        "name": "מים",
        "nameArabic": "ميم",
        "hebrewSound": "מקבילה לאות מ (M)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 6;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"55\" x2=\"95\" y2=\"55\" />\n\n<path class=\"draw-path\"\nd=\"M60,45 C60,35 40,35 40,45 C40,55 60,55 60,45 L60,90\"\nstroke-dasharray=\"120\"\nstroke-dashoffset=\"120\"\ntransform=\"scale(-1, 1) translate(-100, 0)\"> <animate attributeName=\"stroke-dashoffset\" from=\"120\" to=\"0\" dur=\"1.5s\" fill=\"freeze\" />\n</path>\n</svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 6;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"65\" x2=\"95\" y2=\"65\" />\n\n<path class=\"draw-path\" d=\"M65,60 C65,50 50,50 50,60 C50,65 65,65 65,60 L25,65\" stroke-dasharray=\"90\" stroke-dashoffset=\"90\">\n<animate attributeName=\"stroke-dashoffset\" from=\"90\" to=\"0\" dur=\"1.2s\" fill=\"freeze\" />\n</path>\n</svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 6;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"50\" x2=\"95\" y2=\"50\" />\n\n<path class=\"draw-path\" d=\"M90,50 L70,50\"\nstroke-dasharray=\"20\" stroke-dashoffset=\"20\">\n<animate attributeName=\"stroke-dashoffset\" from=\"20\" to=\"0\" dur=\"0.4s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M70,50 C70,70 40,70 40,50 C40,30 70,30 70,50\"\nstroke-dasharray=\"100\" stroke-dashoffset=\"100\">\n<animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" begin=\"0.4s\" dur=\"1s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M40,50 L20,50\"\nstroke-dasharray=\"20\" stroke-dashoffset=\"20\">\n<animate attributeName=\"stroke-dashoffset\" from=\"20\" to=\"0\" begin=\"1.4s\" dur=\"0.4s\" fill=\"freeze\" />\n</path>\n</svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 110\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 6;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"60\" x2=\"95\" y2=\"60\" />\n\n<path class=\"draw-path\"\nd=\"M90,60 L70,60\nC70,45 50,45 50,60\nC50,75 70,75 70,60\nC70,45 50,45 50,60\nL50,105\"\nstroke-dasharray=\"220\"\nstroke-dashoffset=\"220\">\n<animate attributeName=\"stroke-dashoffset\" from=\"220\" to=\"0\" dur=\"2s\" fill=\"freeze\" />\n</path>\n</svg>"
        },
        "explanation": "מים — עיגול קטן על הקו, שמתחבר עם רגל אנכית שיורדת מטה בסוף מילה. דוגמה: مَلِك (מלך)",
        "memoryTip": "עיגול קטן עם רגל שיורדת ישר מתחת לקו.",
        "exampleWord": "مَلِك",
        "exampleTranslation": "מַלִכּ (מלך)"
      },
      {
        "id": "ha-soft",
        "char": "ه",
        "name": "הא",
        "nameArabic": "هاء",
        "hebrewSound": "מקבילה לאות ה (H)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"90\" x2=\"95\" y2=\"90\"/><path class=\"draw-path\" d=\"M50,35 C30,35 30,55 30,70 C30,90 50,90 50,90 C50,90 70,90 70,70 C70,55 70,35 50,35\" stroke-dasharray=\"200\" stroke-dashoffset=\"200\"><animate attributeName=\"stroke-dashoffset\" from=\"200\" to=\"0\" dur=\"1.5s\" fill=\"freeze\"/></path></svg>",
          "initial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><rect width=\"100%\" height=\"100%\" fill=\"white\"/><g transform=\"translate(0,-6) scale(0.8) translate(12,12)\"><line x1=\"0\" y1=\"95\" x2=\"100\" y2=\"95\" stroke=\"#d3d3d3\" stroke-width=\"1\" stroke-dasharray=\"3, 3\"/><path id=\"drawPath\" d=\"M 30 25 L 37 18 Q 65 25 72 53 Q 80 82 55 92 Q 30 100 35 73 Q 38 52 50 62 Q 62 72 48 87 Q 35 102 20 95\" fill=\"none\" stroke=\"#2c3e50\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"400\" stroke-dashoffset=\"400\"><animate attributeName=\"stroke-dashoffset\" from=\"400\" to=\"0\" dur=\"2.5s\" fill=\"freeze\"/></path></g></svg>",
          "medial": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 135\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"90\" x2=\"95\" y2=\"90\"/><path class=\"draw-path\" d=\"M90,90 L70,90 L50,125 L30,90 L10,90\" stroke-dasharray=\"160\" stroke-dashoffset=\"160\"><animate attributeName=\"stroke-dashoffset\" from=\"160\" to=\"0\" dur=\"2s\" fill=\"freeze\"/></path></svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><style>.draw-path{fill:none;stroke:#2c3e50;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}.baseline{stroke:#d3d3d3;stroke-width:1;stroke-dasharray:3,3;}</style><line class=\"baseline\" x1=\"5\" y1=\"70\" x2=\"95\" y2=\"70\"/><path class=\"draw-path\" d=\"M90,70 L70,70 L70,30 C55,30 50,50 70,50\" stroke-dasharray=\"100\" stroke-dashoffset=\"100\"><animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1.5s\" fill=\"freeze\"/></path></svg>"
        },
        "explanation": "הא — אות מיוחדת שמשנה את צורתה: בתחילה לולאה כפולה (\"פרח\"), באמצע צורת פרפר/שמונה בדפוס וברק בכתב יד, ובסוף מילה דגל קטן. \nדוגמה: هِلَال (סהר)",
        "memoryTip": "",
        "exampleWord": "هِلَال",
        "exampleTranslation": "הִלַאל (סהר הירח)"
      },
      {
        "id": "taa-marbuta",
        "char": "ة",
        "name": "תא מַרְבּוּטָה (تاء مربوطة)",
        "nameArabic": "تاء مربوطة",
        "hebrewSound": "תא קשורה / סיומת נקבה (A בעצירה, T בסמיכות)",
        "svgForms": {
          "isolated": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 110\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 6;\nstroke-linecap: round;\nstroke-linejoin: round;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"90\" x2=\"95\" y2=\"90\" />\n\n<path class=\"draw-path\"\nd=\"M50,35\nC30,35 30,55 30,70\nC30,90 50,90 50,90\nC50,90 70,90 70,70\nC70,55 70,35 50,35\"\nstroke-dasharray=\"200\"\nstroke-dashoffset=\"200\">\n<animate attributeName=\"stroke-dashoffset\" from=\"200\" to=\"0\" dur=\"1.5s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\"\nd=\"M42,20 L42.1,20\"\nstroke-dasharray=\"0, 10\" opacity=\"0\">\n<animate attributeName=\"opacity\" to=\"1\" begin=\"1.5s\" dur=\"0.01s\" fill=\"freeze\" />\n<animate attributeName=\"stroke-dashoffset\" from=\"0, 10\" to=\"10, 0\" begin=\"1.5s\" dur=\"0.25s\" fill=\"freeze\" />\n</path>\n\n<path class=\"draw-path\" d=\"M58,20 L58.1,20\"\nstroke-dasharray=\"0, 10\" opacity=\"0\">\n<animate\nattributeName=\"opacity\" to=\"1\" begin=\"1.75s\" dur=\"0.01s\" fill=\"freeze\" />\n<animate attributeName=\"stroke-dashoffset\" from=\"0, 10\" to=\"10, 0\" begin=\"1.75s\" dur=\"0.25s\" fill=\"freeze\" />\n</path>\n\n</svg>",
          "final": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\">\n<style>\n.draw-path {\nfill: none;\nstroke: #2c3e50;\nstroke-width: 5;\nstroke-linecap: round;\nstroke-linejoin: round;\ndisplay: none;\n}\n.baseline {\nstroke: #d3d3d3;\nstroke-width: 1;\nstroke-dasharray: 3, 3;\n}\n</style>\n\n<line class=\"baseline\" x1=\"5\" y1=\"70\" x2=\"95\" y2=\"70\" />\n\n<path class=\"draw-path\"\nd=\"M90,70 L70,70 L70,30 C55,30 50,50 70,50\"\nstroke-dasharray=\"100\"\nstroke-dashoffset=\"100\">\n<set attributeName=\"display\" to=\"inline\" begin=\"0s\" />\n<animate attributeName=\"stroke-dashoffset\" from=\"100\" to=\"0\" dur=\"1.5s\" fill=\"freeze\" />\n</path>\n\n<circle cx=\"72\" cy=\"15\" r=\"2.5\"\nfill=\"#2c3e50\" display=\"none\">\n<set attributeName=\"display\" to=\"inline\" begin=\"1.5s\" />\n</circle>\n\n<circle cx=\"62\" cy=\"15\" r=\"2.5\" fill=\"#2c3e50\" display=\"none\">\n<set attributeName=\"display\" to=\"inline\" begin=\"1.7s\" />\n</circle>\n</svg>"
        },
        "explanation": "תא מרבוטה (\"תא קשורה\") מופיעה אך ורק בסוף מילה. \nצורתה כצורת הא (ה) עם שתי נקודות של תא מעליה (או קו בכתב יד). \nהיא מסמנת בדרך כלל נקבה.\nבסמיכות נהגית כ-T (כמו תא). \nדוגמה: مُعَلِّمَة (מוֹעַלִּמַה - מורה)",
        "memoryTip": "תא מרבוטה = הא + שתי נקודות של תא! מופיעה תמיד אך ורק בסוף מילה!",
        "exampleWord": "مُعَلِّمَة",
        "exampleTranslation": "מוּעַלִּמַה (מורה)"
      }
    ]
  }
];
