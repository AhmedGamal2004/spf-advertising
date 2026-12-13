const state = {
  lang: 'ar',
  data: null,
  backendMode: 'server',
  activeCategory: 'all',
  activeBrand: 'all',
  searchQuery: '',
  visibleLimit: 12,
  lightboxIndex: 0,
  filteredProjects: [],
  mediaLibrary: [],
};

const LOCAL_DB_KEY = 'spf_demo_db_v1';

function assetUrl(url) {
  if (!url) return '';
  if (/^(https?:|data:|blob:)/.test(url)) return url;
  return url.replace(/^\/+/, '');
}

function getLocalDb() {
  try {
    const raw = localStorage.getItem(LOCAL_DB_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveLocalDb(db) {
  localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(db));
}

const I18N = {
  ar: {
    navAbout: 'من نحن',
    navClients: 'شركاؤنا',
    navServices: 'خدماتنا',
    navPortfolio: 'أعمالنا',
    navContact: 'تواصل معنا',
    navCms: 'لوحة التحكم',
    navCta: 'اطلب عرض سعر',
    heroFactoryTitle: 'مصنع إنتاج متكامل',
    heroFactorySub: 'التجمع الخامس – القاهرة الجديدة',
    clientsEyebrow: 'شركاء النجاح',
    clientsTitle: 'علامات تجارية عالمية وثقت في SPF',
    clientsDesc: 'اضغط على أي علامة تجارية لاستعراض أعمالنا وحملاتنا المنفذة لها',
    aboutEyebrow: 'من نحن',
    compLabel: 'مجالات التخصص الأساسية:',
    pillar1Title: 'التصميم الإبداعي',
    pillar1Desc: 'فريق إبداعي متكامل بخبرة الوكالات العالمية لتصميم الستاندات والأجنحة والهويات ثلاثية الأبعاد.',
    pillar2Title: 'أعلى جودة تصنيع',
    pillar2Desc: 'مصنع إنتاج خاص في التجمع الخامس مجهز لأعمال الأخشاب والأكريليك والمعادن والطباعة الرقمية والأوفست.',
    pillar3Title: 'أفضل سعر وتنفيذ',
    pillar3Desc: 'الإنتاج المباشر دون وسطاء وفرق التركيب الميدانية يمنح عملاءنا سرعة تنفيذ وتكلفة تنافسية.',
    servicesEyebrow: 'خدماتنا المتكاملة',
    servicesTitle: 'حلول تسويق وتنفيذ شاملة لنقاط البيع والفعاليات',
    servicesDesc: 'اضغط على أي خدمة لاستعراض نماذج الأعمال المنفذة في معرض المشاريع',
    portfolioEyebrow: 'معرض الأعمال والحملات',
    portfolioTitle: 'مشاريع حقيقية تم تصميمها وتنفيذها لكبرى الشركات',
    searchPlaceholder: 'ابحث باسم المشروع أو العلامة التجارية...',
    allCategories: 'كل الأعمال',
    allBrands: 'كل العلامات التجارية',
    clearFilters: 'إلغاء الفلترة',
    loadMore: 'عرض المزيد من المشاريع',
    contactEyebrow: 'تواصل مع مصنعنا وفريقنا',
    contactTitle: 'جاهزون لتنفيذ حملتك القادمة',
    contactSubtitle: 'سواء كنت تخطط لإطلاق منتج جديد، تجهيز صيدليات وهايبر ماركت، أو بناء جناح معرض متكامل — فريقنا الهندسي والإبداعي في خدمتك.',
    formTitle: 'اطلب عرض سعر أو معاينة فنية',
    formSubtitle: 'يتم تسجيل طلبك مباشرة في النظام ومراجعته من فريق المبيعات والتشغيل.',
    lblName: 'الاسم بالكامل *',
    lblCompany: 'الشركة / العلامة التجارية',
    lblPhone: 'رقم الموبايل *',
    lblEmail: 'البريد الإلكتروني',
    lblService: 'الخدمة المطلوبة',
    lblQty: 'الكمية / عدد الفروع المتوقع',
    lblNotes: 'تفاصيل المشروع والخامات أو الموعد المستهدف',
    btnSubmitQuote: 'إرسال طلب عرض السعر',
    footerTagline: 'التصميم · الجودة · السعر — حلول تسويق مباشر وإنتاج متكامل منذ 2015.',
    footerDemoNote: 'نسخة ديمو ديناميكية مدعومة بلوحة تحكم فورية',
    lbClientLabel: 'العميل / العلامة:',
    lbRequestBtn: 'اطلب تنفيذ مشروع مماثل',
    cmsTitle: 'لوحة إدارة الموقع الديناميكية — SPF Studio',
    cmsReset: 'استعادة البيانات الافتراضية',
    cmsTabProjects: 'المشاريع (إضافة / تعديل)',
    cmsTabInquiries: 'طلبات عروض الأسعار',
    cmsTabSite: 'بيانات الشركة والهيرو',
    cmsAddProject: 'إضافة مشروع جديد',
    cmsEditProject: 'تعديل المشروع',
    cmsProjTitleAr: 'عنوان المشروع (عربي) *',
    cmsProjTitleEn: 'عنوان المشروع (إنجليزي)',
    cmsProjClient: 'العميل / العلامة التجارية *',
    cmsProjCategory: 'التصنيف',
    cmsProjSpecsAr: 'المواصفات الفنية (عربي)',
    cmsProjSpecsEn: 'المواصفات الفنية (إنجليزي)',
    cmsProjImage: 'صورة المشروع (رفع صورة أو اختيار من مكتبة PDF)',
    cmsUploadImg: 'رفع صورة',
    cmsPickPdf: 'من ملفات PDF',
    cmsFeatured: 'عرض في المشاريع المميزة',
    cmsSave: 'حفظ ونشر على الموقع',
    cmsCancel: 'إلغاء التعديل',
    cmsCurrentProjects: 'المشاريع الحالية على الموقع',
    cmsHeroSection: 'نصوص الهيرو الرئيسية',
    cmsContactSection: 'بيانات المصنع والتواصل',
    cmsSaveSite: 'حفظ التغييرات وتحديث الموقع فوراً',
    projectCountUnit: 'مشروع',
    featuredTag: 'مميز',
    noResults: 'لا توجد مشاريع مطابقة لخيارات البحث الحالية.',
    addressLbl: 'عنوان المصنع والإدارة',
    phonesLbl: 'الهاتف الأرضي',
    mobileLbl: 'الموبايل',
    emailLbl: 'البريد الإلكتروني',
    hoursLbl: 'مواعيد العمل',
    quoteSuccess: 'تم استلام طلبك بنجاح! رقم المتابعة:',
    savedToast: 'تم الحفظ والتحديث مباشرة على الموقع',
  },
  en: {
    navAbout: 'About Us',
    navClients: 'Clients',
    navServices: 'Services',
    navPortfolio: 'Portfolio',
    navContact: 'Contact',
    navCms: 'Live CMS',
    navCta: 'Request Quote',
    heroFactoryTitle: 'In-House Production Factory',
    heroFactorySub: '5th Settlement · New Cairo',
    clientsEyebrow: 'Trusted Partners',
    clientsTitle: 'Global & Regional Brands Powered by SPF',
    clientsDesc: 'Click any partner logo to filter our portfolio to their executed activations',
    aboutEyebrow: 'Who We Are',
    compLabel: 'Our Core Competencies:',
    pillar1Title: 'Creative Design',
    pillar1Desc: 'Multinational-pedigree creative team crafting 3D retail displays, booths, and high-impact brand visuals.',
    pillar2Title: 'Unmatched Quality',
    pillar2Desc: 'Our own 5th Settlement production factory handles wood, acrylic, metalwork, UV, and offset printing.',
    pillar3Title: 'Competitive Price',
    pillar3Desc: 'Direct in-house fabrication without middlemen plus dedicated field installation teams across Egypt.',
    servicesEyebrow: 'Our Capabilities',
    servicesTitle: '16 Specialized BTL & Retail Production Solutions',
    servicesDesc: 'Select any service below to explore executed projects in our live portfolio',
    portfolioEyebrow: 'Portfolio & Campaigns',
    portfolioTitle: 'Real Projects Designed & Built for Leading Brands',
    searchPlaceholder: 'Search by project title or brand...',
    allCategories: 'All Work',
    allBrands: 'All Brands',
    clearFilters: 'Clear Filters',
    loadMore: 'Load More Projects',
    contactEyebrow: 'Visit Our Factory & Team',
    contactTitle: 'Ready to Build Your Next Campaign',
    contactSubtitle: 'Planning a product launch, pharmacy rollout, or custom exhibition booth? Our creative and factory teams deliver end to end.',
    formTitle: 'Request a Quote or Site Survey',
    formSubtitle: 'Your brief is saved directly to our live system for immediate review.',
    lblName: 'Full Name *',
    lblCompany: 'Company / Brand',
    lblPhone: 'Mobile Number *',
    lblEmail: 'Email Address',
    lblService: 'Requested Service',
    lblQty: 'Estimated Quantity / Branches',
    lblNotes: 'Project Brief, Materials & Timeline',
    btnSubmitQuote: 'Submit Quote Request',
    footerTagline: 'Design · Quality · Price — End-to-End BTL & Production Since 2015.',
    footerDemoNote: 'Dynamic Interactive Demo Powered by Live CMS',
    lbClientLabel: 'Client / Brand:',
    lbRequestBtn: 'Request Similar Execution',
    cmsTitle: 'Dynamic Site CMS — SPF Studio',
    cmsReset: 'Reset Demo Data',
    cmsTabProjects: 'Projects (Add / Edit)',
    cmsTabInquiries: 'Quote Inquiries',
    cmsTabSite: 'Company & Hero Info',
    cmsAddProject: 'Add New Project',
    cmsEditProject: 'Edit Project',
    cmsProjTitleAr: 'Project Title (Arabic) *',
    cmsProjTitleEn: 'Project Title (English)',
    cmsProjClient: 'Client / Brand *',
    cmsProjCategory: 'Category',
    cmsProjSpecsAr: 'Specifications (Arabic)',
    cmsProjSpecsEn: 'Specifications (English)',
    cmsProjImage: 'Project Image (Upload or Pick from PDF Library)',
    cmsUploadImg: 'Upload Image',
    cmsPickPdf: 'From PDF Assets',
    cmsFeatured: 'Feature on Spotlight',
    cmsSave: 'Save & Publish Live',
    cmsCancel: 'Cancel Edit',
    cmsCurrentProjects: 'Published Portfolio Items',
    cmsHeroSection: 'Hero Headlines & Copy',
    cmsContactSection: 'Factory & Contact Details',
    cmsSaveSite: 'Save & Update Site Live',
    projectCountUnit: 'projects',
    featuredTag: 'Featured',
    noResults: 'No projects match your current filters.',
    addressLbl: 'Factory & HQ Address',
    phonesLbl: 'Landline',
    mobileLbl: 'Mobile',
    emailLbl: 'Email',
    hoursLbl: 'Working Hours',
    quoteSuccess: 'Quote request submitted! Tracking ID:',
    savedToast: 'Saved and published live!',
  },
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || key;
}

function getIconSvg(iconKey) {
  const icons = {
    stand: '<rect x="6" y="3" width="12" height="18" rx="1.5"/><path d="M6 8h12M6 13h12M9 18h6"/>',
    display: '<rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M6 13V7h12v6M9 7V4h6v3"/>',
    gondola: '<path d="M4 5h16M5 5v15M19 5v15M5 10h14M5 15h14M5 19h14"/>',
    counter: '<rect x="3" y="12" width="18" height="8" rx="1.5"/><path d="M6 12V6h12v6M8 9h2M14 9h2"/>',
    gate: '<path d="M4 20V8a8 8 0 0 1 16 0v12M8 20v-9a4 4 0 0 1 8 0v9"/>',
    pillar: '<path d="M7 4h10M9 4v16M15 4v16M6 20h12M7 10h10M7 14h10"/>',
    category: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 9h18M9 9v11M15 9v11M6 14h3M12 14h3"/>',
    magazine: '<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2V5z"/><path d="M8 7h6M8 11h6M8 15h4"/>',
    dangler: '<path d="M12 2v5"/><circle cx="12" cy="14" r="7"/><circle cx="12" cy="14" r="3.5"/>',
    rollup: '<rect x="6" y="3" width="12" height="15" rx="1"/><path d="M4 20h16M12 18v2"/>',
    printing: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/>',
    giveaways: '<rect x="3" y="8" width="18" height="13" rx="1.5"/><path d="M12 8v13M3 12h18M12 8c-2.5 0-4-1.5-4-3s1.5-2 2.5-1.5L12 5l1.5-1.5C14.5 3 16 3.5 16 5s-1.5 3-4 3z"/>',
    boards: '<rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M8 21l4-4 4 4M7 9h10M7 13h6"/>',
    outdoor: '<rect x="2" y="4" width="20" height="12" rx="1.5"/><path d="M6 20V16M18 20V16M2 9h20"/>',
    booth: '<path d="M3 7l9-4 9 4v13H3V7z"/><path d="M7 20v-7h10v7M3 11h18"/>',
    campaigns: '<path d="M12 2l2.4 5 5.6.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.6-.8z"/>',
  };
  const body = icons[iconKey] || icons.campaigns;
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add('hidden'), 3200);
}

async function fetchBootstrap() {
  try {
    const res = await fetch('api/bootstrap');
    if (!res.ok) throw new Error('No API server');
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('application/json')) throw new Error('Non-JSON response');
    state.backendMode = 'server';
    state.data = await res.json();
  } catch {
    state.backendMode = 'local';
    let local = getLocalDb();
    if (!local) {
      const staticRes = await fetch('static-bootstrap.json');
      local = await staticRes.json();
      saveLocalDb(local);
    }
    state.data = local;
  }
  renderAll();
}

