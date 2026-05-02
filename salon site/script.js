/* =========================================
   RAJAE BEAUTY CENTRE — script.js
   ========================================= */

// ===== TRANSLATIONS =====
const T = {
  fr: {
    'nav.services':       'Services',
    'nav.offers':         'Offres',
    'nav.testimonials':   'Avis',
    'nav.vlogs':          'Vlogs',
    'nav.contact':        'Contact',
    'hero.badge':         'Salon de Beauté Premium',
    'hero.title1':        'Révélez Votre',
    'hero.title2':        'Beauté Naturelle',
    'hero.subtitle':      'Une expérience beauté unique au cœur du Maroc',
    'hero.cta1':          'Prendre RDV',
    'hero.cta2':          'Découvrir',
    'hero.stat1':         'Clientes Satisfaites',
    'hero.stat2':         "Ans d'Expérience",
    'hero.stat3':         'Note Moyenne',
    'services.tag':       'Nos Prestations',
    'services.title':     "Services d'Excellence",
    'services.subtitle':  'Des soins premium adaptés à votre beauté',
    'services.book':      'Réserver →',
    'services.hair.title':'Coiffure',
    'services.hair.desc': 'Coupes, colorations, lissages et coiffures de mariage réalisés par nos expertes',
    'services.hair.item1':'Coupe & Brushing',
    'services.hair.item2':'Coloration',
    'services.hair.item3':'Lissage Brésilien',
    'services.hair.item4':'Coiffure Mariée',
    'services.makeup.title':'Maquillage',
    'services.makeup.desc':'Du naturel au glamour, sublimez votre regard pour chaque occasion',
    'services.makeup.item1':'Maquillage Jour',
    'services.makeup.item2':'Maquillage Soirée',
    'services.makeup.item3':'Maquillage Mariée',
    'services.makeup.item4':'Sourcils Threading',
    'services.nails.title':'Onglerie',
    'services.nails.desc': 'Manucure, pédicure et nail art pour des ongles parfaits et durables',
    'services.nails.item1':'Manucure Classique',
    'services.nails.item2':'Pédicure Complète',
    'services.nails.item3':'Pose Gel / Résine',
    'services.nails.item4':'Nail Art',
    'services.hammam.title':'Hammam Marocain',
    'services.hammam.badge':'Signature',
    'services.hammam.desc': 'Rituels authentiques inspirés de la tradition marocaine millénaire',
    'services.hammam.item1':'Hammam Classique',
    'services.hammam.item2':'Hammam Royal',
    'services.hammam.item3':'Soin Argan Premium',
    'services.hammam.item4':'Forfait Mariée',
    'offers.tag':           'Promotions',
    'offers.title':         'Offres Spéciales',
    'offers.subtitle':      'Profitez de nos promotions exclusives',
    'offers.new':           'Nouveau',
    'offers.hot':           'Populaire',
    'offers.cta':           'Réserver',
    'offers.bridal.title':  'Forfait Mariée Complet',
    'offers.bridal.desc':   'Coiffure + Maquillage + Hammam + Onglerie',
    'offers.weekend.title': 'Offre Week-end',
    'offers.weekend.desc':  '−20% sur tous les soins Hammam le samedi',
    'offers.duo.title':     'Offre Duo Amies',
    'offers.duo.desc':      'Venez à 2, bénéficiez de −15% sur vos prestations',
    'offers.monthly.title': 'Abonnement Mensuel',
    'offers.monthly.desc':  '4 séances Hammam par mois à tarif préférentiel',
    'testimonials.tag':     'Avis Clients',
    'testimonials.title':   'Ce que Disent nos Clientes',
    't1.text': "\"Un salon d'exception ! Le hammam marocain est une véritable expérience de luxe. Personnel professionnel et attentionné. Je recommande vivement !\"",
    't1.name': 'Fatima Zahra Benali',
    't1.role': 'Cliente Fidèle',
    't2.text': "\"J'ai fait mon maquillage de mariage ici et c'était absolument parfait. Rajae est une vraie artiste ! Toutes mes invitées m'ont complimentée.\"",
    't2.name': 'Salma Ouazzani',
    't2.role': 'Mariée Comblée',
    't3.text': "\"La meilleure onglerie de la ville ! Mes ongles durent 3 semaines sans problème. Ambiance magnifique et prix très raisonnables.\"",
    't3.name': 'Meryem Alaoui',
    't3.role': 'Cliente Régulière',
    't4.text': "\"Je viens pour mes colorations depuis 2 ans. Résultat toujours impeccable et mes cheveux restent en parfaite santé. Le meilleur salon !\"",
    't4.name': 'Khadija Chakir',
    't4.role': 'Cliente depuis 2 ans',
    't5.text': "\"Le forfait mariée était au-delà de mes espérances. Toute l'équipe s'est surpassée pour que je sois parfaite le jour J. Merci !\"",
    't5.name': 'Nadia Benhida',
    't5.role': 'Mariée Heureuse',
    'vlogs.tag':      'Journal du Salon',
    'vlogs.title':    'Nos Vlogs Beauté',
    'vlogs.subtitle': 'Tutoriels, coulisses et tendances beauté',
    'vlogs.cat1':     'Maquillage',
    'vlogs.cat2':     'Hammam',
    'vlogs.cat3':     'Onglerie',
    'vlogs.1.title':  'Tuto Maquillage Mariée 2024',
    'vlogs.1.desc':   'Look glamour parfait pour le grand jour',
    'vlogs.2.title':  'Rituel Hammam Marocain',
    'vlogs.2.desc':   'Les secrets du hammam traditionnel',
    'vlogs.3.title':  'Nail Art Tendance Printemps',
    'vlogs.3.desc':   'Les designs les plus demandés du moment',
    'vlogs.instagram':'Suivre sur Instagram',
    'contact.tag':        'Localisation',
    'contact.title':      'Nous Trouver',
    'contact.whatsapp':   'WhatsApp / Téléphone',
    'contact.hours':      "Horaires d'Ouverture",
    'contact.hours.val':  'Lundi – Samedi : 9h00 – 20h00',
    'contact.hours.sun':  'Dimanche : Sur rendez-vous',
    'contact.address':    'Adresse',
    'contact.address.val':'Maroc',
    'contact.itinerary':  "Obtenir l'itinéraire →",
    'contact.cta':        'Prendre Rendez-Vous',
    'contact.openMaps':   'Ouvrir dans Google Maps',
    'footer.tagline':     "L'élégance marocaine à votre service",
    'footer.nav':         'Navigation',
    'footer.contact':     'Contact',
    'footer.hours':       'Lun–Sam : 9h–20h',
    'footer.rights':      'Tous droits réservés',
    'wa.label':           'Prendre RDV',
  },

  ar: {
    'nav.services':       'خدماتنا',
    'nav.offers':         'العروض',
    'nav.testimonials':   'آراء العملاء',
    'nav.vlogs':          'مقاطع الفيديو',
    'nav.contact':        'تواصل معنا',
    'hero.badge':         'صالون تجميل فاخر',
    'hero.title1':        'اكتشفي',
    'hero.title2':        'جمالك الطبيعي',
    'hero.subtitle':      'تجربة تجميل استثنائية في قلب المغرب',
    'hero.cta1':          'احجزي موعدك',
    'hero.cta2':          'اكتشفي',
    'hero.stat1':         'عميلة راضية',
    'hero.stat2':         'سنوات خبرة',
    'hero.stat3':         'متوسط التقييم',
    'services.tag':       'خدماتنا',
    'services.title':     'خدمات متميزة',
    'services.subtitle':  'عناية فائقة تليق بجمالك',
    'services.book':      'احجزي ←',
    'services.hair.title':'تصفيف الشعر',
    'services.hair.desc': 'قص وصبغ وفرد وتسريحات الأعراس على يد خبيراتنا',
    'services.hair.item1':'قص وبرشاج',
    'services.hair.item2':'صباغة الشعر',
    'services.hair.item3':'فرد برازيلي',
    'services.hair.item4':'تسريحة العروس',
    'services.makeup.title':'المكياج',
    'services.makeup.desc': 'من الإطلالة الطبيعية إلى الجلامور، أبرزي جمالك لكل مناسبة',
    'services.makeup.item1':'مكياج نهاري',
    'services.makeup.item2':'مكياج سهرة',
    'services.makeup.item3':'مكياج العروس',
    'services.makeup.item4':'تشكيل الحواجب',
    'services.nails.title':'العناية بالأظافر',
    'services.nails.desc': 'مانيكير وباديكير وفن الأظافر لأظافر مثالية ودائمة',
    'services.nails.item1':'مانيكير كلاسيكي',
    'services.nails.item2':'باديكير كامل',
    'services.nails.item3':'تركيب جيل / رزين',
    'services.nails.item4':'نيل آرت',
    'services.hammam.title':'الحمام المغربي',
    'services.hammam.badge':'مميز',
    'services.hammam.desc': 'طقوس أصيلة للعناية مستوحاة من التراث المغربي العريق',
    'services.hammam.item1':'حمام كلاسيكي',
    'services.hammam.item2':'حمام ملكي',
    'services.hammam.item3':'علاج بزيت الأرگان',
    'services.hammam.item4':'باقة العروس',
    'offers.tag':           'العروض الخاصة',
    'offers.title':         'عروض لا تُفوَّت',
    'offers.subtitle':      'استفيدي من عروضنا الحصرية',
    'offers.new':           'جديد',
    'offers.hot':           'الأكثر طلبًا',
    'offers.cta':           'احجزي الآن',
    'offers.bridal.title':  'باقة العروس الشاملة',
    'offers.bridal.desc':   'تصفيف + مكياج + حمام + أظافر',
    'offers.weekend.title': 'عرض نهاية الأسبوع',
    'offers.weekend.desc':  'خصم 20٪ على جميع خدمات الحمام يوم السبت',
    'offers.duo.title':     'عرض الثنائي',
    'offers.duo.desc':      'تعالي مع صديقتك واستمتعا بخصم 15٪',
    'offers.monthly.title': 'اشتراك شهري',
    'offers.monthly.desc':  '4 جلسات حمام في الشهر بسعر مميز',
    'testimonials.tag':     'آراء عملاءنا',
    'testimonials.title':   'ماذا تقول عميلاتنا',
    't1.text': '«صالون رائع! الحمام المغربي تجربة فاخرة حقيقية. الفريق محترف ومهتم جدًا. أوصي به بشدة!»',
    't1.name': 'فاطمة زهراء بنعلي',
    't1.role': 'عميلة وفية',
    't2.text': '«قمت بمكياج زفافي هنا وكان مثاليًا تمامًا. رجاء فنانة حقيقية! كل مدعوياتي أطروني.»',
    't2.name': 'سلمى وزاني',
    't2.role': 'عروس سعيدة',
    't3.text': '«أفضل مكان للأظافر في المدينة! أظافري تدوم 3 أسابيع بدون أي مشكلة. الأجواء رائعة والأسعار معقولة.»',
    't3.name': 'مريم العلوي',
    't3.role': 'عميلة منتظمة',
    't4.text': '«أتردد هنا لصبغة شعري منذ سنتين. النتيجة دائمًا مثالية وشعري يبقى بصحة ممتازة. حقًا أفضل صالون!»',
    't4.name': 'خديجة شاكر',
    't4.role': 'عميلة منذ سنتين',
    't5.text': '«باقة العروس كانت فوق توقعاتي. الفريق بذل قصارى جهده لأكون مثالية في يومي الكبير. شكرًا رجاء بيوتي!»',
    't5.name': 'نادية بنهيدة',
    't5.role': 'عروس سعيدة',
    'vlogs.tag':      'مجلة الصالون',
    'vlogs.title':    'مقاطع الجمال',
    'vlogs.subtitle': 'دروس، كواليس وأحدث صيحات التجميل',
    'vlogs.cat1':     'مكياج',
    'vlogs.cat2':     'حمام',
    'vlogs.cat3':     'أظافر',
    'vlogs.1.title':  'درس مكياج العروس 2024',
    'vlogs.1.desc':   'إطلالة جلامور ليومك الكبير',
    'vlogs.2.title':  'طقوس الحمام المغربي',
    'vlogs.2.desc':   'أسرار الحمام التقليدي الأصيل',
    'vlogs.3.title':  'نيل آرت ربيع 2024',
    'vlogs.3.desc':   'أكثر التصاميم طلبًا هذا الموسم',
    'vlogs.instagram':'تابعونا على إنستغرام',
    'contact.tag':        'موقعنا',
    'contact.title':      'كيف تجدوننا',
    'contact.whatsapp':   'واتساب / الهاتف',
    'contact.hours':      'ساعات العمل',
    'contact.hours.val':  'الإثنين – السبت: 9:00 – 20:00',
    'contact.hours.sun':  'الأحد: بموعد مسبق',
    'contact.address':    'العنوان',
    'contact.address.val':'المغرب',
    'contact.itinerary':  'الحصول على الاتجاهات ←',
    'contact.cta':        'احجزي موعدك',
    'contact.openMaps':   'فتح في خرائط Google',
    'footer.tagline':     'الأناقة المغربية في خدمتك',
    'footer.nav':         'روابط سريعة',
    'footer.contact':     'تواصل معنا',
    'footer.hours':       'الإث–السبت: 9–20',
    'footer.rights':      'جميع الحقوق محفوظة',
    'wa.label':           'احجزي موعدك',
  }
};

