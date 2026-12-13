# SPF Advertising — Dynamic Agency Platform & Live CMS

**Live Preview / المعاينة المباشرة:** https://ahmedgamal2004.github.io/spf-advertising/

[English](#english) · [العربية](#العربية)

---

<a id="english"></a>

## English

A complete, dynamic, bilingual (**Arabic RTL / English LTR**) web platform built for **SPF Advertising** — a creative BTL, experiential marketing, shopper marketing, and in-house retail production agency operating in the Middle East since **2015** with **16+ years** of regional BTL expertise.

### Project Overview & Goals

This platform transforms SPF Advertising's corporate presentations and portfolio decks into a modern, interactive, database-driven digital showcase. Rather than a static brochure site, the system combines a high-craft agency storefront with a **Live Content Management Studio (CMS)** and a real-time **Quote & Brief Management Pipeline**.

#### Core Brand Pillars
- **Design:** Multinational-pedigree creative direction for 3D retail structures, activations, and brand identities.
- **Quality:** Backed by SPF's dedicated in-house production factory (woodworking, acrylic fabrication, metalwork, UV & offset printing).
- **Price:** Direct factory-to-retail execution with dedicated in-house field operation and installation teams.

### Key Features & Architecture

1. **Instant Bilingual Experience (`AR` / `EN`)**
   - Seamless one-click switching between **Arabic (`dir="rtl"`)** and **English (`dir="ltr"`)**.
   - Dynamic font pairing (**Cairo** for Arabic, **Plus Jakarta Sans** for English) and bidirectional-safe brand lockups and layouts.

2. **Interactive Brand & Partner Ecosystem**
   - Showcases **15 global and regional partners** (`Johnson & Johnson`, `L'Oréal Paris`, `Heinz`, `Danone`, `LG`, `RB`, `Sanofi`, `GSK`, `The Savola Group`, `Groupe SEB`, `Moulinex`, `La Vache Qui Rit / Bel`, `Bosch`, `Aldora Furniture`, and `IV Quattro`).
   - Features an infinite smooth logo marquee and an interactive partner grid where clicking any brand filters the portfolio directly to its executed work.

3. **Complete 16-Service Capability Matrix**
   - Floor Stand, Floor Display, Gondola Branding, Counter Top, Promotional Gate, Pillar Display, Shelf & Category, Magazine & Catalogs, Dangler & Mobiles, Roll Up & X Banner, Printings & Packaging, Corporate Giveaways, Corporate Boards, Window Display & Outdoor, Exhibition Booths, and Integrated BTL Campaigns — each displaying live project counts.

4. **Filterable Portfolio (`57` Curated Projects) & Lightbox**
   - Real production photography and 3D renders from actual campaigns (`Le Petit Marseillais`, `Johnson's Vita-Rich`, `Johnson's Shiny Drops`, `Listerine`, `Carefree`, `L'Oréal Elvive`, `Garnier`, `Heinz`, `Neutrogena`, `Gaviscon`, `Kiri`, `Tefal`, `Nivea`, `Danone`, `LG`, `U.S. Polo Assn.`, `Durex`, `Strepsils`, etc.).
   - Real-time filtering by **Service Category**, **Brand**, and **Instant Keyword Search**, plus a full-screen **Lightbox Inspector** with a **"Request Similar Execution"** shortcut.

5. **Interactive Quote & Brief Builder**
   - Visitors can submit structured project briefs (service type, quantity/branch count, materials, timeline) and receive instant tracking ticket IDs (`INQ-YYYY-XX`).

6. **Live Dynamic CMS (`SPF Studio`)**
   - Accessible directly from the navigation bar (`لوحة التحكم / Live CMS`):
     - **Projects Manager:** Create, edit, feature, or delete portfolio items with image upload support or selection from **282 curated media assets**.
     - **Inquiries Inbox:** Review incoming quote requests and update lead statuses (`New` → `In Review` → `Quoted` → `Completed`).
     - **Site Editor:** Update hero headlines and descriptions dynamically.

### Technical Stack & Structure

- **Frontend:** Semantic HTML5, modular CSS3, and vanilla ES6+ JavaScript (`public/`).
- **Backend API & Storage:** Node.js + Express REST API (`server.js`) with `multer` media uploads and JSON CMS persistence (`data/seed.js` -> `data/db.json`).
- **Hybrid Static Deployment:** Automatic fallback to `public/static-bootstrap.json` + browser `localStorage` persistence so the interactive showcase and Live CMS run seamlessly on **GitHub Pages** via `.github/workflows/pages.yml`.

```text
├── .github/workflows/pages.yml   # Automated GitHub Pages CI/CD deployment
├── data/seed.js                  # Initial bilingual dataset (site, 16 services, 15 clients, 57 projects)
├── public/
│   ├── index.html                # Bilingual RTL/LTR application shell & modals
│   ├── styles.css                # Responsive agency design system & animations
│   ├── app.js                    # Dynamic state, filtering, lightbox, RFQ & Live CMS controller
│   ├── static-bootstrap.json     # Pre-compiled dataset for zero-backend static hosting
│   └── assets/                   # Brand logos, hero visuals & 282 portfolio assets
└── server.js                     # Express API server & multipart image upload handler
```

---

<a id="العربية"></a>

## العربية

منصة ويب متكاملة وديناميكية ثنائية اللغة (**عربي RTL / إنجليزي LTR**) تم تطويرها لشركة **SPF Advertising** المتخصصة في التسويق المباشر (**BTL**)، والتسويق التجريبي، وحلول نقاط البيع والتصنيع الداخلي في الشرق الأوسط منذ عام **2015** بخبرة تمتد لأكثر من **16 عاماً**.

### فكرة المشروع وأهدافه

يهدف المشروع إلى تحويل عروض الشركة التعريفية ومعرض أعمالها إلى منصة رقمية تفاعلية وديناميكية بالكامل، تجمع بين واجهة عرض احترافية لخدمات الوكالة وبين **لوحة تحكم حية لإدارة المحتوى (Live CMS)** ونظام فوري لاستقبال وإدارة طلبات عروض الأسعار.

#### ركائز الهوية الأساسية
- **التصميم الإبداعي (Design):** فريق إبداعي بخبرة الوكالات العالمية لتصميم الستاندات والأجنحة والهويات ثلاثية الأبعاد.
- **الجودة الفائقة (Quality):** مصنع إنتاج داخلي متكامل لأعمال الأخشاب والأكريليك والمعادن والطباعة الرقمية والأوفست.
- **السعر التنافسي (Price):** التنفيذ المباشر من المصنع إلى نقاط البيع عبر فرق التشغيل والتركيب الميدانية الخاصة بالشركة.

### أبرز المميزات والقدرات التقنية

1. **تجربة ثنائية اللغة فورية (`عربي` / `English`)**
   - تبديل فوري بضغطة زر بين اللغة العربية (`RTL`) والإنجليزية (`LTR`) مع ضبط تلقائي للخطوط (**Cairo** للعربية و**Plus Jakarta Sans** للإنجليزية) والاتجاهات.

2. **منظومة العملاء وشركاء النجاح**
   - استعراض **15 علامة وشركة عالمية وإقليمية** (`Johnson & Johnson`, `L'Oréal Paris`, `Heinz`, `Danone`, `LG`, `RB`, `Sanofi`, `GSK`, `The Savola Group`, `Groupe SEB`, `Moulinex`, `La Vache Qui Rit / Bel`, `Bosch`, `Aldora Furniture`, `IV Quattro`).
   - شريط شعارات متحرك وشبكة تفاعلية؛ عند الضغط على أي علامة تجارية يتم فلترة معرض الأعمال لعرض مشاريعها مباشرة.

3. **تغطية شاملة لـ 16 خدمة متخصصة**
   - الستاندات الأرضية (`Floor Stand`)، منصات العرض (`Floor Display`)، الجندولات (`Gondola`)، ستاندات الكاشير (`Counter Top`)، البوابات الترويجية (`Gate`)، تغليف الأعمدة (`Pillar`)، تجهيز الأقسام والأرفف (`Shelf & Category`)، المجلات والكتالوجات (`Magazine`)، المعلقات (`Dangler`)، الرول أب (`Roll Up & X Banner`)، المطبوعات (`Printings`)، الهدايا الدعائية (`Giveaways`)، اللوحات (`Boards`)، واجهات المحلات وأسطول السيارات (`Window Display & Outdoor`)، أجنحة المعارض (`Booth`)، والحملات المتكاملة (`Integrated Campaigns`) مع عدّاد حي للمشاريع في كل خدمة.

4. **معرض أعمال تفاعلي (`57` مشروعاً مُصنّفاً) ونافذة عرض مكبرة**
   - صور حقيقية وتصميمات ثلاثية الأبعاد من حملات فعلية، مع فلترة فورية بالتصنيف أو العلامة التجارية أو البحث النصي.
   - نافذة **Lightbox** لعرض المواصفات الفنية التفصيلية وزر **"اطلب تنفيذ مشروع مماثل"** لتعبئة نموذج عرض السعر تلقائياً.

5. **نموذج طلبات عروض الأسعار التفاعلي**
   - يتيح للعملاء إرسال تفاصيل المشروع والكميات المطلوبة مع إنشاء رقم متابعة فوري (`INQ-YYYY-XX`).

6. **لوحة إدارة المحتوى الحية (`Live CMS — SPF Studio`)**
   - متاحة مباشرة من شريط التنقل (`لوحة التحكم`) لإدارة الموقع دون تعديل الكود:
     - **إدارة المشاريع:** إضافة، تعديل، تمييز، أو حذف المشاريع مع دعم رفع الصور أو الاختيار من **282 صورة** جاهزة في مكتبة الأعمال.
     - **صندوق طلبات التسعير:** متابعة الطلبات الواردة وتحديث حالتها (`جديد` ← `قيد المراجعة` ← `تم التسعير` ← `مكتمل`).
     - **تعديل نصوص الهيرو والصفحة الرئيسية** مباشرة.

### البنية التقنية للمشروع

- **الواجهة الأمامية (Frontend):** HTML5 وCSS3 حديث وJavaScript ES6+ داخل مجلد `public/`.
- **الخادم والـ APIs (Backend):** سيرفر Node.js + Express (`server.js`) مع `multer` لرفع الصور وحفظ البيانات في JSON عبر `data/seed.js`.
- **النشر المرن (Hybrid Deployment):** دعم تلقائي للعمل عبر `public/static-bootstrap.json` مع تخزين `localStorage` لتعمل الواجهة ولوحة التحكم بسلاسة كاملة على **GitHub Pages** عبر `.github/workflows/pages.yml`.