function applyStaticTranslations() {
  const html = document.documentElement;
  html.lang = state.lang;
  html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (I18N[state.lang][key]) el.textContent = I18N[state.lang][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (I18N[state.lang][key]) el.placeholder = I18N[state.lang][key];
  });

  const pill = document.querySelector('#langToggle .lang-pill');
  pill.textContent = state.lang === 'ar' ? 'EN' : 'عربي';
}

function renderHero() {
  const { hero, pillars, stats } = state.data.site;
  const ar = state.lang === 'ar';
  document.getElementById('heroBg').style.backgroundImage = `url('${assetUrl(hero.heroImage)}')`;
  document.getElementById('heroBadge').textContent = ar ? hero.badgeAr : hero.badgeEn;
  document.getElementById('heroTitle').textContent = ar ? hero.titleAr : hero.titleEn;
  document.getElementById('heroSubtitle').textContent = ar ? hero.subtitleAr : hero.subtitleEn;
  document.getElementById('heroCtaPrimary').textContent = ar ? hero.ctaPrimaryAr : hero.ctaPrimaryEn;
  document.getElementById('heroCtaSecondary').textContent = ar ? hero.ctaSecondaryAr : hero.ctaSecondaryEn;

  const pList = ar ? pillars.ar : pillars.en;
  document.getElementById('heroPillars').innerHTML = pList
    .map((p) => `<span class="pillar-chip">✦ ${p}</span>`)
    .join('');

  document.getElementById('statsBar').innerHTML = stats
    .map(
      (s) => `
      <div class="stat-item">
        <span class="stat-val">${s.value}</span>
        <span class="stat-lbl">${ar ? s.labelAr : s.labelEn}</span>
      </div>`
    )
    .join('');
}

