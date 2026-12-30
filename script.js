document.getElementById('year').textContent = new Date().getFullYear();
const burger = document.getElementById('burger');
const nav = document.getElementById('mainNav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

// Reveal on scroll + price counters (respect reduced motion)
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = document.querySelectorAll('.section-head,.service,.work-card,.price-card,.process-grid li,.about-grid > div,.about-card,.contact-inner > div,.hero-copy,.hero-panel');
revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.setProperty('--reveal-delay', `${(i % 3) * 90}ms`);
});
function animateCounter(el) {
  const target = Number(el.dataset.count || 0);
  if (prefersReduced || !target) { el.textContent = target.toLocaleString('en-US'); return; }
  const start = performance.now(), dur = 1100;
  const tick = now => {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString('en-US');
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
if ('IntersectionObserver' in window && !prefersReduced) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        e.target.querySelectorAll?.('.counter').forEach(animateCounter);
        if (e.target.classList.contains('counter')) animateCounter(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-visible'));
  document.querySelectorAll('.counter').forEach(animateCounter);
}

// Arabic / English toggle. Arabic is the source text in index.html;
// English is applied from this dictionary and dir/lang switch with it.
const EN = {
"devspark — تطوير المواقع والتطبيقات":"devspark — Website and App Development",
"devspark: تطوير مواقع إلكترونية ومتاجر وتطبيقات جوال وأنظمة حجز للشركات وأصحاب الأعمال في مصر.":"devspark: websites, online stores, mobile apps and booking systems for companies and business owners in Egypt.",
"الخدمات":"Services","الأعمال":"Work","الأسعار":"Pricing","منهجية العمل":"Process","نبذة":"About","التواصل":"Contact",
"تواصل عبر واتساب":"Contact on WhatsApp","القائمة":"Menu","تطوير المواقع والتطبيقات":"Website and App Development",
"مواقع وتطبيقات مصممة لتنظيم أعمالك واستقبال طلبات عملائك":"Websites and apps designed to organize your business and receive your customers' orders",
"نطوّر للشركات وأصحاب الأنشطة التجارية مواقع إلكترونية ومتاجر وتطبيقات جوال تعرض المنتجات والخدمات بوضوح، وتتيح للعميل إرسال الطلب أو الحجز مباشرة، مع لوحة متابعة منظمة لصاحب النشاط.":"We build websites, online stores and mobile apps for companies and business owners that present products and services clearly, let customers place orders or bookings directly, and give the owner an organized dashboard to follow up.",
"طلب استشارة":"Request a consultation","الاطلاع على الأعمال":"View our work",
"عرض بداية العام: أسعار تبدأ من 2,500 جنيه مصري لفترة محدودة.":"New Year offer: prices start from EGP 2,500 for a limited time.",
"مواقع، متاجر إلكترونية، تطبيقات جوال، أنظمة حجز":"Websites, online stores, mobile apps, booking systems",
"نطاق العمل":"Coverage","مصر، والعمل عن بُعد مع العملاء في أي مكان":"Egypt, working remotely with clients anywhere",
"واتساب وبريد إلكتروني، ورد مباشر من المطوّر":"WhatsApp and email, with a direct reply from the developer",
"خدمات تطوير متكاملة للأنشطة التجارية":"Complete development services for businesses",
"تُحدَّد الخدمة المناسبة وفق طبيعة النشاط وحجم المنتجات أو الخدمات وطريقة استقبال الطلبات.":"The right service is chosen according to the nature of the business, the range of products or services, and how orders are received.",
"موقع عرض المنتجات واستقبال الطلبات":"Product showcase website with order intake",
"عرض المنتجات بالصور والأسعار والمقاسات والألوان، مع نموذج طلب واضح يصل إلى صاحب النشاط ببيانات العميل كاملة.":"Products shown with photos, prices, sizes and colors, with a clear order form that reaches the owner with the customer's full details.",
"متجر إلكتروني":"Online store",
"تصنيفات للمنتجات وسلة شراء وإتمام طلب، مع لوحة إدارة لإضافة المنتجات وتعديلها ومتابعة الطلبات الواردة.":"Product categories, a shopping cart and checkout, with an admin panel to add and edit products and follow incoming orders.",
"تطبيق جوال":"Mobile app",
"تطبيق لأجهزة أندرويد وآيفون لعرض المنتجات أو الخدمات واستقبال الطلبات والحجوزات، مع إشعارات للعملاء.":"An Android and iPhone app to present products or services and receive orders and bookings, with customer notifications.",
"نظام حجز المواعيد":"Appointment booking system",
"حجز إلكتروني للورش والعيادات والصالونات والخدمات ذات المواعيد، مع عرض المواعيد المتاحة وتأكيد الحجز.":"Online booking for workshops, clinics, salons and appointment-based services, showing available times with booking confirmation.",
"الموقع التعريفي للشركات":"Corporate profile website",
"صفحات تعريفية بالشركة وخدماتها وأعمالها وبيانات التواصل، بصياغة رسمية وتصميم متجاوب مع جميع الأجهزة.":"Profile pages presenting the company, its services, work and contact details, in formal copy with a design responsive on all devices.",
"المحتوى البصري للصفحات":"Visual content for social pages",
"تصميم منشورات ومواد بصرية لصفحات التواصل الاجتماعي اعتمادًا على صور المنتجات الفعلية وهوية النشاط.":"Posts and visual materials for social media pages, based on real product photos and the business identity.",
"نماذج مختارة من الأعمال المنفذة":"Selected completed work",
"تطبيق جوال — طلبات الطعام":"Mobile app — Food ordering",
"تطبيق لطلب الطعام يعرض الأصناف بالصور والأسعار والتقييمات، ويتيح للعميل تخصيص طلبه من حيث المكونات والإضافات والحجم قبل إتمام الطلب، بما يقلل الأخطاء ويسرّع عملية الطلب على المطعم والعميل معًا.":"A food ordering app showing items with photos, prices and ratings, letting customers customize ingredients, extras and portion size before checkout, reducing errors and speeding up ordering for both restaurant and customer.",
"نظام إدارة — ورش وسيارات":"Management system — Workshops and cars",
"نظام لإدارة أعمال الورش ومراكز خدمة السيارات، يتابع السيارات المستلمة وحالة كل سيارة ومواعيد التسليم والتكلفة التقديرية، مع سجل كامل للعملاء وتنبيهات بالمواعيد، لتنظيم العمل اليومي وتقليل التأخير.":"A system for managing workshops and car service centers, tracking received cars, each car's status, delivery dates and estimated cost, with a full customer record and appointment alerts to organize daily work and reduce delays.",
"تطبيق جوال — محتوى وحضور":"Mobile app — Content and attendance",
"تطبيق عربي لعرض المحتوى اليومي والمسابقات ومتابعة الحضور والتقدم والنقاط، بواجهة واضحة تناسب المستخدمين من مختلف الأعمار، ويسهّل على الإدارة متابعة المشاركة والنتائج.":"An Arabic app presenting daily content and competitions and tracking attendance, progress and points, with a clear interface for users of all ages and easier follow-up for management.",
"تطبيق جوال — متجر كتب":"Mobile app — Bookstore",
"تطبيق لمتجر كتب يعرض الكتب الأكثر مبيعًا بأغلفتها وأسعارها، مع بحث سريع وسلة شراء، ليصل القارئ إلى الكتاب المطلوب ويشتريه بخطوات مختصرة وواضحة.":"A bookstore app showing best-selling books with covers and prices, fast search and a shopping cart, so readers find and buy the book they want in a few clear steps.",
"موقع شركة — قطاع صناعي":"Company website — Industrial sector",
"أعمال رقمية لشركة متخصصة في طلمبات الحريق والمعدات الصناعية، شملت الموقع التعريفي بالشركة ومنتجاتها وطلبات عروض الأسعار، ومواد بصرية لصفحات التواصل، وتنظيم مستندات وعروض الشركة بصيغة رسمية موحدة.":"Digital work for a company specializing in fire pumps and industrial equipment, including its profile website with products and quote requests, visual materials for social pages, and organizing company documents and offers in a unified formal format.",
"زيارة موقع الشركة":"Visit the company website",
"منصة خدمات — حجز وطلبات":"Services platform — Booking and orders",
"منصة لخدمات السيارات تتيح تشخيص الأعطال المحتملة وتقدير تكلفتها، وشراء قطع الغيار، وحجز مواعيد الصيانة، مع إشعارات فورية للمستخدم.":"A car services platform for diagnosing likely faults and estimating their cost, buying spare parts and booking maintenance appointments, with instant user notifications.",
"عرض بداية العام":"New Year offer",
"الأسعار التالية أسعار بداية ضمن عرض بداية العام لفترة محدودة. يُحدَّد السعر النهائي قبل بدء العمل وفق نطاق المشروع والخصائص المطلوبة.":"The following are starting prices under the limited-time New Year offer. The final price is set before work begins, according to the project scope and required features.",
"موقع تعريفي وعرض منتجات":"Profile and product showcase website",
"يبدأ من":"Starting from","جنيه مصري":"EGP",
"صفحات تعريفية وعرض المنتجات والأسعار":"Profile pages with products and prices",
"وسائل تواصل مباشرة، منها واتساب":"Direct contact channels, including WhatsApp",
"تصميم متجاوب مع الهاتف والحاسوب":"Responsive design for phone and computer",
"تهيئة لمحركات البحث للظهور رقم واحد في جوجل":"Search engine optimization to appear #1 on Google",
"الاستفسار عن الخدمة":"Ask about this service","الخيار الأكثر طلبًا":"Most requested",
"تصنيفات وسلة شراء وإتمام طلب":"Categories, cart and checkout",
"لوحة إدارة للمنتجات والطلبات":"Admin panel for products and orders",
"واجهة عربية كاملة":"Full Arabic interface",
"تطبيق لأجهزة أندرويد وآيفون":"Android and iPhone app",
"طلبات أو حجوزات من داخل التطبيق":"Orders or bookings inside the app",
"إشعارات للعملاء":"Customer notifications",
"نشر على Google Play اختياريًا مقابل 1,500 جنيه إضافية":"Optional Google Play publishing for an additional EGP 1,500",
"إذا لم يكن نوع الحل المناسب لنشاطك واضحًا، أرسل وصفًا موجزًا للنشاط عبر واتساب، وسيُقترح عليك الحل المناسب وسعره دون التزام.":"If the right solution for your business is not clear, send a brief description on WhatsApp and you will receive a suggested solution and price, with no obligation.",
"مراحل تنفيذ المشروع":"Project delivery stages",
"دراسة الاحتياج":"Understanding the need",
"التعرف على طبيعة النشاط والمنتجات أو الخدمات وطريقة استقبال الطلبات الحالية.":"Learning about the business, its products or services, and how orders are currently received.",
"التصميم الأولي":"Initial design",
"إعداد تصور أولي لشكل الموقع أو التطبيق ومراجعته مع العميل قبل التنفيذ.":"Preparing an initial design for the website or app and reviewing it with the client before development.",
"التطوير والمراجعة":"Development and review",
"تنفيذ المشروع على مراحل مع إطلاع العميل على التقدم وإجراء التعديلات المتفق عليها.":"Building the project in stages, keeping the client updated on progress and applying agreed changes.",
"التسليم والتدريب":"Delivery and training",
"تسليم المشروع جاهزًا للاستخدام، مع شرح طريقة إضافة المنتجات ومتابعة الطلبات.":"Delivering the project ready to use, with an explanation of how to add products and follow orders.",
"عن devspark":"About devspark",
"devspark نشاط مستقل لتطوير المواقع والتطبيقات، يديره المطوّر جون عادل من مصر، ويعمل عن بُعد مع الشركات وأصحاب الأنشطة التجارية.":"devspark is an independent website and app development practice run by developer John Adel from Egypt, working remotely with companies and business owners.",
"تشمل الأعمال المنفذة تطبيقات لطلب الطعام ومتاجر الكتب والمحتوى والحضور، ونظامًا لإدارة الورش، ومنصة لخدمات السيارات، وأعمالًا رقمية لشركة صناعية. يُتفق على نطاق العمل والسعر والمدة قبل بدء التنفيذ، ويتواصل العميل مباشرة مع المطوّر طوال مراحل المشروع.":"Completed work includes food ordering, bookstore, and content and attendance apps, a workshop management system, a car services platform, and digital work for an industrial company. Scope, price and timeline are agreed before development begins, and the client communicates directly with the developer throughout the project.",
"جون عادل":"John Adel","مطوّر مواقع وتطبيقات جوال":"Website and mobile app developer",
"مصر — العمل عن بُعد":"Egypt — Remote work","التواصل عبر واتساب":"Contact on WhatsApp",
"صفحة فيسبوك":"Facebook page","لمناقشة مشروعك":"Discuss your project",
"أرسل وصفًا موجزًا لنشاطك وما تحتاج إليه، وسيصلك رد يتضمن الحل المقترح والسعر والمدة التقديرية.":"Send a brief description of your business and what you need, and you will receive a reply with the proposed solution, price and estimated timeline.",
"إرسال بريد إلكتروني":"Send an email","فيسبوك":"Facebook","لينكدإن":"LinkedIn","مستقل":"Mostaql",
"تطوير المواقع والمتاجر الإلكترونية وتطبيقات الجوال وأنظمة الحجز.":"Development of websites, online stores, mobile apps and booking systems.",
"devspark — جون عادل، مصر.":"devspark — John Adel, Egypt.",
"شعار devspark":"devspark logo","التنقل الرئيسي":"Main navigation","فتح القائمة":"Open menu",
"ملخص الخدمات":"Services summary",
"الشاشة الرئيسية لتطبيق Foodgo لطلب الطعام":"Foodgo food ordering app home screen",
"شاشة تخصيص الطلب في تطبيق Foodgo":"Foodgo order customization screen",
"لوحة متابعة AutoDesk لإدارة السيارات والورش":"AutoDesk dashboard for car and workshop management",
"تطبيق Saint John Youth للمحتوى والحضور":"Saint John Youth content and attendance app",
"تطبيق Bookia لمتجر الكتب":"Bookia bookstore app",
"الموقع الإلكتروني لشركة THE HAMMER الصناعية":"THE HAMMER industrial company website",
"منصة CarCare لخدمات السيارات":"CarCare car services platform",
"جون عادل — مطوّر مواقع وتطبيقات جوال":"John Adel — Website and mobile app developer",
"روابط خارجية":"External links"
};
const textNodes = [];
(function collect(node){
  node.childNodes.forEach(n => {
    if (n.nodeType === 3) { if (n.nodeValue.trim()) textNodes.push(n); }
    else if (n.nodeType === 1 && !['SCRIPT','STYLE'].includes(n.tagName)) collect(n);
  });
})(document.body);
const originals = textNodes.map(n => n.nodeValue);
const attrEls = [...document.querySelectorAll('[alt],[aria-label]')];
const attrOriginals = attrEls.map(el => ({alt: el.getAttribute('alt'), label: el.getAttribute('aria-label')}));
const waLinks = [...document.querySelectorAll('a[href*="wa.me"]')];
const waOriginals = waLinks.map(a => a.getAttribute('href'));
const metaDesc = document.querySelector('meta[name="description"]');
const metaOriginal = metaDesc ? metaDesc.getAttribute('content') : '';
const titleOriginal = document.title;
const langBtn = document.getElementById('langToggle');
function applyLang(lang){
  const en = lang === 'en';
  document.documentElement.lang = en ? 'en' : 'ar';
  document.documentElement.dir = en ? 'ltr' : 'rtl';
  textNodes.forEach((n, i) => {
    const orig = originals[i], key = orig.trim();
    n.nodeValue = en && EN[key] ? orig.replace(key, EN[key]) : orig;
  });
  attrEls.forEach((el, i) => {
    const o = attrOriginals[i];
    if (o.alt) el.setAttribute('alt', en && EN[o.alt] ? EN[o.alt] : o.alt);
    if (o.label) el.setAttribute('aria-label', en && EN[o.label] ? EN[o.label] : o.label);
  });
  waLinks.forEach((a, i) => {
    const href = waOriginals[i];
    if (!en || !href.includes('?text=')) { a.setAttribute('href', href); return; }
    const base = href.split('?')[0];
    const msg = 'Hello, I would like to ask about developing a website or app for my business.';
    a.setAttribute('href', base + '?text=' + encodeURIComponent(msg));
  });
  document.title = en ? EN[titleOriginal] : titleOriginal;
  if (metaDesc) metaDesc.setAttribute('content', en ? EN[metaOriginal] : metaOriginal);
  if (langBtn) {
    langBtn.textContent = en ? 'عربي' : 'EN';
    langBtn.setAttribute('aria-label', en ? 'التبديل إلى العربية' : 'Switch to English');
  }
  try { localStorage.setItem('devspark-lang', lang); } catch (e) {}
}
let savedLang = 'ar';
try { savedLang = localStorage.getItem('devspark-lang') || 'ar'; } catch (e) {}
applyLang(savedLang === 'en' ? 'en' : 'ar');
if (langBtn) langBtn.addEventListener('click', () => {
  applyLang(document.documentElement.lang === 'en' ? 'ar' : 'en');
});
