# SPF Advertising — Dynamic Agency Platform & Live CMS

**Live Preview:** https://ahmedgamal2004.github.io/spf-advertising/

A complete, dynamic, bilingual (**Arabic RTL / English LTR**) web platform built for **SPF Advertising** — a creative BTL, experiential marketing, shopper marketing, and in-house retail production agency operating in Cairo and the Middle East since **2015** with **16+ years** of regional BTL expertise.

---

## Project Overview & Goals

This platform was engineered to transform SPF Advertising's corporate presentations and portfolio decks into a modern, interactive, database-driven digital showcase. Rather than a static brochure site, the system combines a high-craft agency storefront with a **Live Content Management Studio (CMS)** and a real-time **Quote & Brief Management Pipeline**.

### Core Brand Pillars Highlighted
- **Design (`التصميم الإبداعي`):** Multinational-pedigree creative direction for 3D retail structures, activations, and brand identities.
- **Quality (`أعلى جودة تصنيع`):** Backed by SPF's dedicated in-house production factory in **The 5th Settlement Industrial Area, New Cairo** (woodworking, acrylic fabrication, metalwork, UV & offset printing).
- **Price (`أفضل سعر وتنفيذ`):** Direct factory-to-retail execution with dedicated in-house field operation and installation teams.

---

## Key Features & Architecture

### 1. Instant Bilingual Experience (`AR` / `EN`)
- Seamless one-click switching between **Arabic (`dir="rtl"`)** and **English (`dir="ltr"`)**.
- Dynamic font pairing (**Cairo** for Arabic, **Plus Jakarta Sans** for English) and bidirectional-safe brand lockups, stats, and contact layouts.

### 2. Interactive Brand & Partner Ecosystem
- Features **15 global and regional corporate partners** (`Johnson & Johnson`, `L'Oréal Paris`, `Heinz`, `Danone`, `LG`, `RB`, `Sanofi`, `GSK`, `The Savola Group`, `Groupe SEB`, `Moulinex`, `La Vache Qui Rit / Bel`, `Bosch`, `Aldora Furniture`, and `IV Quattro`).
- Includes an infinite smooth logo marquee and an interactive partner grid where clicking any brand filters the portfolio directly to its executed work.

### 3. Complete 16-Service Capability Matrix
Covers the full spectrum of SPF Advertising's BTL and production capabilities, each linked dynamically with live project counts:
1. **Floor Stand** (`ستاندات أرضية`)
2. **Floor Display** (`منصات عرض أرضية`)
3. **Gondola Branding** (`تجهيز الجندولات`)
4. **Counter Top** (`ستاندات الكاشير`)
5. **Promotional Gate** (`بوابات ترويجية`)
6. **Pillar Display** (`تغليف الأعمدة`)
7. **Shelf & Category** (`تجهيز الأقسام والأرفف`)
8. **Magazine & Catalogs** (`المجلات والكتالوجات`)
9. **Dangler & Mobiles** (`المعلقات الترويجية`)
10. **Roll Up & X Banner** (`رول أب وإكس بانر`)
11. **Printings & Packaging** (`المطبوعات والتغليف`)
12. **Corporate Giveaways** (`الهدايا الترويجية`)
13. **Corporate Boards** (`لوحات الشركات والأكريليك`)
14. **Window Display & Outdoor** (`واجهات المحلات والإعلانات الخارجية والأساطيل`)
15. **Exhibition Booths** (`أجنحة المعارض والفعاليات`)
16. **Integrated BTL Campaigns** (`حملات BTL المتكاملة`)

### 4. Filterable Portfolio (`57` Curated Projects) & Lightbox
- Real production photography and 3D renders curated from SPF's actual campaigns (`Le Petit Marseillais`, `Johnson's Vita-Rich`, `Johnson's Shiny Drops`, `Listerine`, `Carefree`, `L'Oréal Elvive`, `Garnier`, `Heinz`, `Neutrogena`, `Gaviscon`, `Kiri`, `Tefal`, `Nivea`, `Danone`, `LG`, `U.S. Polo Assn.`, `Durex`, `Strepsils`, and more).
- Real-time filtering by **Service Category**, **Brand**, and **Instant Keyword Search**.
- Full-screen **Lightbox Inspector** showing high-resolution visuals, fabrication specs, client details, prev/next navigation, and a **"Request Similar Execution"** shortcut that pre-populates the quote form.

### 5. Interactive Quote & Brief Builder
- Visitors and brand managers can submit structured project briefs (service type, quantity/branch count, materials, timeline, and contact info).
- Generates instant tracking ticket IDs (`INQ-YYYY-XX`) stored directly in the system.

### 6. Live Dynamic CMS (`SPF Studio`)
Accessible directly from the navigation bar (`لوحة التحكم / Live CMS`), enabling authorized teams to manage the website without touching code:
- **Projects Manager:** Create, edit, feature, or delete portfolio items with image upload support or selection from **282 curated media assets**.
- **Inquiries Inbox:** Review incoming quote requests and update lead statuses (`New` → `In Review` → `Quoted` → `Completed`).
- **Site & Contact Editor:** Update hero headlines, descriptions, factory address, and phone/email details dynamically.

---

## Technical Stack & Structure

- **Frontend:** Semantic HTML5, modular CSS3 (custom design system inspired by SPF's `#4E469C` indigo identity), and vanilla ES6+ JavaScript (`public/`).
- **Backend API & Storage:** Node.js + Express REST API (`server.js`) with `multer` media uploads and JSON CMS persistence (`data/seed.js` -> `data/db.json`).
- **Hybrid Static Deployment:** Includes automatic fallback to `public/static-bootstrap.json` + browser `localStorage` persistence so the full interactive demo and Live CMS also operate seamlessly on **GitHub Pages** via `.github/workflows/pages.yml`.

```text
├── .github/workflows/pages.yml   # Automated GitHub Pages CI/CD deployment
├── data/seed.js                  # Initial bilingual dataset (site, 16 services, 15 clients, 57 projects)
├── public/
│   ├── index.html                # Bilingual RTL/LTR application shell & modals
│   ├── styles.css                # Responsive agency design system & animations
│   ├── app.js                    # Dynamic state, filtering, lightbox, RFQ & Live CMS controller
│   ├── static-bootstrap.json     # Pre-compiled dataset for zero-backend static hosting
│   └── assets/                   # Extracted brand logos, hero architecture & 282 portfolio visuals
└── server.js                     # Express API server & multipart image upload handler
```

---

## Company Contact Reference
- **Headquarters & Production Factory:** Building 304, Industrial Area – The 5th Settlement, Third New Cairo, Cairo, Egypt
- **Landline:** `0225738261` – `0225738260`
- **Mobile:** `01065526665`
- **Email:** `info@spf-eg.com`