function renderClients() {
  const { clients } = state.data;
  const ar = state.lang === 'ar';
  const marqueeHtml = [...clients, ...clients]
    .map(
      (c) => `
      <div class="marquee-item" data-brand="${c.brandKey}" title="${c.name}">
        <img src="${assetUrl(c.logo)}" alt="${c.name}" loading="lazy" />
      </div>`
    )
    .join('');
  document.getElementById('marqueeTrack').innerHTML = marqueeHtml;

  document.getElementById('clientsGrid').innerHTML = clients
    .map(
      (c) => `
      <div class="client-card" data-brand="${c.brandKey}">
        <div class="client-logo-wrap">
          <img src="${assetUrl(c.logo)}" alt="${c.name}" loading="lazy" />
        </div>
        <div class="client-name">${c.name}</div>
        <div class="client-sector">${ar ? c.sectorAr : c.sectorEn}</div>
      </div>`
    )
    .join('');

  document.querySelectorAll('[data-brand]').forEach((el) => {
    el.addEventListener('click', () => {
      const b = el.getAttribute('data-brand');
      state.activeBrand = b;
      state.activeCategory = 'all';
      state.visibleLimit = 18;
      renderPortfolio();
      document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function renderAbout() {
  const { about } = state.data.site;
  const ar = state.lang === 'ar';
  document.getElementById('aboutTitle').textContent = ar ? about.titleAr : about.titleEn;
  document.getElementById('aboutSummary').textContent = ar ? about.summaryAr : about.summaryEn;
  document.getElementById('edgeTitle').textContent = ar ? about.edgeTitleAr : about.edgeTitleEn;
  document.getElementById('edgeText').textContent = ar ? about.edgeTextAr : about.edgeTextEn;
  document.getElementById('competenciesList').innerHTML = about.competencies
    .map((c) => `<span class="comp-badge">${ar ? c.ar : c.en}</span>`)
    .join('');
}

function renderServices() {
  const { services, projects } = state.data;
  const ar = state.lang === 'ar';

  document.getElementById('servicesGrid').innerHTML = services
    .map((s) => {
      const count = projects.filter((p) => p.category === s.id).length;
      return `
      <div class="service-card" data-service="${s.id}">
        <div class="service-top">
          <div class="service-icon-box">${getIconSvg(s.icon)}</div>
          <span class="service-count">${count} ${t('projectCountUnit')}</span>
        </div>
        <h3>${ar ? s.nameAr : s.nameEn}</h3>
        <p>${ar ? s.descAr : s.descEn}</p>
      </div>`;
    })
    .join('');

  document.querySelectorAll('.service-card').forEach((card) => {
    card.addEventListener('click', () => {
      state.activeCategory = card.getAttribute('data-service');
      state.activeBrand = 'all';
      state.visibleLimit = 18;
      renderPortfolio();
      document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function getServiceLabel(catId) {
  const found = state.data.services.find((s) => s.id === catId);
  if (!found) return catId;
  return state.lang === 'ar' ? found.nameAr : found.nameEn;
}

function renderPortfolioControls() {
  const { services, projects } = state.data;
  const ar = state.lang === 'ar';

  // Category pills
  const pillsHtml = [
    `<button type="button" class="filter-pill ${state.activeCategory === 'all' ? 'active' : ''}" data-cat="all">${t('allCategories')} (${projects.length})</button>`,
    ...services
      .filter((s) => projects.some((p) => p.category === s.id))
      .map(
        (s) => `
        <button type="button" class="filter-pill ${state.activeCategory === s.id ? 'active' : ''}" data-cat="${s.id}">
          ${ar ? s.nameAr.split('(')[0].trim() : s.nameEn}
        </button>`
      ),
  ].join('');
  const pillsWrap = document.getElementById('categoryPills');
  pillsWrap.innerHTML = pillsHtml;
  pillsWrap.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.getAttribute('data-cat');
      state.visibleLimit = 12;
      renderPortfolio();
    });
  });

  // Brand filter dropdown
  const brands = Array.from(new Set(projects.map((p) => p.brandKey).filter(Boolean))).sort();
  const brandSel = document.getElementById('brandFilter');
  brandSel.innerHTML = [
    `<option value="all">${t('allBrands')}</option>`,
    ...brands.map((b) => `<option value="${b}" ${state.activeBrand === b ? 'selected' : ''}>${b}</option>`),
  ].join('');
}

function renderPortfolio() {
  renderPortfolioControls();
  const ar = state.lang === 'ar';
  const q = state.searchQuery.trim().toLowerCase();

  const filtered = state.data.projects.filter((p) => {
    const matchCat = state.activeCategory === 'all' || p.category === state.activeCategory;
    const matchBrand = state.activeBrand === 'all' || (p.brandKey || '').toLowerCase() === state.activeBrand.toLowerCase();
    const matchQuery =
      !q ||
      (p.titleAr || '').toLowerCase().includes(q) ||
      (p.titleEn || '').toLowerCase().includes(q) ||
      (p.client || '').toLowerCase().includes(q) ||
      (p.specsAr || '').toLowerCase().includes(q) ||
      (p.specsEn || '').toLowerCase().includes(q);
    return matchCat && matchBrand && matchQuery;
  });

  state.filteredProjects = filtered;

  // Active filter banner
  const bar = document.getElementById('activeFilterBar');
  if (state.activeCategory !== 'all' || state.activeBrand !== 'all' || q) {
    bar.classList.remove('hidden');
    const parts = [];
    if (state.activeCategory !== 'all') parts.push(getServiceLabel(state.activeCategory));
    if (state.activeBrand !== 'all') parts.push(state.activeBrand);
    if (q) parts.push(`"${state.searchQuery}"`);
    document.getElementById('activeFilterText').textContent =
      (ar ? 'النتائج المفلترة: ' : 'Active filters: ') + `${parts.join(' · ')} (${filtered.length})`;
  } else {
    bar.classList.add('hidden');
  }

  const grid = document.getElementById('portfolioGrid');
  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state">${t('noResults')}</div>`;
    document.getElementById('loadMoreBtn').classList.add('hidden');
    return;
  }

  const slice = filtered.slice(0, state.visibleLimit);
  grid.innerHTML = slice
    .map(
      (p, idx) => `
      <article class="project-card" data-index="${idx}">
        <div class="project-media">
          <img src="${assetUrl(p.image)}" alt="${ar ? p.titleAr : p.titleEn}" loading="lazy" />
          <div class="project-badges">
            <span class="badge-indigo">${getServiceLabel(p.category).split('(')[0].trim()}</span>
            ${p.featured ? `<span class="badge-featured">★ ${t('featuredTag')}</span>` : ''}
          </div>
        </div>
        <div class="project-body">
          <span class="project-client">${p.client} · ${p.year || '2021'}</span>
          <h3 class="project-title">${ar ? p.titleAr : p.titleEn}</h3>
          <p class="project-specs">${ar ? p.specsAr : p.specsEn}</p>
        </div>
      </article>`
    )
    .join('');

  grid.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => openLightbox(Number(card.getAttribute('data-index'))));
  });

  const loadBtn = document.getElementById('loadMoreBtn');
  if (filtered.length > state.visibleLimit) {
    loadBtn.classList.remove('hidden');
  } else {
    loadBtn.classList.add('hidden');
  }
}

function renderContactAndQuoteSelect() {
  const { contact } = state.data.site;
  const ar = state.lang === 'ar';

  document.getElementById('contactItems').innerHTML = `
    <div class="contact-item">
      <span class="contact-item-icon">📍</span>
      <div><strong>${t('addressLbl')}</strong><span>${ar ? contact.addressAr : contact.addressEn}</span></div>
    </div>
    <div class="contact-item">
      <span class="contact-item-icon">☎️</span>
      <div><strong>${t('phonesLbl')}</strong><span dir="ltr">${(contact.phones || []).join(' - ')}</span></div>
    </div>
    <div class="contact-item">
      <span class="contact-item-icon">📱</span>
      <div><strong>${t('mobileLbl')}</strong><a href="tel:${contact.mobile}" dir="ltr">${contact.mobile}</a></div>
    </div>
    <div class="contact-item">
      <span class="contact-item-icon">✉️</span>
      <div><strong>${t('emailLbl')}</strong><a href="mailto:${contact.email}">${contact.email}</a></div>
    </div>
    <div class="contact-item">
      <span class="contact-item-icon">🕒</span>
      <div><strong>${t('hoursLbl')}</strong><span>${ar ? contact.workingHoursAr : contact.workingHoursEn}</span></div>
    </div>
  `;

  const sel = document.getElementById('qService');
  sel.innerHTML = state.data.services
    .map((s) => `<option value="${s.nameEn}">${ar ? s.nameAr : s.nameEn}</option>`)
    .join('');
}

function renderAll() {
  applyStaticTranslations();
  renderHero();
  renderClients();
  renderAbout();
  renderServices();
  renderPortfolio();
  renderContactAndQuoteSelect();
}

/* Lightbox */
function openLightbox(index) {
  state.lightboxIndex = index;
  updateLightbox();
  document.getElementById('lightboxModal').classList.remove('hidden');
}

function updateLightbox() {
  const item = state.filteredProjects[state.lightboxIndex];
  if (!item) return;
  const ar = state.lang === 'ar';
  document.getElementById('lbImage').src = assetUrl(item.image);
  document.getElementById('lbCategory').textContent = getServiceLabel(item.category);
  document.getElementById('lbYear').textContent = item.year || '2021';
  document.getElementById('lbTitle').textContent = ar ? item.titleAr : item.titleEn;
  document.getElementById('lbClient').textContent = item.client;
  document.getElementById('lbSpecs').textContent = ar ? item.specsAr : item.specsEn;
}

/* Live CMS Admin Studio */
async function openCmsModal() {
  document.getElementById('cmsModal').classList.remove('hidden');
  populateCmsCategorySelect();
  renderCmsProjectsList();
  populateCmsSiteForm();
  await loadCmsInquiries();
}

function populateCmsCategorySelect() {
  const ar = state.lang === 'ar';
  document.getElementById('pCategory').innerHTML = state.data.services
    .map((s) => `<option value="${s.id}">${ar ? s.nameAr : s.nameEn}</option>`)
    .join('');
}

function renderCmsProjectsList() {
  const ar = state.lang === 'ar';
  const list = state.data.projects;
  document.getElementById('cmsProjCount').textContent = `${list.length} ${t('projectCountUnit')}`;
  document.getElementById('cmsProjectsList').innerHTML = list
    .map(
      (p) => `
      <div class="cms-proj-row">
        <img src="${assetUrl(p.image)}" alt="" />
        <div class="cms-proj-meta">
          <strong>${ar ? p.titleAr : p.titleEn}</strong>
          <span>${p.client} · ${getServiceLabel(p.category).split('(')[0].trim()}</span>
        </div>
        <div class="cms-proj-actions">
          <button type="button" class="icon-btn" data-edit="${p.id}">✎</button>
          <button type="button" class="icon-btn danger" data-del="${p.id}">🗑</button>
        </div>
      </div>`
    )
    .join('');

  document.querySelectorAll('[data-edit]').forEach((btn) => {
    btn.addEventListener('click', () => startEditProject(btn.getAttribute('data-edit')));
  });
  document.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => deleteProject(btn.getAttribute('data-del')));
  });
}

