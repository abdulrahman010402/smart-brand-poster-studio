/**
 * Smart Brand Poster Studio - Expanded Templates & Sizes Engine
 * Features 8 diverse domain templates and 9+ social media dimensions.
 */

const TEMPLATE_CONFIGS = {
  // 1. E-Commerce / Product Showcase
  product_ad: {
    id: 'product_ad',
    name: 'إعلان منتج (Product Showcase)',
    nameEn: 'Product Showcase',
    category: 'ecommerce',
    categoryLabel: 'تجارة ومتاجر',
    icon: 'shopping-bag',
    defaultBadge: 'خصم خاص 35%',
    defaultBadgeEn: 'Special 35% OFF',
    fields: [
      { id: 'headline', label: 'اسم المنتج', labelEn: 'Product Title', type: 'text', placeholder: 'سماعة الرأس اللاسلكية الاحترافية Pro Max', placeholderEn: 'Wireless Pro Max Headphones' },
      { id: 'subheadline', label: 'وصف مختصر للمنتج', labelEn: 'Description', type: 'textarea', placeholder: 'عزل صوتي فائق وبطارية تدوم حتى 40 ساعة متواصلة مع صوت نقي ثلاثي الأبعاد.', placeholderEn: 'Ultimate active noise cancellation with up to 40 hours continuous battery.' },
      { id: 'priceCurrent', label: 'السعر الحالي', labelEn: 'Current Price', type: 'text', placeholder: '299 ر.س', placeholderEn: '$79.99' },
      { id: 'priceOld', label: 'السعر قبل الخصم (اختياري)', labelEn: 'Old Price (Optional)', type: 'text', placeholder: '450 ر.س', placeholderEn: '$120.00' },
      { id: 'badgeText', label: 'نص شارة العرض', labelEn: 'Badge Text', type: 'text', placeholder: 'خصم خاص 35%', placeholderEn: 'Limited Offer' }
    ]
  },

  // 2. Academic & Student Event
  student_event: {
    id: 'student_event',
    name: 'فعالية ومؤتمر (Event & Workshop)',
    nameEn: 'Event & Workshop',
    category: 'events',
    categoryLabel: 'فعاليات وأنشطة',
    icon: 'calendar',
    defaultBadge: 'حضور مجاني + شهادات معتمدة',
    defaultBadgeEn: 'Free Attendance + Certificate',
    fields: [
      { id: 'headline', label: 'عنوان الفعالية / الورشة', labelEn: 'Event Headline', type: 'text', placeholder: 'ملتقى الذكاء الاصطناعي وهندسة المستقبل', placeholderEn: 'Artificial Intelligence & Future Tech Summit' },
      { id: 'subheadline', label: 'نبذة عن الفعالية', labelEn: 'Event Subtitle', type: 'textarea', placeholder: 'جلسات حوارية وورش عمل تفاعلية لنقل الخبرات وتمكين الجيل القادم من المبتكرين.', placeholderEn: 'Interactive workshops and panel discussions empowering next-generation innovators.' },
      { id: 'speakerName', label: 'اسم المتحدث / الضيف', labelEn: 'Speaker / Guest Name', type: 'text', placeholder: 'م. عبد الرحمن الشهري', placeholderEn: 'Eng. Alex Morgan' },
      { id: 'speakerRole', label: 'صفة / منصب المتحدث', labelEn: 'Speaker Role', type: 'text', placeholder: 'خبير الذكاء الاصطناعي وعلم البيانات', placeholderEn: 'Principal AI Researcher & Tech Lead' },
      { id: 'eventDate', label: 'التاريخ', labelEn: 'Date', type: 'text', placeholder: 'الأربعاء، 28 أكتوبر 2026', placeholderEn: 'Wednesday, Oct 28, 2026' },
      { id: 'eventTime', label: 'الوقت', labelEn: 'Time', type: 'text', placeholder: '6:00 م - 8:30 م', placeholderEn: '6:00 PM - 8:30 PM' },
      { id: 'eventLocation', label: 'المكان / القاعة', labelEn: 'Location / Hall', type: 'text', placeholder: 'المدرج الرئيسي - كلية الحاسب', placeholderEn: 'Grand Auditorium, Tech Campus' },
      { id: 'badgeText', label: 'شارة الفعالية', labelEn: 'Badge', type: 'text', placeholder: 'حضور مجاني + شهادات معتمدة', placeholderEn: 'Live & In-Person' }
    ]
  },

  // 3. Profile & ID / Speaker Card
  profile_card: {
    id: 'profile_card',
    name: 'بطاقة تعريفية (Profile / ID Card)',
    nameEn: 'Profile & Speaker Card',
    category: 'personal',
    categoryLabel: 'أعضاء ومتحدثين',
    icon: 'user-check',
    defaultBadge: 'عضو فريق الابتكار',
    defaultBadgeEn: 'Featured Keynote Speaker',
    fields: [
      { id: 'headline', label: 'الاسم الكامل', labelEn: 'Full Name', type: 'text', placeholder: 'د. سارة خالد المنصور', placeholderEn: 'Dr. Sarah Al-Mansoor' },
      { id: 'subheadline', label: 'المسمى الوظيفي / الأكاديمي', labelEn: 'Job Title / Role', type: 'text', placeholder: 'رئيسة لجنة الابتكار والتحول الرقمي', placeholderEn: 'Head of Digital Innovation & Strategy' },
      { id: 'bio', label: 'نبذة شخصية أو رؤية', labelEn: 'Short Bio', type: 'textarea', placeholder: 'شغوفة بتمكين الكفاءات الوطنية وبناء حلول رقمية ذات أثر مستدام.', placeholderEn: 'Passionate about digital leadership, emerging tech, and sustainable community impact.' },
      { id: 'badgeText', label: 'الصفة / القسم', labelEn: 'Affiliation Badge', type: 'text', placeholder: 'عضو فريق الابتكار', placeholderEn: 'Executive Board Member' }
    ]
  },

  // 4. Quote & Insights
  quote_highlight: {
    id: 'quote_highlight',
    name: 'اقتباس أو معلومة (Quote & Insight)',
    nameEn: 'Quote & Highlight',
    category: 'content',
    categoryLabel: 'صناع محتوى',
    icon: 'quote-right',
    defaultBadge: 'إلهام اليوم',
    defaultBadgeEn: 'Quote of the Day',
    fields: [
      { id: 'headline', label: 'نص الاقتباس أو المعلومة', labelEn: 'Quote Text', type: 'textarea', placeholder: 'الاستثمار في بناء هوية بصرية موحدة ليس رفاهية، بل هو الفارق الحقيقي بين علامة تُنسى وعلامة تلهم الجماهير.', placeholderEn: 'Design is not just what it looks like and feels like. Design is how it works.' },
      { id: 'subheadline', label: 'القائل أو المصدر', labelEn: 'Author / Source', type: 'text', placeholder: 'ستيف جوبز - فلسفة في القيادة والتصميم', placeholderEn: 'Steve Jobs — Visionary Leadership' },
      { id: 'badgeText', label: 'تصنيف المنشور', labelEn: 'Category Tag', type: 'text', placeholder: 'إلهام اليوم', placeholderEn: 'Design Wisdom' }
    ]
  },

  // 5. Restaurant & Food Special Promo
  restaurant_food: {
    id: 'restaurant_food',
    name: 'عرض مطاعم ومأكولات (Food & Dining)',
    nameEn: 'Food & Restaurant Promo',
    category: 'food',
    categoryLabel: 'مطاعم ومأكولات',
    icon: 'coffee',
    defaultBadge: 'الطبق الأكثر طلباً 🔥',
    defaultBadgeEn: 'Chef Specialty 🔥',
    fields: [
      { id: 'headline', label: 'اسم الوجبة أو المشروب', labelEn: 'Dish / Drink Name', type: 'text', placeholder: 'برجر ترافل اللحم المميز المشوي', placeholderEn: 'Signature Truffle Beef Burger' },
      { id: 'subheadline', label: 'المكونات وتفاصيل الطعم', labelEn: 'Taste & Ingredients', type: 'textarea', placeholder: 'لحم أنجوس فاخر متبل بعناية مع جبنة الشيدر المعتقة وصلصة الترافل الخاصة.', placeholderEn: '100% Angus beef patty topped with aged cheddar, caramelized onions, and house truffle sauce.' },
      { id: 'priceCurrent', label: 'السعر', labelEn: 'Price', type: 'text', placeholder: '38 ر.س', placeholderEn: '$14.50' },
      { id: 'priceOld', label: 'السعر السابق (اختياري)', labelEn: 'Original Price', type: 'text', placeholder: '52 ر.س', placeholderEn: '$19.00' },
      { id: 'badgeText', label: 'شارة العرض', labelEn: 'Promo Tag', type: 'text', placeholder: 'الطبق الأكثر طلباً 🔥', placeholderEn: 'Best Seller 🔥' }
    ]
  },

  // 6. Official Announcement / Breaking News
  announcement_news: {
    id: 'announcement_news',
    name: 'إعلان رسمي أو خبر عاجل (News Alert)',
    nameEn: 'Official Announcement / News',
    category: 'news',
    categoryLabel: 'إعلانات وأخبار',
    icon: 'bell',
    defaultBadge: 'تنويه هام وعاجل',
    defaultBadgeEn: 'Official Notice',
    fields: [
      { id: 'headline', label: 'عنوان الإعلان أو الخبر', labelEn: 'Announcement Title', type: 'text', placeholder: 'فتح باب التسجيل في برامج الدعم والتمكين الرقمي', placeholderEn: 'Registration Now Open for Digital Empowerment Initiative' },
      { id: 'subheadline', label: 'نص وتفاصيل الإعلان', labelEn: 'Details & Statement', type: 'textarea', placeholder: 'تعلن الإدارة عن بدء استقبال طلبات الالتحاق لجميع المتقدمين عبر البوابة الإلكترونية الرسمية.', placeholderEn: 'We are pleased to announce that applications are officially open for all eligible participants.' },
      { id: 'eventDate', label: 'تاريخ الإعلان أو الموعد النهائي', labelEn: 'Effective Date / Deadline', type: 'text', placeholder: 'يبدأ من 1 نوفمبر وحتى 15 ديسمبر 2026', placeholderEn: 'Valid through December 15, 2026' },
      { id: 'badgeText', label: 'نوع الإعلان', labelEn: 'Notice Tag', type: 'text', placeholder: 'تنويه هام وعاجل', placeholderEn: 'Urgent Bulletin' }
    ]
  },

  // 7. We Are Hiring / Job Career Card
  hiring_job: {
    id: 'hiring_job',
    name: 'إعلان توظيف ووظائف (We Are Hiring)',
    nameEn: 'We Are Hiring / Careers',
    category: 'business',
    categoryLabel: 'أعمال وتوظيف',
    icon: 'briefcase',
    defaultBadge: 'انضم إلى فريقنا المتميز 💼',
    defaultBadgeEn: 'Join Our Team 💼',
    fields: [
      { id: 'headline', label: 'المسمى الوظيفي المطلوب', labelEn: 'Job Opening Title', type: 'text', placeholder: 'مطور واجهات أمامية أول (Senior Frontend Developer)', placeholderEn: 'Senior Frontend Engineer (React / UI)' },
      { id: 'subheadline', label: 'المتطلبات ونبذة عن الوظيفة', labelEn: 'Requirements & Overview', type: 'textarea', placeholder: 'خبرة لا تقل عن 4 سنوات في تطوير تطبيقات الويب التفاعلية، والشغف بتقديم تجارب مستخدم استثنائية.', placeholderEn: 'Seeking a creative problem solver with 4+ years building high-performance web applications.' },
      { id: 'eventLocation', label: 'نوع العمل / المقر', labelEn: 'Location & Work Model', type: 'text', placeholder: 'عن بُعد بالكامل أو هجين (الرياض)', placeholderEn: 'Remote / Hybrid (Flexible Hours)' },
      { id: 'eventDate', label: 'الموعد النهائي للتقديم', labelEn: 'Apply By Deadline', type: 'text', placeholder: 'آخر موعد للتقديم: 20 نوفمبر 2026', placeholderEn: 'Applications close Nov 20, 2026' },
      { id: 'badgeText', label: 'شارة التوظيف', labelEn: 'Hiring Tag', type: 'text', placeholder: 'انضم إلى فريقنا المتميز 💼', placeholderEn: 'Full-Time Opportunity' }
    ]
  },

  // 8. Holiday & Celebrations Greetings
  greeting_holiday: {
    id: 'greeting_holiday',
    name: 'تهنئة ومناسبات (Greetings & Celebration)',
    nameEn: 'Celebration & Greetings',
    category: 'events',
    categoryLabel: 'فعاليات وأنشطة',
    icon: 'gift',
    defaultBadge: 'كل عام وأنتم بخير ✨',
    defaultBadgeEn: 'Warmest Wishes ✨',
    fields: [
      { id: 'headline', label: 'عنوان التهنئة الرئيسي', labelEn: 'Greeting Headline', type: 'text', placeholder: 'أطيب التهاني والتبريكات بمناسبة عيد الفطر المبارك', placeholderEn: 'Wishing You a Joyous and Prosperous Season' },
      { id: 'subheadline', label: 'رسالة التهنئة', labelEn: 'Greeting Message', type: 'textarea', placeholder: 'يسرنا أن نتقدم إليكم بخالص التهاني، سائلين المولى أن يعيده عليكم بالخير واليمن والبركات.', placeholderEn: 'May this festive season bring immense success, happiness, and prosperity to you and your loved ones.' },
      { id: 'badgeText', label: 'المناسبة', labelEn: 'Occasion Tag', type: 'text', placeholder: 'كل عام وأنتم بخير ✨', placeholderEn: 'Season Greetings ✨' }
    ]
  }
};

