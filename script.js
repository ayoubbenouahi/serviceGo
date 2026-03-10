const LANG_KEY = 'servicego_presentation_lang';

const translations = {
  en: {
    meta_title: 'ServiceGo - Project Presentation',
    meta_description:
      'ServiceGo presentation website: mobile app, admin dashboard, and backend platform overview.',
    menu_label: 'Open menu',
    nav_about: 'About',
    nav_features: 'Features',
    nav_stack: 'Stack',
    nav_flow: 'Workflow',
    nav_contact: 'Contact',
    hero_eyebrow: 'Service Marketplace Platform',
    hero_title_html:
      'One ecosystem for <span>clients</span>, <span>workers</span>, and <span>admins</span>.',
    hero_desc:
      'ServiceGo is a full platform where clients request local services, workers manage orders in real time, and admins monitor quality, verification, and operations.',
    hero_btn_features: 'Explore Features',
    hero_btn_flow: 'See User Flow',
    snapshot_title: 'Project Snapshot',
    kpi_modules: 'Main modules',
    kpi_endpoints: 'Core endpoints',
    kpi_controls: 'Admin controls',
    kpi_realtime: 'Real-time focused',
    about_eyebrow: 'Project Vision',
    about_title: 'What ServiceGo Solves',
    about_client_title: 'Client side',
    about_client_desc:
      'Simple service discovery, order tracking, map support, live chat, rating, and secure account profile.',
    about_worker_title: 'Worker side',
    about_worker_desc:
      'Service publishing, pending order actions, customer communication, pricing updates, and completion flow.',
    about_admin_title: 'Admin side',
    about_admin_desc:
      'User management, CIN moderation, service types control, account activation, audit visibility, and exports.',
    features_eyebrow: 'Key Features',
    features_title: 'Core Capabilities',
    f1_title: 'Auth and roles',
    f1_desc:
      'Client, worker, and admin role-based experience with protected routes and account controls.',
    f2_title: 'Order lifecycle',
    f2_desc:
      'Pending - accepted - done_by_worker - completed/cancelled with business rules per state.',
    f3_title: 'Real-time interactions',
    f3_desc:
      'Order chat with live updates, message notifications, and dynamic price negotiation support.',
    f4_title: 'Verification and trust',
    f4_desc: 'CIN upload, moderation history, accept/reject logic, and profile quality visibility.',
    stack_eyebrow: 'Architecture',
    stack_title: 'Tech Stack',
    stack_app_title: 'Mobile App',
    stack_app_desc: 'React Native + Expo Router, modern UI components, map and media integrations.',
    stack_admin_title: 'Admin Dashboard',
    stack_admin_desc: 'Angular standalone components with filtering, pagination, moderation and analytics.',
    stack_backend_title: 'Backend API',
    stack_backend_desc: 'Node.js + Express + MongoDB, role middleware, service/order routes, and notifications.',
    flow_eyebrow: 'Platform Workflow',
    flow_title: 'How a Service Request Moves',
    flow_1: 'Client browses services and places an order with location and issue details.',
    flow_2: 'Worker receives notification, reviews request, then accepts or rejects.',
    flow_3: 'Client and worker use chat to align on task details and price.',
    flow_4: 'Worker marks task done; client confirms completion and submits rating.',
    flow_5: 'Admin monitors quality, user verification, and platform integrity.',
    cta_title: 'ServiceGo is ready for demo and iteration.',
    cta_desc: 'Next steps can include deployment, payment integration, and advanced analytics.',
    cta_btn: 'Back to Top',
    footer_copy: 'ServiceGo Presentation - 2026',
  },
  fr: {
    meta_title: 'ServiceGo - Presentation du projet',
    meta_description:
      'Site de presentation ServiceGo: application mobile, dashboard admin et architecture backend.',
    menu_label: 'Ouvrir le menu',
    nav_about: 'A propos',
    nav_features: 'Fonctionnalites',
    nav_stack: 'Technologies',
    nav_flow: 'Workflow',
    nav_contact: 'Contact',
    hero_eyebrow: 'Plateforme de services locale',
    hero_title_html:
      'Un seul ecosysteme pour les <span>clients</span>, les <span>workers</span> et les <span>admins</span>.',
    hero_desc:
      'ServiceGo est une plateforme complete ou les clients demandent des services, les workers gerent les commandes en temps reel, et les admins pilotent la qualite et la verification.',
    hero_btn_features: 'Voir les fonctionnalites',
    hero_btn_flow: 'Voir le parcours utilisateur',
    snapshot_title: 'Apercu du projet',
    kpi_modules: 'Modules principaux',
    kpi_endpoints: 'Endpoints coeur',
    kpi_controls: 'Controles admin',
    kpi_realtime: 'Oriente temps reel',
    about_eyebrow: 'Vision projet',
    about_title: 'Ce que ServiceGo resout',
    about_client_title: 'Cote client',
    about_client_desc:
      'Decouverte de services, suivi des commandes, support map, chat live, rating et profil securise.',
    about_worker_title: 'Cote worker',
    about_worker_desc:
      'Publication de services, actions sur commandes pending, communication client et mise a jour prix.',
    about_admin_title: 'Cote admin',
    about_admin_desc:
      'Gestion utilisateurs, moderation CIN, controle des types de service, activation compte et audits.',
    features_eyebrow: 'Fonctionnalites cles',
    features_title: 'Capacites principales',
    f1_title: 'Authentification et roles',
    f1_desc: 'Experience par role (client, worker, admin) avec routes protegees et controle de compte.',
    f2_title: 'Cycle de commande',
    f2_desc: 'Pending - accepted - done_by_worker - completed/cancelled avec regles metier claires.',
    f3_title: 'Interactions temps reel',
    f3_desc: 'Chat de commande, notifications et negociation dynamique du prix.',
    f4_title: 'Verification et confiance',
    f4_desc: 'Upload CIN, historique de moderation, accept/reject et visibilite de qualite profil.',
    stack_eyebrow: 'Architecture',
    stack_title: 'Stack technique',
    stack_app_title: 'Application mobile',
    stack_app_desc: 'React Native + Expo Router, composants UI modernes, map et media.',
    stack_admin_title: 'Dashboard admin',
    stack_admin_desc: 'Angular standalone avec filtrage, pagination, moderation et analytics.',
    stack_backend_title: 'API backend',
    stack_backend_desc: 'Node.js + Express + MongoDB, middleware de roles et routes service/commande.',
    flow_eyebrow: 'Workflow plateforme',
    flow_title: 'Comment une demande avance',
    flow_1: 'Le client consulte les services et cree une commande avec localisation et details.',
    flow_2: 'Le worker recoit une notification, analyse la demande puis accepte ou refuse.',
    flow_3: 'Client et worker discutent via chat pour clarifier le besoin et le prix.',
    flow_4: 'Le worker marque termine, puis le client confirme et note le service.',
    flow_5: 'L admin suit la qualite, la verification et l integrite globale de la plateforme.',
    cta_title: 'ServiceGo est pret pour la demo et les prochaines iterations.',
    cta_desc: 'Les prochaines etapes peuvent inclure deploiement, paiement et analytics avances.',
    cta_btn: 'Retour en haut',
    footer_copy: 'Presentation ServiceGo - 2026',
  },
  ar: {
    meta_title: 'ServiceGo - عرض المشروع',
    meta_description:
      'موقع عرض مشروع ServiceGo: تطبيق الهاتف، لوحة الإدارة، وبنية الخلفية.',
    menu_label: 'فتح القائمة',
    nav_about: 'حول المشروع',
    nav_features: 'المميزات',
    nav_stack: 'التقنيات',
    nav_flow: 'سير العمل',
    nav_contact: 'تواصل',
    hero_eyebrow: 'منصة خدمات محلية',
    hero_title_html:
      'منظومة واحدة تجمع <span>العملاء</span> و<span>العمال</span> و<span>الإدارة</span>.',
    hero_desc:
      'ServiceGo منصة متكاملة: العميل يطلب الخدمة، العامل يدير الطلبات بشكل فوري، والإدارة تراقب الجودة والتحقق والعمليات.',
    hero_btn_features: 'اكتشف المميزات',
    hero_btn_flow: 'شاهد رحلة المستخدم',
    snapshot_title: 'ملخص المشروع',
    kpi_modules: 'الوحدات الرئيسية',
    kpi_endpoints: 'واجهات API الأساسية',
    kpi_controls: 'أدوات الإدارة',
    kpi_realtime: 'تركيز على الزمن الحقيقي',
    about_eyebrow: 'رؤية المشروع',
    about_title: 'ما الذي يحله ServiceGo',
    about_client_title: 'جهة العميل',
    about_client_desc:
      'اكتشاف الخدمات، تتبع الطلبات، دعم الخريطة، دردشة مباشرة، تقييم، وملف شخصي آمن.',
    about_worker_title: 'جهة العامل',
    about_worker_desc:
      'نشر الخدمات، التعامل مع الطلبات المعلقة، التواصل مع العميل، وتحديث السعر حتى الإكمال.',
    about_admin_title: 'جهة الإدارة',
    about_admin_desc:
      'إدارة المستخدمين، مراجعة CIN، التحكم في أنواع الخدمات، تفعيل الحسابات، والتقارير الرقابية.',
    features_eyebrow: 'المميزات الأساسية',
    features_title: 'القدرات الرئيسية',
    f1_title: 'التسجيل والصلاحيات',
    f1_desc: 'تجربة حسب الدور (عميل، عامل، إدارة) مع حماية المسارات والتحكم بالحساب.',
    f2_title: 'دورة الطلب',
    f2_desc: 'معلق - مقبول - منجز من العامل - مكتمل/ملغى مع قواعد واضحة لكل حالة.',
    f3_title: 'تفاعل لحظي',
    f3_desc: 'دردشة الطلب، إشعارات فورية، وإمكانية تفاوض ديناميكي على السعر.',
    f4_title: 'التحقق والثقة',
    f4_desc: 'رفع بطاقة CIN، سجل المراجعة، قبول/رفض، وإظهار جودة الملف الشخصي.',
    stack_eyebrow: 'الهيكلة',
    stack_title: 'الحزمة التقنية',
    stack_app_title: 'تطبيق الهاتف',
    stack_app_desc: 'React Native + Expo Router مع واجهات حديثة ودعم الخرائط والوسائط.',
    stack_admin_title: 'لوحة الإدارة',
    stack_admin_desc: 'Angular standalone مع فلترة، تقسيم صفحات، مراقبة وتحليلات.',
    stack_backend_title: 'الخلفية API',
    stack_backend_desc: 'Node.js + Express + MongoDB مع صلاحيات أدوار ومسارات خدمات وطلبات.',
    flow_eyebrow: 'سير عمل المنصة',
    flow_title: 'كيف يتحرك طلب الخدمة',
    flow_1: 'العميل يستعرض الخدمات ثم ينشئ طلباً مع الموقع والتفاصيل.',
    flow_2: 'العامل يتلقى إشعاراً ويراجع الطلب ثم يقبل أو يرفض.',
    flow_3: 'العميل والعامل يتواصلان عبر الدردشة لتحديد التفاصيل والسعر.',
    flow_4: 'العامل يحدد الإنجاز، ثم العميل يؤكد الإكمال ويضع التقييم.',
    flow_5: 'الإدارة تراقب الجودة، التحقق، واستقرار المنصة.',
    cta_title: 'ServiceGo جاهز للعرض والتطوير القادم.',
    cta_desc: 'الخطوات التالية يمكن أن تشمل النشر، الدفع الإلكتروني، وتحليلات متقدمة.',
    cta_btn: 'الرجوع للأعلى',
    footer_copy: 'عرض ServiceGo - 2026',
  },
};

