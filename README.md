# حاسبة المعدلات الجامعية الجزائرية 🎓

موقع ويب لحساب المعدل الوزني للطلاب الجامعيين في الجزائر، يدعم أكثر من 12 تخصصاً جامعياً.

## الميزات

- ✅ اختيار التخصص والسداسي تلقائياً (مواد مُعبّأة مسبقاً)
- ✅ نسب الاختبار والأعمال الموجهة أوتوماتيكية وقابلة للتعديل
- ✅ دعم TP (أعمال تطبيقية) اختياري لكل مادة
- ✅ معادلة الحساب: `Note = (Examen × 60%) + (Continu × 40%)`
- ✅ تقدير النتيجة: ممتاز / جيد جداً / جيد / مقبول / ضعيف / راسب
- ✅ واجهة عربية/إنجليزية مع وضع مظلم/فاتح
- ✅ لوحة أدمن محمية بكلمة سر
- ✅ عداد الزيارات (يتطلب Supabase)
- ✅ حفظ النتائج (يتطلب Supabase)

## التخصصات المدعومة

| التخصص | السداسي |
|--------|---------|
| ل1 رياضيات | S2 |
| ل3 رياضيات | S6 |
| ل1 إعلام آلي | S2 |
| ل2 إعلام آلي | S4 |
| م1 مهندس إعلام آلي | S2 |
| م2 مهندس إعلام آلي | S4 |
| م3 مهندس ذكاء اصطناعي | S6 |
| م4 مهندس ذكاء اصطناعي | S8 |
| م3 مهندس أمن سيبراني | S6 |
| م4 مهندس أمن سيبراني | S8 |
| م1 ماستر ذكاء اصطناعي | S2 |
| م1 ماستر شبكات | S2 |
| م1 ماستر احتمالات وإحصاء | S2 |
| تخصص مخصص | — |

## الملفات

```
uni-calc-v2/
├── index.html      # الصفحة الرئيسية (4 شاشات)
├── style.css       # التصميم الكامل
├── data.js         # قاعدة بيانات التخصصات والمواد
├── app.js          # المنطق الكامل للتطبيق
├── supabase.js     # دمج Supabase (اختياري)
└── README.md       # هذا الملف
```

## إعداد Supabase (اختياري)

1. أنشئ مشروعاً مجانياً على [supabase.com](https://supabase.com)
2. اذهب إلى **Settings → API** وانسخ:
   - Project URL
   - anon public key
3. شغّل هذا SQL في **SQL Editor**:

```sql
CREATE TABLE results (
  id BIGSERIAL PRIMARY KEY,
  student_name TEXT,
  reg_number TEXT,
  university TEXT,
  program TEXT,
  gpa NUMERIC,
  appreciation TEXT,
  details JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE visitors (
  id BIGSERIAL PRIMARY KEY,
  visited_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE results ENABLE ROW LEVEL SECURITY;
ALTER TABLE visitors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anon insert results" ON results FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow anon insert visitors" ON visitors FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow anon select visitors count" ON visitors FOR SELECT TO anon USING (true);
CREATE POLICY "Allow anon select results" ON results FOR SELECT TO anon USING (true);
```

4. افتح `supabase.js` وعدّل:
```js
const SUPABASE_URL = 'https://xxxx.supabase.co';      // ضع URL مشروعك
const SUPABASE_ANON_KEY = 'eyJhbGciOi...';            // ضع anon key
```

## النشر على GitHub Pages

```bash
# 1. ابدأ Git في مجلد المشروع
git init
git add .
git commit -m "Initial commit - حاسبة المعدلات v2"

# 2. أنشئ مستودعاً على GitHub (github.com/new)
# اسم مقترح: uni-calc

# 3. ارفع الكود
git remote add origin https://github.com/اسم_المستخدم/uni-calc.git
git branch -M main
git push -u origin main

# 4. فعّل GitHub Pages
# اذهب إلى: Settings → Pages → Source → "Deploy from branch" → main → / (root)
# انتظر دقيقة وسيكون متاحاً على: https://اسم_المستخدم.github.io/uni-calc
```

## لوحة الأدمن

اضغط على شعار الموقع 3 مرات للوصول إلى لوحة الأدمن.

## معادلة الحساب

```
Note matière = (Note Examen × %Exam) + (Note Continu × %TD)
Note Continu = (TD + TP) / 2   (إذا وُجد TP)
Note Continu = TD               (إذا لم يوجد TP)

Moyenne générale = Σ(Note_i × Crédit_i) / Σ(Crédit_i)
```

## تقدير النتيجة

| المعدل | التقدير |
|--------|---------|
| ≥ 17 | ممتاز |
| ≥ 14 | جيد جداً |
| ≥ 12 | جيد |
| ≥ 10 | مقبول |
| ≥ 7  | ضعيف |
| < 7  | راسب |

---

صُنع بـ ❤️ لطلاب الجامعات الجزائرية