const ASPECT_RATIOS = {
  '1:1': { 
    width: 1080, 
    height: 1080, 
    label: 'منشور مربع (1:1)', 
    labelEn: 'Square Post (1:1)', 
    desc: '1080×1080 px — Instagram & Facebook', 
    descEn: '1080×1080 px — Instagram & FB Feed',
    icon: 'square' 
  },
  '4:5': { 
    width: 1080, 
    height: 1350, 
    label: 'بوستر طولي (4:5)', 
    labelEn: 'Portrait Post (4:5)', 
    desc: '1080×1350 px — Instagram & Feeds', 
    descEn: '1080×1350 px — Optimized Feed Portrait',
    icon: 'file-text' 
  },
  '9:16': { 
    width: 1080, 
    height: 1920, 
    label: 'ستوري وريلز (9:16)', 
    labelEn: 'Story & Reels (9:16)', 
    desc: '1080×1920 px — Instagram, TikTok, WhatsApp', 
    descEn: '1080×1920 px — Story & Vertical Fullscreen',
    icon: 'smartphone' 
  },
  '16:9': { 
    width: 1920, 
    height: 1080, 
    label: 'غلاف عريض (16:9)', 
    labelEn: 'Landscape & Banner (16:9)', 
    desc: '1920×1080 px — YouTube, Twitter, Presentations', 
    descEn: '1920×1080 px — Landscape Video & Slides',
    icon: 'monitor' 
  },
  '3:1': { 
    width: 1500, 
    height: 500, 
    label: 'ترويسة تويتر (3:1)', 
    labelEn: 'Twitter (X) Header (3:1)', 
    desc: '1500×500 px — Twitter / X Cover', 
    descEn: '1500×500 px — Profile Header',
    icon: 'image' 
  },
  '4:1': { 
    width: 1584, 
    height: 396, 
    label: 'غلاف لينكدإن (4:1)', 
    labelEn: 'LinkedIn Cover (4:1)', 
    desc: '1584×396 px — LinkedIn Company & Profile Banner', 
    descEn: '1584×396 px — Professional Banner',
    icon: 'briefcase' 
  },
  '2:3': { 
    width: 1000, 
    height: 1500, 
    label: 'بوستر بينتريست (2:3)', 
    labelEn: 'Pinterest Pin (2:3)', 
    desc: '1000×1500 px — Pinterest & Tall Infographics', 
    descEn: '1000×1500 px — Tall Social Graphic',
    icon: 'layout' 
  },
  '1:1-circle': { 
    width: 800, 
    height: 800, 
    label: 'صورة بروفايل / لوجو (Avatar)', 
    labelEn: 'Profile Avatar (Circle)', 
    desc: '800×800 px — Circular avatar preview', 
    descEn: '800×800 px — Avatar with circle mask preview',
    icon: 'user' 
  }
};

