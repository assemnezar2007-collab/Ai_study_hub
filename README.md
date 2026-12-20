# AI Study Hub – Artificial Intelligence

منصة ويب تعليمية تفاعلية لمساعدة طلاب الجامعة على مذاكرة مادة **Artificial Intelligence** والاستعداد للامتحان.

## طريقة التشغيل
لا يحتاج الموقع إلى Backend أو خطوات Build معقدة:
- افتح الملف `index.html` مباشرة في متصفح **Chrome** أو أي متصفح حديث على الكمبيوتر أو الموبايل.
- أو انشر مجلد `ai-study-hub/` مباشرة على أي استضافة ثابتة (مثل GitHub Pages أو Netlify أو Vercel).

## هيكل المشروع
```text
ai-study-hub/
├── index.html                  # نقطة الدخول الرئيسية وشريط التنقل
├── styles/
│   ├── tokens.css              # متغيرات الألوان والخطوط والظلال
│   └── main.css                # تصميم Dashboard المتجاوب (RTL/LTR)
├── data/
│   ├── file-01.js              # File 01: AI & Digital Transformation (60 MCQ)
│   ├── file-02.js              # File 02: Chapter 1 — Fourth Industrial Revolution (60 MCQ)
│   ├── file-03.js              # File 03: AI, Soft Computing & Systems (30 MCQ + 30 T/F)
│   └── file-04.js              # File 04: قالب جاهز لإضافة الملف الرابع فور إرفاقه
└── js/
    ├── icons.js                # أيقونات SVG وأدوات مساعدة
    ├── storage.js              # إدارة التقدم ونتائج الامتحانات عبر LocalStorage
    ├── router.js               # نظام التنقل بين الصفحات الخمس (Hash Router)
    ├── app.js                  # تهيئة التطبيق والتنقل والتنبيهات
    ├── components/
    │   └── file-card.js        # بطاقات ملفات المادة
    └── views/
        ├── home.js             # الصفحة الرئيسية (Home Page)
        ├── materials.js        # صفحة ملفات المادة (Study Materials)
        ├── study.js            # صفحة مذاكرة كل ملف + أدوات البحث والتصفية
        ├── exam.js             # وضع الامتحان التفاعلي (Exam Mode)
        └── results.js          # صفحة نتيجة الامتحان والمراجعة (Exam Results)
```

## إضافة الملف الرابع (File 04) لاحقًا
افتح `data/file-04.js`، وعدّل العنوان والوصف، وغيّر `status` إلى `"ready"`، وأضف مصفوفة الأسئلة بنفس البنية الموثّقة داخل الملف، وسيتم تحديث الإحصائيات والبطاقات ووضع الامتحان تلقائيًا دون تعديل أي ملف في الواجهة.