const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
const langButtons = Array.from(document.querySelectorAll('.lang-btn'));
const revealEls = Array.from(document.querySelectorAll('.reveal'));
const counterEls = Array.from(document.querySelectorAll('[data-count]'));

const getSavedLanguage = () => {
  try {
    const lang = localStorage.getItem(LANG_KEY);
    if (lang && translations[lang]) {
      return lang;
    }
  } catch (_err) {
    // Ignore localStorage access issues.
  }
  return 'en';
};

const saveLanguage = (lang) => {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (_err) {
    // Ignore localStorage access issues.
  }
};

const applyLanguage = (lang) => {
  const dict = translations[lang] || translations.en;
  const isArabic = lang === 'ar';

  document.documentElement.lang = lang;
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr';

  document.title = dict.meta_title;
  const pageTitleEl = document.getElementById('pageTitle');
  if (pageTitleEl) pageTitleEl.textContent = dict.meta_title;
  const metaDescriptionEl = document.getElementById('metaDescription');
  if (metaDescriptionEl) metaDescriptionEl.setAttribute('content', dict.meta_description);
  if (menuToggle) menuToggle.setAttribute('aria-label', dict.menu_label);

  const textNodes = Array.from(document.querySelectorAll('[data-i18n]'));
  textNodes.forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (key && dict[key]) {
      node.textContent = dict[key];
    }
  });

  const htmlNodes = Array.from(document.querySelectorAll('[data-i18n-html]'));
  htmlNodes.forEach((node) => {
    const key = node.getAttribute('data-i18n-html');
    if (key && dict[key]) {
      node.innerHTML = dict[key];
    }
  });

  langButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  saveLanguage(lang);
};

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    siteNav.classList.toggle('open');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => siteNav.classList.remove('open'));
  });
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const lang = btn.getAttribute('data-lang') || 'en';
    applyLanguage(lang);
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealEls.forEach((el, index) => {
  el.style.transitionDelay = `${index * 45}ms`;
  revealObserver.observe(el);
});

const animateCounter = (el) => {
  const target = Number(el.getAttribute('data-count') || 0);
  const start = performance.now();
  const duration = 900;

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const value = Math.floor(progress * target);
    el.textContent = String(value);
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = String(target);
    }
  };

  requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.4 }
);

counterEls.forEach((el) => counterObserver.observe(el));

const sectionEls = Array.from(document.querySelectorAll('section[id]'));
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const currentId = entry.target.getAttribute('id');
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle('active', active);
      });
    });
  },
  { threshold: 0.5 }
);

sectionEls.forEach((section) => sectionObserver.observe(section));

applyLanguage(getSavedLanguage());