// ===== LANGUAGE ENGINE =====
let lang = localStorage.getItem('rbc_lang') || 'fr';

function applyLanguage(l) {
  lang = l;
  const root = document.getElementById('html-root');
  root.setAttribute('lang', l);
  root.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
  document.body.classList.toggle('rtl', l === 'ar');
  document.getElementById('lang-label').textContent = l === 'ar' ? 'Français' : 'العربية';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (T[l] && T[l][key] !== undefined) el.textContent = T[l][key];
  });

  // Update WhatsApp offer links
  const waMessages = {
    fr: [
      "Je suis intéressée par le Forfait Mariée",
      "Je veux l'offre week-end hammam",
      "Je veux l'offre duo amies",
      "Je veux l'abonnement mensuel hammam"
    ],
    ar: [
      "أريد الاستفسار عن باقة العروس",
      "أريد الاستفادة من عرض نهاية الأسبوع",
      "أريد عرض الثنائي",
      "أريد الاشتراك الشهري"
    ]
  };
  document.querySelectorAll('.btn-offer').forEach((btn, i) => {
    const msg = waMessages[l][i] || waMessages[l][0];
    btn.href = `https://wa.me/212680029640?text=${encodeURIComponent(msg)}`;
  });

  localStorage.setItem('rbc_lang', l);
}

