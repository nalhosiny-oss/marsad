# تعليمات دائمة لموقع مرصد الفيزياء

## تحديث أرقام الواجهة (إلزامي)
بعد أي إضافة أو حذف في محتوى الموقع، وقبل كل commit، شغّل:

    node tools/update-stats.js

يعدّ الأمر المحتوى (المعامل والمقررات والتجارب العملية ودروس الثاني والثالث الثانوي وأسئلة «ليش؟» والرحلات وتجارب الجوال ومحطات التراث والمملكة والألغاز وجوائز نوبل وألغاز «هنا وقف العلم» والأخبار)، ويكتب النتيجة في `public/stats.js`، ويحدّث كل رقم مكتوب داخل `<span data-stat="...">` في الصفحات.

- أي رقم جديد يُكتب في نص صفحة يُلف بـ `<span data-stat="المفتاح">` ليتحدث تلقائيًا.
- عند إضافة قسم جديد له عدد، أضف عدّه إلى `tools/update-stats.js` وإلى شريط الأرقام في `public/index.html`.
- أرقام المعامل الجامعية تأتي من `DATA` المضمّنة في `public/index.html` (منقولة من موقع vl.najmalhosiny.com)؛ إذا أُضيف مقرر أو وحدة في vl فحدّث `DATA` في index.html أولًا ثم شغّل الأمر، فينسخها إلى `uni.html` (المعامل الجامعية) و`practical.html` (المعامل العملية الجامعية).

## مزامنة المعامل الجامعية مع vl
عند إضافة مقررات أو وحدات في موقع المعامل vl (ومنها مقررات الماجستير):

    node tools/sync-vl.js <مسار نسخة مستودع vl>
    node tools/update-stats.js

يعيد بناء وحدات `DATA` من `LABS` في vl، ويضيف مقررات الماجستير الجديدة من `PLAN` بسنتها (m1/m2).

## صفحة «تعلّم بالتجربة» (learn.html)
بياناتها في `public/learn-data.js`، وتُستخرج من مستودع موقع المعامل (vl) دون تعديله. إذا تغيّرت أسئلة «قبل المعمل» أو «توقّع ثم جرّب» أو «بعد المعمل» في vl، فأعد توليدها:

    python3 tools/build-learn-data.py <مسار نسخة مستودع vl>
    node tools/update-stats.js

## الثاني والثالث الثانوي (sec2.html و sec3.html)
الصفحتان مولّدتان؛ لا تعدّلهما مباشرة. الأجزاء المشتركة في `tools/shared/` (head.html والمحرك engine.js وextra.css)، وأجزاء كل صف في `tools/sec2/` و`tools/sec3/` (data.js وlabs.js وmain.js، وتحديات الخبير في lessons/ للثاني وchal/ للثالث). بعد أي تعديل:

    python3 tools/sec2/build.py
    python3 tools/sec3/build.py
    node tools/update-stats.js

يولّد البناء أيضًا `public/sec2-data.js` و`public/sec3-data.js` لركن المعلم.

## صفحات «أدوات»
مصادرها في `tools/tools-src/` (unc، units، consts، plot + tools.css)، والدوال المشتركة في `public/tools.js`. بعد أي تعديل عليها أو على رأس الصفحات/التذييل في uni.html شغّل:

    python3 tools/build-tools.py

## الواجهة الحيّة (سماء المرصد)
- `public/marsad-fx.js` و`public/marsad-fx.css`: السماء المتحركة، والظهور عند التمرير، والبحث الفوري (Ctrl+K)، والنقاط والرتب والشارات، وسؤال اليوم، والتثبيت كتطبيق (manifest.webmanifest وsw.js).
- `node tools/update-stats.js` يستدعي `tools/build-fx.js`، فيولّد `search-index.js` و`daily-data.js` ويربط الطبقة بكل صفحة (العلامة `<!--MFX-->`). أي صفحة جديدة تُربط تلقائيًا.
- صفحة «مسيرتي» (me.html) مصدرها `tools/tools-src/me.html` وتُبنى بـ build-tools.py.
- عند تغيير ملفات ثابتة مهمة ارفع رقم الذاكرة `C` في `public/sw.js`.

## قواعد أخرى
- الفرع main ينشر الموقع مباشرة عبر Cloudflare؛ لا تنشر عليه إلا بعد موافقة أ.د. نجم الحصيني.
- عدد «أخبار الفيزياء» الشهري يُضاف في `public/news-data.js` (عدد جديد في أول القائمة).