function startEditProject(id) {
  const p = state.data.projects.find((x) => x.id === id);
  if (!p) return;
  document.getElementById('pEditId').value = p.id;
  document.getElementById('pTitleAr').value = p.titleAr || '';
  document.getElementById('pTitleEn').value = p.titleEn || '';
  document.getElementById('pClient').value = p.client || '';
  document.getElementById('pCategory').value = p.category || 'campaigns';
  document.getElementById('pSpecsAr').value = p.specsAr || '';
  document.getElementById('pSpecsEn').value = p.specsEn || '';
  document.getElementById('pImageUrl').value = p.image || '';
  document.getElementById('pFeatured').checked = Boolean(p.featured);
  document.getElementById('cmsProjFormTitle').textContent = t('cmsEditProject');
  document.getElementById('cmsCancelEditBtn').classList.remove('hidden');
}

function resetProjectForm() {
  document.getElementById('cmsProjectForm').reset();
  document.getElementById('pEditId').value = '';
  document.getElementById('cmsProjFormTitle').textContent = t('cmsAddProject');
  document.getElementById('cmsCancelEditBtn').classList.add('hidden');
}

async function deleteProject(id) {
  if (state.backendMode === 'server') {
    await fetch(`api/projects/${id}`, { method: 'DELETE' });
  } else {
    const db = getLocalDb();
    db.projects = db.projects.filter((x) => x.id !== id);
    saveLocalDb(db);
  }
  await fetchBootstrap();
  renderCmsProjectsList();
  showToast(t('savedToast'));
}