function toggleLanguage() {
  applyLanguage(lang === 'fr' ? 'ar' : 'fr');
}

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ===== MOBILE MENU =====
const navMenu = document.getElementById('nav-menu');
const hamburger = document.getElementById('hamburger');

function toggleMenu() {
  const open = navMenu.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function closeMenu() {
  navMenu.classList.remove('open');
  hamburger.classList.remove('open');
  document.body.style.overflow = '';
}

navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// Close on backdrop click
navMenu.addEventListener('click', e => {
  if (e.target === navMenu) closeMenu();
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 8;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    closeMenu();
  });
});

// ===== SCROLL ANIMATIONS (lightweight IntersectionObserver) =====
function initAOS() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      const delay = parseInt(target.dataset.aosDelay || 0);
      setTimeout(() => target.classList.add('aos-animate'), delay);
      obs.unobserve(target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-aos]').forEach(el => obs.observe(el));
}

// ===== NAVBAR LINK ACTIVE STATE =====
function setActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + navbar.offsetHeight + 20;
  sections.forEach(sec => {
    const link = navMenu.querySelector(`a[href="#${sec.id}"]`);
    if (!link) return;
    const active = scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight;
    link.style.color = active ? 'var(--gold-300)' : '';
  });
}
window.addEventListener('scroll', setActiveNav, { passive: true });

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(lang);
  initAOS();
  setActiveNav();
});

window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  // Re-trigger AOS for elements already in viewport on load
  document.querySelectorAll('[data-aos]:not(.aos-animate)').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      const delay = parseInt(el.dataset.aosDelay || 0);
      setTimeout(() => el.classList.add('aos-animate'), delay);
    }
  });
});