// SVG Icons Collection
const ICONS = {
  phone: `<svg class="w-5 h-5 inline-block opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>`,
  whatsapp: `<svg class="w-5 h-5 inline-block opacity-90" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.203c.043.071.043.419-.101.824z"/></svg>`,
  calendar: `<svg class="w-5 h-5 inline-block opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
  clock: `<svg class="w-5 h-5 inline-block opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
  location: `<svg class="w-5 h-5 inline-block opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
  qr: `<svg class="w-14 h-14" viewBox="0 0 24 24" fill="currentColor"><path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm10-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm14 0h4v4h-4v-4zm-4 4h4v4h-4v-4zm4-4h4v-4h-4v4zm-4-4h-4v4h4v-4zm-4 4h-2v4h2v-4zm8-4v-2h-4v2h4zM6 6h0v0z"/></svg>`,
  quote: `<svg class="w-16 h-16 opacity-30" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>`,
  star: `<svg class="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`
};

function getScaledFontSize(text, baseSize = 56, maxChars = 40) {
  if (!text) return baseSize;
  const len = text.length;
  if (len <= maxChars) return baseSize;
  const ratio = maxChars / len;
  return Math.max(Math.round(baseSize * Math.max(ratio, 0.62)), 26);
}

function renderBrandFooter(brandKit, compact = false) {
  const phone = brandKit.contactPhone || '+966 50 000 0000';
  const handle = brandKit.socialHandle || '@brand_studio';
  const brandName = brandKit.brandName || 'اسم علامتك التجارية';
  const logo = brandKit.logoBase64;

  if (compact) {
    return `
      <div class="brand-footer-compact w-full px-8 py-4 flex items-center justify-between border-t border-black/10 bg-black/5 backdrop-blur-sm z-20">
        <div class="flex items-center gap-3">
          ${logo ? `<img src="${logo}" alt="Logo" class="h-10 max-w-[120px] object-contain drop-shadow" />` : ''}
          <span class="font-bold text-lg tracking-wide">${brandName}</span>
        </div>
        <div class="flex items-center gap-4 text-sm font-medium opacity-90 dir-ltr">
          <span>${handle}</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="brand-footer w-full px-10 py-5 flex items-center justify-between border-t border-black/10 bg-black/5 backdrop-blur-md z-20">
      <div class="flex items-center gap-4">
        ${logo ? `
          <div class="h-14 w-auto flex items-center">
            <img src="${logo}" alt="Brand Logo" class="max-h-12 max-w-[160px] object-contain filter drop-shadow" />
          </div>
        ` : ''}
        <div>
          <h4 class="font-bold text-xl leading-tight">${brandName}</h4>
          <span class="text-sm font-medium opacity-75">${brandKit.brandSlogan || 'الهوية الموحدة الذكية'}</span>
        </div>
      </div>
      
      <div class="flex items-center gap-6 text-base font-semibold">
        <div class="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/40 shadow-sm border border-black/5">
          ${ICONS.whatsapp}
          <span class="dir-ltr">${phone}</span>
        </div>
        <div class="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/40 shadow-sm border border-black/5">
          <span class="dir-ltr text-sm">${handle}</span>
        </div>
      </div>
    </div>
  `;
}

function renderBrandHeader(brandKit, rightBadge = '') {
  const brandName = brandKit.brandName || 'اسم العلامة / الجهة';
  const logo = brandKit.logoBase64;

  return `
    <div class="brand-header w-full px-10 pt-8 pb-4 flex items-center justify-between z-20">
      <div class="flex items-center gap-4">
        ${logo ? `
          <div class="h-16 w-16 p-2 rounded-2xl bg-white/80 shadow-md flex items-center justify-center border border-black/5">
            <img src="${logo}" alt="Logo" class="max-h-full max-w-full object-contain" />
          </div>
        ` : `
          <div class="h-16 w-16 rounded-2xl flex items-center justify-center shadow-md font-bold text-2xl text-white" style="background: var(--brand-primary)">
            ${brandName.charAt(0) || 'ش'}
          </div>
        `}
        <div>
          <h3 class="font-black text-2xl leading-none text-slate-900 drop-shadow-sm">${brandName}</h3>
          <span class="text-xs font-semibold uppercase tracking-wider text-slate-600 mt-1 block">${brandKit.brandSlogan || 'الموثوقية والتميز البصري'}</span>
        </div>
      </div>

      ${rightBadge ? `
        <div class="px-5 py-2.5 rounded-2xl shadow-sm font-black text-sm text-white flex items-center gap-2" style="background: var(--brand-accent)">
          ${ICONS.star}
          <span>${rightBadge}</span>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Main Template Rendering Dispatcher
 */
function renderPosterHTML(canvasState, brandKit) {
  const { templateId, aspectRatio, content, imageConfig } = canvasState;
  const isLandscape = aspectRatio === '16:9' || aspectRatio === '3:1' || aspectRatio === '4:1';
  const isHeaderBanner = aspectRatio === '3:1' || aspectRatio === '4:1';
  const isStory = aspectRatio === '9:16';
  const isCircle = aspectRatio === '1:1-circle';

  // Apply Advanced Image Transformation & Filters
  const imgZoom = imageConfig.zoom || 1;
  const imgPanX = imageConfig.panX || 0;
  const imgPanY = imageConfig.panY || 0;
  const imgRotate = imageConfig.rotate || 0;
  const imgFlipH = imageConfig.flipH ? -1 : 1;
  const imgFlipV = imageConfig.flipV ? -1 : 1;
  const imgBrightness = imageConfig.brightness !== undefined ? imageConfig.brightness : 100;
  const imgContrast = imageConfig.contrast !== undefined ? imageConfig.contrast : 100;
  const imgFit = imageConfig.fitMode || 'cover';

  const filterStyle = `brightness(${imgBrightness}%) contrast(${imgContrast}%)`;
  const transformStyle = `translate(${imgPanX}px, ${imgPanY}px) rotate(${imgRotate}deg) scale(${imgZoom * imgFlipH}, ${imgZoom * imgFlipV})`;

  const imgClass = `poster-image-element ${imageConfig.shadow ? 'has-image-shadow' : ''} ${imageConfig.border ? 'has-image-border' : ''}`;
  const imgStyle = `transform: ${transformStyle}; filter: ${filterStyle}; object-fit: ${imgFit}; width: 100%; height: 100%;`;

  const fallbackSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800' viewBox='0 0 800 800'>
    <rect width='800' height='800' fill='#f1f5f9'/>
    <circle cx='400' cy='360' r='120' fill='#0284c7' opacity='0.15'/>
    <path d='M350 380 L450 380 L400 300 Z' fill='#0284c7' opacity='0.8'/>
    <circle cx='435' cy='325' r='16' fill='#f59e0b'/>
    <text x='400' y='520' font-size='30' font-family='sans-serif' font-weight='bold' text-anchor='middle' fill='#475569'>اسحب وأفلت صورة هنا أو الصق من الحافظة</text>
    <text x='400' y='560' font-size='22' font-family='sans-serif' text-anchor='middle' fill='#94a3b8'>Drag, paste or upload your image</text>
  </svg>`;
  const fallbackImage = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(fallbackSvg)}`;
  const imgSrc = canvasState.imageSrc || fallbackImage;

  const ctx = { canvasState, brandKit, imgSrc, imgStyle, imgClass, isLandscape, isHeaderBanner, isStory, isCircle };

  switch (templateId) {
    case 'product_ad':
      return renderProductAd(ctx);
    case 'student_event':
      return renderStudentEvent(ctx);
    case 'profile_card':
      return renderProfileCard(ctx);
    case 'quote_highlight':
      return renderQuoteHighlight(ctx);
    case 'restaurant_food':
      return renderRestaurantFood(ctx);
    case 'announcement_news':
      return renderAnnouncementNews(ctx);
    case 'hiring_job':
      return renderHiringJob(ctx);
    case 'greeting_holiday':
      return renderGreetingHoliday(ctx);
    default:
      return renderProductAd(ctx);
  }
}

/* ==========================================================================
   1. Template: Product Showcase
   ========================================================================== */
function renderProductAd({ canvasState, brandKit, imgSrc, imgStyle, imgClass, isLandscape, isHeaderBanner, isStory, isCircle }) {
  const { content } = canvasState;
  const headline = content.headline || 'سماعة الرأس اللاسلكية الاحترافية Pro Max';
  const subheadline = content.subheadline || 'عزل صوتي فائق وبطارية تدوم حتى 40 ساعة متواصلة مع صوت نقي ثلاثي الأبعاد.';
  const priceCurrent = content.priceCurrent || '299 ر.س';
  const priceOld = content.priceOld || '450 ر.س';
  const badgeText = content.badgeText || 'خصم خاص 35%';
  const headlineSize = getScaledFontSize(headline, isHeaderBanner ? 38 : isStory ? 60 : 52, 30);

  if (isHeaderBanner) {
    return `
      <div class="w-full h-full flex items-center justify-between px-12 overflow-hidden relative" style="background: radial-gradient(circle at 75% 50%, rgba(2, 132, 199, 0.15), transparent), var(--brand-bg);">
        <div class="flex items-center gap-6 z-10">
          <div class="w-40 h-40 rounded-2xl overflow-hidden poster-image-box bg-white/70 shadow-lg border border-black/5">
            <img src="${imgSrc}" class="${imgClass}" style="${imgStyle}" />
          </div>
          <div class="text-right">
            ${badgeText ? `<span class="px-3 py-1 rounded-full text-xs font-black text-white" style="background: var(--brand-accent)">${badgeText}</span>` : ''}
            <h1 class="font-black text-slate-900 mt-1" style="font-size: ${headlineSize}px;">${headline}</h1>
            <p class="text-slate-600 font-semibold text-base mt-1 max-w-lg">${subheadline}</p>
          </div>
        </div>
        <div class="text-left z-10 flex flex-col items-end">
          <span class="text-4xl font-black" style="color: var(--brand-primary);">${priceCurrent}</span>
          ${priceOld ? `<span class="text-lg line-through text-slate-400 font-bold">${priceOld}</span>` : ''}
        </div>
      </div>
    `;
  }

  if (isLandscape) {
    return `
      <div class="w-full h-full flex flex-col justify-between overflow-hidden relative" style="background: radial-gradient(circle at 75% 50%, rgba(2, 132, 199, 0.08), transparent 50%), var(--brand-bg);">
        ${renderBrandHeader(brandKit, badgeText)}
        <div class="flex-1 grid grid-cols-12 gap-8 px-12 items-center z-10">
          <div class="col-span-6 flex flex-col justify-center gap-4 text-right">
            ${badgeText ? `<div class="inline-flex px-4 py-1.5 rounded-full text-sm font-black text-white w-max" style="background: var(--brand-accent)"><span>${badgeText}</span></div>` : ''}
            <h1 class="font-black leading-tight text-slate-900" style="font-size: ${headlineSize}px;">${headline}</h1>
            <p class="text-slate-600 text-xl font-medium leading-relaxed max-w-xl">${subheadline}</p>
            <div class="flex items-baseline gap-6 mt-4">
              <div class="text-5xl font-black text-slate-900" style="color: var(--brand-primary)">${priceCurrent}</div>
              ${priceOld ? `<div class="text-2xl font-bold text-slate-400 line-through">${priceOld}</div>` : ''}
            </div>
          </div>
          <div class="col-span-6 h-[460px] relative poster-image-box rounded-3xl overflow-hidden bg-white/60 p-4 border border-black/5 shadow-xl">
            <img src="${imgSrc}" class="${imgClass}" style="${imgStyle}" />
          </div>
        </div>
        ${renderBrandFooter(brandKit)}
      </div>
    `;
  }

  return `
    <div class="w-full h-full flex flex-col justify-between overflow-hidden relative" style="background: radial-gradient(circle at 50% 30%, rgba(2, 132, 199, 0.12), transparent 70%), var(--brand-bg);">
      <div class="w-full ${isStory ? 'pt-40 px-10' : 'pt-8 px-10'} flex items-center justify-between z-20">
        <div class="flex items-center gap-3">
          ${brandKit.logoBase64 ? `<img src="${brandKit.logoBase64}" class="h-12 max-w-[140px] object-contain drop-shadow" />` : `<div class="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white shadow-md text-xl" style="background: var(--brand-primary)">${(brandKit.brandName || 'م').charAt(0)}</div>`}
          <div>
            <h3 class="font-extrabold text-xl text-slate-900 leading-none">${brandKit.brandName || 'المتجر الرسمي'}</h3>
            <span class="text-xs font-semibold text-slate-500 mt-0.5 block">${brandKit.brandSlogan || 'جودة وضمان'}</span>
          </div>
        </div>
        ${badgeText ? `<div class="px-5 py-2 rounded-2xl font-black text-sm text-white shadow-md flex items-center gap-1.5" style="background: var(--brand-accent)"><span>${badgeText}</span></div>` : ''}
      </div>

      <div class="flex-1 flex items-center justify-center px-10 my-4 z-10 relative">
        <div class="w-full ${isStory ? 'h-[780px]' : isCircle ? 'h-[440px]' : 'h-[500px]'} relative poster-image-box rounded-3xl overflow-hidden bg-white/70 p-4 border border-black/5 shadow-2xl backdrop-blur-sm">
          <img src="${imgSrc}" class="${imgClass}" style="${imgStyle}" />
          <div class="absolute bottom-6 right-6 px-6 py-4 rounded-2xl shadow-xl flex flex-col items-center justify-center text-white border border-white/20 z-20" style="background: linear-gradient(135deg, var(--brand-primary), var(--brand-secondary));">
            <span class="text-xs font-bold uppercase tracking-wider opacity-90">السعر المميز</span>
            <span class="text-3xl font-black leading-tight mt-0.5">${priceCurrent}</span>
            ${priceOld ? `<span class="text-xs line-through opacity-75">${priceOld}</span>` : ''}
          </div>
        </div>
      </div>

      <div class="w-full px-12 pb-4 z-10 text-right">
        <h1 class="font-black leading-snug text-slate-900 drop-shadow-sm mb-2" style="font-size: ${headlineSize}px;">${headline}</h1>
        <p class="text-slate-600 font-semibold text-xl leading-relaxed max-w-3xl">${subheadline}</p>
      </div>

      <div class="${isStory ? 'pb-36' : ''}">
        ${renderBrandFooter(brandKit, isCircle)}
      </div>
    </div>
  `;
}

/* ==========================================================================
   2. Template: Event & Workshop
   ========================================================================== */
function renderStudentEvent({ canvasState, brandKit, imgSrc, imgStyle, imgClass, isLandscape, isHeaderBanner, isStory, isCircle }) {
  const { content } = canvasState;
  const headline = content.headline || 'ملتقى الذكاء الاصطناعي وهندسة المستقبل';
  const subheadline = content.subheadline || 'جلسات حوارية وورش عمل تفاعلية لنقل الخبرات وتمكين الجيل القادم من المبتكرين في تقنيات البيانات.';
  const speakerName = content.speakerName || 'م. عبد الرحمن الشهري';
  const speakerRole = content.speakerRole || 'خبير الذكاء الاصطناعي وعلم البيانات';
  const eventDate = content.eventDate || 'الأربعاء، 28 أكتوبر 2026';
  const eventTime = content.eventTime || '6:00 م - 8:30 م';
  const eventLocation = content.eventLocation || 'المدرج الرئيسي - كلية علوم الحاسب';
  const badgeText = content.badgeText || 'حضور مجاني + شهادات معتمدة';
  const headlineSize = getScaledFontSize(headline, isStory ? 64 : 54, 32);

  return `
    <div class="w-full h-full flex flex-col justify-between overflow-hidden relative" style="background: radial-gradient(circle at top right, rgba(30, 58, 138, 0.08), transparent 60%), #F8FAFC;">
      <div class="${isStory ? 'pt-40' : 'pt-8'}">
        ${renderBrandHeader(brandKit, badgeText)}
      </div>

      <div class="w-full px-12 my-2 text-right z-10">
        <div class="inline-block px-4 py-1 rounded-lg text-sm font-black text-white mb-3" style="background: var(--brand-secondary)">فعالية وورشة عمل معتمدة</div>
        <h1 class="font-black leading-snug drop-shadow-sm text-slate-950" style="font-size: ${headlineSize}px; color: var(--brand-primary);">${headline}</h1>
        <p class="text-slate-600 font-medium text-lg leading-relaxed mt-2 max-w-3xl">${subheadline}</p>
      </div>

      <div class="w-full px-12 my-2 z-10">
        <div class="bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-slate-200 flex items-center justify-between">
          <div class="flex items-center gap-6">
            <div class="w-28 h-28 rounded-2xl overflow-hidden poster-image-box border-4 shadow-md flex-shrink-0" style="border-color: var(--brand-accent);">
              <img src="${imgSrc}" class="${imgClass}" style="${imgStyle}" />
            </div>
            <div class="text-right">
              <span class="text-xs font-bold px-3 py-1 rounded-full text-white inline-block mb-1" style="background: var(--brand-primary);">المتحدث والمدرب</span>
              <h3 class="font-black text-2xl text-slate-900">${speakerName}</h3>
              <p class="text-sm font-semibold text-slate-500 mt-1">${speakerRole}</p>
            </div>
          </div>
          <div class="hidden sm:flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-50 border border-slate-200">
            <div class="text-slate-800">${ICONS.qr}</div>
            <span class="text-[10px] font-bold text-slate-500 mt-1">سجل الآن</span>
          </div>
        </div>
      </div>

      <div class="w-full px-12 my-3 z-10">
        <div class="grid grid-cols-3 gap-4">
          <div class="p-4 rounded-2xl bg-white shadow-md border-r-4 text-right" style="border-color: var(--brand-primary);">
            <div class="text-xs font-bold text-slate-400 flex items-center gap-1">${ICONS.calendar} التاريخ</div>
            <div class="font-black text-slate-900 text-base mt-1.5">${eventDate}</div>
          </div>
          <div class="p-4 rounded-2xl bg-white shadow-md border-r-4 text-right" style="border-color: var(--brand-secondary);">
            <div class="text-xs font-bold text-slate-400 flex items-center gap-1">${ICONS.clock} التوقيت</div>
            <div class="font-black text-slate-900 text-base mt-1.5">${eventTime}</div>
          </div>
          <div class="p-4 rounded-2xl bg-white shadow-md border-r-4 text-right" style="border-color: var(--brand-accent);">
            <div class="text-xs font-bold text-slate-400 flex items-center gap-1">${ICONS.location} القاعة والمقر</div>
            <div class="font-black text-slate-900 text-base mt-1.5 leading-snug">${eventLocation}</div>
          </div>
        </div>
      </div>

      <div class="${isStory ? 'pb-36' : ''}">
        ${renderBrandFooter(brandKit, isCircle)}
      </div>
    </div>
  `;
}

/* ==========================================================================
   3. Template: Profile / ID Card
   ========================================================================== */
function renderProfileCard({ canvasState, brandKit, imgSrc, imgStyle, imgClass, isLandscape, isStory, isCircle }) {
  const { content } = canvasState;
  const fullName = content.headline || 'د. سارة خالد المنصور';
  const jobTitle = content.subheadline || 'رئيسة لجنة الابتكار والتحول الرقمي';
  const bio = content.bio || 'شغوفة بتمكين الكفاءات الشابة وبناء الحلول البرمجية ذات الأثر المستدام.';
  const badgeText = content.badgeText || 'عضو فريق الابتكار';
  const nameSize = getScaledFontSize(fullName, isStory ? 58 : 50, 24);

  return `
    <div class="w-full h-full flex flex-col justify-between items-center text-center overflow-hidden relative" style="background: radial-gradient(circle at 50% 30%, rgba(2, 132, 199, 0.15), transparent 70%), #FAFAFA;">
      <div class="w-full h-36 absolute top-0 left-0 z-0" style="background: linear-gradient(135deg, var(--brand-primary), var(--brand-secondary));"></div>
      <div class="w-full ${isStory ? 'pt-40' : 'pt-6'} px-10 flex items-center justify-between z-20">
        <div class="flex items-center gap-3">
          ${brandKit.logoBase64 ? `<img src="${brandKit.logoBase64}" class="h-10 max-w-[120px] object-contain drop-shadow" />` : ''}
          <span class="font-extrabold text-white text-lg">${brandKit.brandName || 'اسم المنظمة'}</span>
        </div>
        <div class="px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white font-bold text-xs border border-white/30">${badgeText}</div>
      </div>

      <div class="my-auto z-10 flex flex-col items-center">
        <div class="relative ${isStory ? 'w-80 h-80' : 'w-64 h-64'} p-3 rounded-full shadow-2xl mb-6" style="background: linear-gradient(135deg, var(--brand-accent), var(--brand-secondary));">
          <div class="w-full h-full rounded-full overflow-hidden bg-white poster-image-box border-4 border-white">
            <img src="${imgSrc}" class="${imgClass}" style="${imgStyle}" />
          </div>
          <div class="absolute bottom-2 left-6 w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white" style="background: var(--brand-primary)">
            ${ICONS.star}
          </div>
        </div>

        <h1 class="font-black text-slate-900 leading-snug drop-shadow-sm mb-2" style="font-size: ${nameSize}px; color: var(--brand-primary);">${fullName}</h1>
        <div class="inline-flex items-center gap-2 px-5 py-1.5 rounded-full text-base font-bold text-white shadow-sm mb-4" style="background: var(--brand-secondary)">${jobTitle}</div>
        <p class="text-slate-600 font-medium text-lg leading-relaxed max-w-xl px-8">"${bio}"</p>
      </div>

      <div class="w-full ${isStory ? 'pb-36' : ''} z-20">
        ${renderBrandFooter(brandKit, isCircle)}
      </div>
    </div>
  `;
}

/* ==========================================================================
   4. Template: Quote & Highlight
   ========================================================================== */
function renderQuoteHighlight({ canvasState, brandKit, imgSrc, imgStyle, imgClass, isStory, isCircle }) {
  const { content } = canvasState;
  const quoteText = content.headline || 'الاستثمار في بناء هوية بصرية موحدة ليس رفاهية، بل هو الفارق الحقيقي بين علامة تُنسى وعلامة تلهم الجماهير.';
  const author = content.subheadline || 'ستيف جوبز - فلسفة في القيادة والتصميم';
  const badgeText = content.badgeText || 'إلهام اليوم';
  const quoteSize = getScaledFontSize(quoteText, isStory ? 60 : 50, 45);

  return `
    <div class="w-full h-full flex flex-col justify-between overflow-hidden relative" style="background: linear-gradient(145deg, #0f172a 0%, #1e1b4b 60%, #0f172a 100%); color: #ffffff;">
      ${canvasState.imageSrc ? `
        <div class="absolute inset-0 opacity-15 overflow-hidden pointer-events-none filter blur-sm">
          <img src="${canvasState.imageSrc}" class="w-full h-full object-cover" />
        </div>
      ` : ''}
      <div class="w-full ${isStory ? 'pt-40' : 'pt-8'} px-12 flex items-center justify-between z-20">
        <div class="flex items-center gap-3">
          ${brandKit.logoBase64 ? `<img src="${brandKit.logoBase64}" class="h-10 max-w-[130px] object-contain filter drop-shadow brightness-125" />` : `<span class="font-black text-xl text-white tracking-wide">${brandKit.brandName || 'الهوية الذكية'}</span>`}
        </div>
        <div class="px-5 py-2 rounded-2xl font-black text-sm text-white shadow-lg border border-white/20 flex items-center gap-2" style="background: var(--brand-accent);">
          ${ICONS.star}
          <span>${badgeText}</span>
        </div>
      </div>

      <div class="my-auto px-16 text-center z-10 flex flex-col items-center">
        <div class="mb-4" style="color: var(--brand-accent);">${ICONS.quote}</div>
        <blockquote class="font-black leading-relaxed tracking-wide drop-shadow-md text-white max-w-4xl" style="font-size: ${quoteSize}px; line-height: 1.45;">
          “${quoteText}”
        </blockquote>
        <div class="w-20 h-1.5 rounded-full my-6 shadow" style="background: var(--brand-secondary);"></div>
        <cite class="not-italic text-2xl font-bold tracking-wide" style="color: var(--brand-accent);">— ${author}</cite>
      </div>

      <div class="w-full ${isStory ? 'pb-36' : ''} z-20">
        <div class="w-full px-12 py-5 flex items-center justify-between border-t border-white/10 bg-black/40 backdrop-blur-md">
          <span class="font-extrabold text-lg text-slate-200">${brandKit.brandName || 'استوديو الهوية'}</span>
          <div class="flex items-center gap-6 font-semibold text-sm text-slate-300 dir-ltr">
            <span>${brandKit.socialHandle || '@brand_studio'}</span>
            <span>${brandKit.contactPhone || '+966 50 000 0000'}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   5. Template: Restaurant & Food Promo
   ========================================================================== */
function renderRestaurantFood({ canvasState, brandKit, imgSrc, imgStyle, imgClass, isStory, isCircle }) {
  const { content } = canvasState;
  const dishName = content.headline || 'برجر ترافل اللحم المميز المشوي';
  const description = content.subheadline || 'لحم أنجوس فاخر متبل بعناية مع جبنة الشيدر المعتقة وصلصة الترافل الخاصة.';
  const price = content.priceCurrent || '38 ر.س';
  const oldPrice = content.priceOld || '52 ر.س';
  const badgeText = content.badgeText || 'الطبق الأكثر طلباً 🔥';
  const nameSize = getScaledFontSize(dishName, isStory ? 56 : 48, 28);

  return `
    <div class="w-full h-full flex flex-col justify-between overflow-hidden relative" style="background: radial-gradient(circle at 50% 40%, rgba(245, 158, 11, 0.15), transparent 70%), #0A0F1D; color: #FFFFFF;">
      <!-- Header -->
      <div class="w-full ${isStory ? 'pt-40' : 'pt-8'} px-10 flex items-center justify-between z-20">
        <div class="flex items-center gap-3">
          ${brandKit.logoBase64 ? `<img src="${brandKit.logoBase64}" class="h-12 max-w-[140px] object-contain drop-shadow" />` : `<span class="font-black text-2xl tracking-wide">${brandKit.brandName || 'مطعم الذواقة'}</span>`}
        </div>
        <div class="px-5 py-2 rounded-2xl font-black text-sm text-slate-900 bg-amber-400 shadow-lg">${badgeText}</div>
      </div>

      <!-- Food Spotlight Image -->
      <div class="my-auto px-10 z-10 flex flex-col items-center">
        <div class="w-full ${isStory ? 'h-[750px]' : 'h-[520px]'} relative poster-image-box rounded-3xl overflow-hidden shadow-2xl border border-white/10 p-2 bg-gradient-to-b from-white/10 to-transparent">
          <img src="${imgSrc}" class="${imgClass}" style="${imgStyle}" />
          <!-- Floating Price Ring -->
          <div class="absolute bottom-6 left-6 px-6 py-3 rounded-2xl bg-amber-500 text-slate-950 font-black shadow-2xl flex items-center gap-3">
            <span class="text-3xl">${price}</span>
            ${oldPrice ? `<span class="text-base line-through opacity-70">${oldPrice}</span>` : ''}
          </div>
        </div>
      </div>

      <!-- Description & CTA -->
      <div class="w-full px-12 pb-4 text-right z-10">
        <h1 class="font-black leading-snug text-white mb-2" style="font-size: ${nameSize}px;">${dishName}</h1>
        <p class="text-slate-300 font-medium text-xl leading-relaxed max-w-3xl">${description}</p>
      </div>

      <div class="${isStory ? 'pb-36' : ''} z-20">
        ${renderBrandFooter(brandKit, isCircle)}
      </div>
    </div>
  `;
}

/* ==========================================================================
   6. Template: Official Announcement / News
   ========================================================================== */
function renderAnnouncementNews({ canvasState, brandKit, isStory, isCircle }) {
  const { content } = canvasState;
  const title = content.headline || 'فتح باب التسجيل في برامج الدعم والتمكين الرقمي';
  const statement = content.subheadline || 'تعلن الإدارة عن بدء استقبال طلبات الالتحاق لجميع المتقدمين عبر البوابة الإلكترونية الرسمية.';
  const dateInfo = content.eventDate || 'يبدأ من 1 نوفمبر وحتى 15 ديسمبر 2026';
  const badgeText = content.badgeText || 'تنويه هام وعاجل';
  const titleSize = getScaledFontSize(title, isStory ? 64 : 52, 35);

  return `
    <div class="w-full h-full flex flex-col justify-between overflow-hidden relative" style="background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%); color: #FFFFFF;">
      <div class="w-full ${isStory ? 'pt-40' : 'pt-8'}">
        ${renderBrandHeader(brandKit, badgeText)}
      </div>

      <div class="my-auto px-16 text-right z-10">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg font-black text-sm text-rose-300 bg-rose-500/20 border border-rose-500/30 mb-6">
          <span class="w-2.5 h-2.5 rounded-full bg-rose-400 animate-ping"></span>
          <span>${badgeText}</span>
        </div>
        <h1 class="font-black leading-tight text-white drop-shadow-md mb-6" style="font-size: ${titleSize}px;">
          ${title}
        </h1>
        <p class="text-slate-300 font-semibold text-2xl leading-relaxed max-w-4xl border-r-4 border-sky-400 pr-6">
          ${statement}
        </p>
        <div class="mt-8 p-5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4 max-w-lg">
          <div class="text-sky-400">${ICONS.calendar}</div>
          <div>
            <span class="text-xs text-slate-400 block font-bold">الفترة الزمنية</span>
            <span class="text-lg font-bold text-white">${dateInfo}</span>
          </div>
        </div>
      </div>

      <div class="${isStory ? 'pb-36' : ''} z-20">
        ${renderBrandFooter(brandKit, isCircle)}
      </div>
    </div>
  `;
}

/* ==========================================================================
   7. Template: We Are Hiring / Careers
   ========================================================================== */
function renderHiringJob({ canvasState, brandKit, isStory, isCircle }) {
  const { content } = canvasState;
  const jobTitle = content.headline || 'مطور واجهات أمامية أول (Senior Frontend Developer)';
  const requirements = content.subheadline || 'خبرة لا تقل عن 4 سنوات في تطوير تطبيقات الويب التفاعلية، والشغف بتقديم تجارب مستخدم استثنائية.';
  const location = content.eventLocation || 'عن بُعد بالكامل أو هجين (الرياض)';
  const deadline = content.eventDate || 'آخر موعد للتقديم: 20 نوفمبر 2026';
  const badgeText = content.badgeText || 'انضم إلى فريقنا المتميز 💼';
  const titleSize = getScaledFontSize(jobTitle, isStory ? 58 : 50, 30);

  return `
    <div class="w-full h-full flex flex-col justify-between overflow-hidden relative" style="background: radial-gradient(circle at top left, rgba(56, 189, 248, 0.12), transparent 70%), #0B1120; color: #FFFFFF;">
      <div class="w-full ${isStory ? 'pt-40' : 'pt-8'}">
        ${renderBrandHeader(brandKit, badgeText)}
      </div>

      <div class="my-auto px-16 text-right z-10">
        <span class="text-sky-400 font-black text-xl uppercase tracking-widest block mb-2">WE ARE HIRING • فرصة وظيفية</span>
        <h1 class="font-black leading-snug text-white mb-4" style="font-size: ${titleSize}px;">${jobTitle}</h1>
        <p class="text-slate-300 font-medium text-xl leading-relaxed max-w-3xl mb-8">${requirements}</p>

        <div class="grid grid-cols-2 gap-4 max-w-2xl">
          <div class="p-4 rounded-2xl bg-white/5 border border-white/10">
            <span class="text-xs font-bold text-slate-400 block">${ICONS.location} نموذج العمل</span>
            <span class="font-black text-base text-sky-300 mt-1 block">${location}</span>
          </div>
          <div class="p-4 rounded-2xl bg-white/5 border border-white/10">
            <span class="text-xs font-bold text-slate-400 block">${ICONS.clock} فترة التقديم</span>
            <span class="font-black text-base text-amber-300 mt-1 block">${deadline}</span>
          </div>
        </div>
      </div>

      <div class="${isStory ? 'pb-36' : ''} z-20">
        ${renderBrandFooter(brandKit, isCircle)}
      </div>
    </div>
  `;
}

/* ==========================================================================
   8. Template: Greeting & Celebration
   ========================================================================== */
function renderGreetingHoliday({ canvasState, brandKit, isStory, isCircle }) {
  const { content } = canvasState;
  const title = content.headline || 'أطيب التهاني والتبريكات بمناسبة عيد الفطر المبارك';
  const message = content.subheadline || 'يسرنا أن نتقدم إليكم بخالص التهاني، سائلين المولى أن يعيده عليكم بالخير واليمن والبركات.';
  const badgeText = content.badgeText || 'كل عام وأنتم بخير ✨';
  const titleSize = getScaledFontSize(title, isStory ? 60 : 50, 35);

  return `
    <div class="w-full h-full flex flex-col justify-between items-center text-center overflow-hidden relative" style="background: radial-gradient(circle at 50% 35%, rgba(245, 158, 11, 0.2), transparent 70%), #070B14; color: #FFFFFF;">
      <!-- Glowing Crescent / Lantern Decorative SVG Background -->
      <div class="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        <svg class="w-[600px] h-[600px]" viewBox="0 0 100 100" fill="currentColor"><path d="M50 0 A50 50 0 1 0 100 50 A40 40 0 1 1 50 0 Z"/></svg>
      </div>

      <div class="w-full ${isStory ? 'pt-40' : 'pt-8'} px-12 flex items-center justify-between z-20">
        <span class="font-black text-xl text-slate-200">${brandKit.brandName || 'الهوية الذكية'}</span>
        <div class="px-5 py-2 rounded-2xl font-black text-sm text-slate-900 bg-amber-400 shadow-lg">${badgeText}</div>
      </div>

      <div class="my-auto px-16 z-10 flex flex-col items-center">
        <div class="w-16 h-16 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center text-3xl mb-6 shadow-glow">
          🌙
        </div>
        <h1 class="font-black leading-relaxed tracking-wide text-white max-w-4xl mb-4" style="font-size: ${titleSize}px;">
          ${title}
        </h1>
        <div class="w-24 h-1 rounded-full bg-gradient-to-r from-transparent via-amber-400 to-transparent my-4"></div>
        <p class="text-slate-300 font-semibold text-2xl leading-relaxed max-w-3xl">${message}</p>
      </div>

      <div class="w-full ${isStory ? 'pb-36' : ''} z-20">
        ${renderBrandFooter(brandKit, isCircle)}
      </div>
    </div>
  `;
}

window.StudioTemplates = {
  CONFIGS: TEMPLATE_CONFIGS,
  ASPECT_RATIOS: ASPECT_RATIOS,
  renderPosterHTML: renderPosterHTML
};