async function loadCmsInquiries() {
  let inquiries = [];
  if (state.backendMode === 'server') {
    const res = await fetch('api/inquiries');
    inquiries = await res.json();
  } else {
    inquiries = (getLocalDb() || {}).inquiries || [];
  }
  document.getElementById('inqCountBadge').textContent = inquiries.length;
  const wrap = document.getElementById('cmsInquiriesList');
  if (!inquiries.length) {
    wrap.innerHTML = `<div class="empty-state">No inquiries yet.</div>`;
    return;
  }
  wrap.innerHTML = inquiries
    .map(
      (inq) => `
      <div class="inq-card">
        <div class="inq-meta">
          <strong>${inq.id} · ${inq.name} ${inq.company ? `(${inq.company})` : ''}</strong>
          <span>📌 ${inq.service} ${inq.quantity ? `· ${inq.quantity}` : ''}</span>
          <span>📱 ${inq.phone} ${inq.email ? `· ✉️ ${inq.email}` : ''}</span>
          ${inq.notes ? `<p>${inq.notes}</p>` : ''}
        </div>
        <div class="inq-controls">
          <select class="select-control inq-status" data-inq="${inq.id}">
            <option value="new" ${inq.status === 'new' ? 'selected' : ''}>جديد / New</option>
            <option value="in_review" ${inq.status === 'in_review' ? 'selected' : ''}>قيد المراجعة / In Review</option>
            <option value="quoted" ${inq.status === 'quoted' ? 'selected' : ''}>تم التسعير / Quoted</option>
            <option value="completed" ${inq.status === 'completed' ? 'selected' : ''}>مكتمل / Completed</option>
          </select>
          <button type="button" class="icon-btn danger" data-del-inq="${inq.id}">🗑</button>
        </div>
      </div>`
    )
    .join('');

  wrap.querySelectorAll('.inq-status').forEach((sel) => {
    sel.addEventListener('change', async () => {
      const id = sel.getAttribute('data-inq');
      if (state.backendMode === 'server') {
        await fetch(`api/inquiries/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: sel.value }),
        });
      } else {
        const db = getLocalDb();
        const item = (db.inquiries || []).find((x) => x.id === id);
        if (item) item.status = sel.value;
        saveLocalDb(db);
      }
      showToast(t('savedToast'));
    });
  });

  wrap.querySelectorAll('[data-del-inq]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-del-inq');
      if (state.backendMode === 'server') {
        await fetch(`api/inquiries/${id}`, { method: 'DELETE' });
      } else {
        const db = getLocalDb();
        db.inquiries = (db.inquiries || []).filter((x) => x.id !== id);
        saveLocalDb(db);
      }
      await loadCmsInquiries();
    });
  });
}

function populateCmsSiteForm() {
  const { hero, contact } = state.data.site;
  document.getElementById('sHeroTitleAr').value = hero.titleAr;
  document.getElementById('sHeroTitleEn').value = hero.titleEn;
  document.getElementById('sHeroSubAr').value = hero.subtitleAr;
  document.getElementById('sHeroSubEn').value = hero.subtitleEn;
  document.getElementById('sAddressAr').value = contact.addressAr;
  document.getElementById('sAddressEn').value = contact.addressEn;
  document.getElementById('sMobile').value = contact.mobile;
  document.getElementById('sEmail').value = contact.email;
  document.getElementById('sPhones').value = (contact.phones || []).join(', ');
}

/* Event Bindings */
document.addEventListener('DOMContentLoaded', async () => {
  await fetchBootstrap();

  // Navbar scroll shadow & mobile menu
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 12);
  });
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });

  // Language switcher
  document.getElementById('langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    renderAll();
  });

  // Search & Brand Filter
  document.getElementById('portfolioSearch').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    state.visibleLimit = 12;
    renderPortfolio();
  });
  document.getElementById('brandFilter').addEventListener('change', (e) => {
    state.activeBrand = e.target.value;
    state.visibleLimit = 12;
    renderPortfolio();
  });
  document.getElementById('clearFiltersBtn').addEventListener('click', () => {
    state.activeCategory = 'all';
    state.activeBrand = 'all';
    state.searchQuery = '';
    document.getElementById('portfolioSearch').value = '';
    state.visibleLimit = 12;
    renderPortfolio();
  });
  document.getElementById('loadMoreBtn').addEventListener('click', () => {
    state.visibleLimit += 12;
    renderPortfolio();
  });

  // Lightbox controls
  document.getElementById('lightboxClose').addEventListener('click', () => {
    document.getElementById('lightboxModal').classList.add('hidden');
  });
  document.getElementById('lbPrev').addEventListener('click', () => {
    state.lightboxIndex = (state.lightboxIndex - 1 + state.filteredProjects.length) % state.filteredProjects.length;
    updateLightbox();
  });
  document.getElementById('lbNext').addEventListener('click', () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.filteredProjects.length;
    updateLightbox();
  });
  document.getElementById('lbRequestSimilar').addEventListener('click', () => {
    const item = state.filteredProjects[state.lightboxIndex];
    document.getElementById('lightboxModal').classList.add('hidden');
    if (item) {
      const svc = state.data.services.find((s) => s.id === item.category);
      if (svc) document.getElementById('qService').value = svc.nameEn;
      document.getElementById('qNotes').value =
        state.lang === 'ar'
          ? `أرغب في تنفيذ مشروع مشابه لـ: ${item.titleAr} (${item.client})`
          : `Interested in a similar execution to: ${item.titleEn} (${item.client})`;
    }
    document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
  });

  // Quote Form submission
  document.getElementById('quoteForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const payload = {
      name: form.name.value,
      company: form.company.value,
      phone: form.phone.value,
      email: form.email.value,
      service: form.service.value,
      quantity: form.quantity.value,
      notes: form.notes.value,
    };
    let ticket;
    if (state.backendMode === 'server') {
      const res = await fetch('api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      ticket = await res.json();
    } else {
      const db = getLocalDb();
      ticket = {
        id: `INQ-${new Date().getFullYear()}-${String((db.inquiries?.length || 0) + 1).padStart(2, '0')}`,
        ...payload,
        status: 'new',
        createdAt: new Date().toISOString(),
      };
      db.inquiries = [ticket, ...(db.inquiries || [])];
      saveLocalDb(db);
    }
    const fb = document.getElementById('quoteFeedback');
    fb.textContent = `${t('quoteSuccess')} ${ticket.id}`;
    fb.classList.remove('hidden');
    form.reset();
    showToast(`${t('quoteSuccess')} ${ticket.id}`);
  });

  // CMS Modal
  document.getElementById('openCmsBtn').addEventListener('click', openCmsModal);
  document.getElementById('cmsClose').addEventListener('click', () => {
    document.getElementById('cmsModal').classList.add('hidden');
  });

  document.querySelectorAll('.cms-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.cms-tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.cms-panel').forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.getAttribute('data-tab');
      const panelId = target === 'projects' ? 'cmsTabProjects' : target === 'inquiries' ? 'cmsTabInquiries' : 'cmsTabSite';
      document.getElementById(panelId).classList.add('active');
    });
  });

  // Image upload in CMS
  document.getElementById('pImageFile').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (state.backendMode === 'server') {
      const fd = new FormData();
      fd.append('image', file);
      const res = await fetch('api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (data.url) {
        document.getElementById('pImageUrl').value = data.url;
        showToast(state.lang === 'ar' ? 'تم رفع الصورة بنجاح' : 'Image uploaded!');
      }
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById('pImageUrl').value = reader.result;
        showToast(state.lang === 'ar' ? 'تم تجهيز الصورة محلياً' : 'Image loaded locally!');
      };
      reader.readAsDataURL(file);
    }
  });

  // Toggle PDF Media Library Picker
  document.getElementById('toggleLibraryPicker').addEventListener('click', async () => {
    const grid = document.getElementById('mediaPickerGrid');
    grid.classList.toggle('hidden');
    if (!state.mediaLibrary.length) {
      if (state.backendMode === 'server') {
        const res = await fetch('api/media');
        const data = await res.json();
        state.mediaLibrary = [...data.uploaded, ...data.library].slice(0, 60);
      } else {
        state.mediaLibrary = (state.data.mediaLibrary || state.data.projects.map((p) => p.image)).slice(0, 60);
      }
      grid.innerHTML = state.mediaLibrary
        .map((url) => `<img src="${assetUrl(url)}" data-url="${url}" loading="lazy" alt="" />`)
        .join('');
      grid.querySelectorAll('img').forEach((img) => {
        img.addEventListener('click', () => {
          grid.querySelectorAll('img').forEach((x) => x.classList.remove('selected'));
          img.classList.add('selected');
          document.getElementById('pImageUrl').value = img.getAttribute('data-url');
        });
      });
    }
  });

  // Save Project in CMS
  document.getElementById('cmsProjectForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const editId = document.getElementById('pEditId').value;
    const payload = {
      titleAr: document.getElementById('pTitleAr').value,
      titleEn: document.getElementById('pTitleEn').value || document.getElementById('pTitleAr').value,
      client: document.getElementById('pClient').value,
      brandKey: document.getElementById('pClient').value.split(' ')[0],
      category: document.getElementById('pCategory').value,
      specsAr: document.getElementById('pSpecsAr').value,
      specsEn: document.getElementById('pSpecsEn').value,
      image: document.getElementById('pImageUrl').value || 'assets/portfolio/p2_p4_53.jpg',
      featured: document.getElementById('pFeatured').checked,
    };
    if (state.backendMode === 'server') {
      const url = editId ? `api/projects/${editId}` : 'api/projects';
      const method = editId ? 'PUT' : 'POST';
      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } else {
      const db = getLocalDb();
      if (editId) {
        const idx = db.projects.findIndex((x) => x.id === editId);
        if (idx !== -1) db.projects[idx] = { ...db.projects[idx], ...payload, id: editId };
      } else {
        db.projects.unshift({ ...payload, id: `proj-${Date.now()}`, year: String(new Date().getFullYear()) });
      }
      saveLocalDb(db);
    }
    resetProjectForm();
    await fetchBootstrap();
    renderCmsProjectsList();
    showToast(t('savedToast'));
  });
  document.getElementById('cmsCancelEditBtn').addEventListener('click', resetProjectForm);

  // Save Site & Hero Settings in CMS
  document.getElementById('cmsSiteForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      hero: {
        titleAr: document.getElementById('sHeroTitleAr').value,
        titleEn: document.getElementById('sHeroTitleEn').value,
        subtitleAr: document.getElementById('sHeroSubAr').value,
        subtitleEn: document.getElementById('sHeroSubEn').value,
      },
      contact: {
        addressAr: document.getElementById('sAddressAr').value,
        addressEn: document.getElementById('sAddressEn').value,
        mobile: document.getElementById('sMobile').value,
        email: document.getElementById('sEmail').value,
        phones: document
          .getElementById('sPhones')
          .value.split(',')
          .map((x) => x.trim())
          .filter(Boolean),
      },
    };
    if (state.backendMode === 'server') {
      await fetch('api/site', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } else {
      const db = getLocalDb();
      db.site.hero = { ...db.site.hero, ...payload.hero };
      db.site.contact = { ...db.site.contact, ...payload.contact };
      saveLocalDb(db);
    }
    await fetchBootstrap();
    showToast(t('savedToast'));
  });

  // Reset Demo Data
  document.getElementById('resetDemoBtn').addEventListener('click', async () => {
    if (state.backendMode === 'server') {
      await fetch('api/reset-demo', { method: 'POST' });
    } else {
      localStorage.removeItem(LOCAL_DB_KEY);
    }
    await fetchBootstrap();
    renderCmsProjectsList();
    populateCmsSiteForm();
    await loadCmsInquiries();
    showToast(t('savedToast'));
  });
});
