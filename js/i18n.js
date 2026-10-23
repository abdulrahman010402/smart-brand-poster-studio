/**
 * Smart Brand Poster Studio - Bilingual Internationalization (i18n)
 * Supports Arabic (RTL) & English (LTR) throughout the entire interface.
 */

const TRANSLATIONS = {
  ar: {
    appTitle: "استوديو الهوية الموحدة الذكي",
    appTagline: "اضبط الهوية مرة واحدة، ووّلد التصاميم للأبد",
    versionBadge: "V2.0 PRO المطور",
    
    // Navigation Tabs
    tabContent: "المحتوى",
    tabTemplates: "القالب والمقاس",
    tabDesign: "التصميم والألوان",
    tabBrand: "الهوية الثابتة",
    tabPresets: "المحفوظات",

    // Top Header
    savePresetBtn: "حفظ كمفضلة",
    exportPngBtn: "تصدير PNG",
    exportJpgBtn: "تصدير JPG",
    exportWebpBtn: "تصدير WebP",
    exportScaleLabel: "الدقة:",

    // Content Tab
    currentContentTitle: "محتوى البوستر الحالي",
    currentContentSub: "يتحدث البوستر مباشرة مع كل حرف تدخله",
    resetDynamicBtn: "تفريغ الحقول",
    resetConfirmMsg: "هل أنت متأكد من تفريغ حقول التصميم الحالي لبدء بوستر جديد؟ (ستبقى إعدادات الهوية الثابتة كما هي دون تغيير)",
    resetSuccessMsg: "تم تفريغ الحقول مع الحفاظ على الهوية الثابتة! 🧹",

    // Image Uploader & Controls
    imageSectionTitle: "صورة التصميم والتحكم المتقدم",
    resetImageBtn: "إعادة ضبط الصورة",
    dropZoneTitle: "اسحب وأفلت الصورة هنا أو انقر للاختيار",
    dropZoneSub: "يدعم اللصق المباشر من الحافظة (Ctrl + V)",
    zoomLabel: "التكبير / التصغير (Zoom)",
    panXLabel: "التحريك الأفقي (Pan X)",
    panYLabel: "التحريك العمودي (Pan Y)",
    rotateLabel: "تدوير الصورة (Rotate)",
    brightnessLabel: "السطوع (Brightness)",
    contrastLabel: "التباين (Contrast)",
    fitModeLabel: "احتواء (Contain)",
    shadowLabel: "ظل ناعم (Shadow)",
    borderLabel: "إطار ملون (Border)",
    flipHLabel: "قلب أفقي",
    flipVLabel: "قلب عمودي",

    // Templates Tab
    templatesTitle: "أنماط القوالب الذكية",
    templatesSub: "اختر النمط المناسب لغرض تصميمك",
    allCategories: "الكل",
    catEcommerce: "تجارة ومتاجر",
    catEvents: "فعاليات وأنشطة",
    catPersonal: "أعضاء ومتحدثين",
    catContent: "صناع محتوى",
    catFood: "مطاعم ومأكولات",
    catNews: "إعلانات وأخبار",
    catBusiness: "أعمال وتوظيف",

    // Aspect Ratios
    sizesTitle: "مقاسات منصات التواصل الاجتماعي",
    sizesSub: "إعادة توزيع وتكييف تلقائي دون تشويه أو قص نصوص",
    customSizeLabel: "مقاس مخصص (Custom)",
    customWidthPlaceholder: "العرض (px)",
    customHeightPlaceholder: "الارتفاع (px)",
    applyCustomSizeBtn: "تطبيق المقاس المخصص",

    // Brand Kit Tab
    brandTitle: "إعدادات الهوية الدائمة (Global Brand Kit)",
    brandSub: "تُحفظ في المتصفح وتُطبّق تلقائياً على كافة القوالب",
    saveBrandBtn: "حفظ الهوية",
    brandLogoLabel: "شعار الجهة أو المتجر (Logo PNG)",
    noLogoText: "لا يوجد",
    removeLogoBtn: "إزالة الشعار",
    logoHelpText: "يُفضل ملف PNG بخلفية شفافة (يُضغط تلقائياً لسرعة التخزين).",
    brandNameLabel: "اسم العلامة التجارية / النادي",
    brandNamePlaceholder: "مثال: متجر النخبة الذكي",
    brandSloganLabel: "الشعار اللفظي (Slogan)",
    brandSloganPlaceholder: "مثال: الجودة والابتكار في كل تفصيل",
    brandColorsTitle: "ألوان الهوية المعتمدة",
    primaryColorLabel: "اللون الأساسي (Primary)",
    secondaryColorLabel: "اللون الثانوي (Secondary)",
    accentColorLabel: "لون التمييز (Accent)",
    bgColorLabel: "لون الخلفية (Background)",
    fontFamilyLabel: "الخط المعتمد (Typography)",
    footerTitle: "بيانات التذييل الثابتة (Footer)",
    phoneLabel: "رقم الهاتف / واتساب",
    phonePlaceholder: "+966 50 000 0000",
    socialLabel: "معرف الحساب أو الموقع (Social Handle)",
    socialPlaceholder: "@brand_studio",

    // Advanced Design Tab
    designToneTitle: "نمط تصميم البوستر",
    toneLight: "بوستر فاتح (Light Poster)",
    toneDark: "بوستر داكن (Dark Poster)",
    bgTypeTitle: "نوع خلفية البوستر",
    bgSolid: "لون موحد",
    bgGradient: "تدرج لوني فخم",
    bgPattern: "زخرفة هندسية",
    overlayOpacityLabel: "شفافية طبقة التغميق",

    // Presets & Backup Tab
    presetsTitle: "التصاميم والمسودات المفضلة",
    presetsSub: "استدعاء سريع لأي تصميم سابق للتعديل عليه بضغطة زر",
    noPresetsText: "لا توجد تصاميم محفوظة بعد.",
    noPresetsSub: "احفظ تصميمك الحالي للرجوع إليه وتعديل نصوصه بضغطة زر.",
    saveCurrentPresetPrompt: "أدخل اسماً لحفظ هذا القالب / المسودة:",
    loadPresetTitle: "استدعاء وتعديل",
    deletePresetTitle: "حذف",
    backupTitle: "النسخ الاحتياطي ونقل الإعدادات",
    backupSub: "تصدير واستيراد ملف JSON للحفاظ على هويتك عند الانتقال لجهاز آخر.",
    exportBackupBtn: "تصدير نسخة JSON",
    importBackupBtn: "استيراد ملف JSON",

    // Workspace Toolbar
    liveBadge: "معاينة حية وتحديث فوري (60 FPS)",
    safeZonesBtn: "مناطق أمان الستوري",
    zoomFitBtn: "ملاءمة",
    themeToggleDark: "الوضع الداكن",
    themeToggleLight: "الوضع الفاتح",
    langToggle: "English"
  },

  en: {
    appTitle: "Smart Brand Poster Studio",
    appTagline: "Set Once, Generate Forever",
    versionBadge: "V2.0 PRO",

    // Navigation Tabs
    tabContent: "Content",
    tabTemplates: "Templates & Sizes",
    tabDesign: "Styling & Colors",
    tabBrand: "Brand Kit",
    tabPresets: "Saved Presets",

    // Top Header
    savePresetBtn: "Save Preset",
    exportPngBtn: "Export PNG",
    exportJpgBtn: "Export JPG",
    exportWebpBtn: "Export WebP",
    exportScaleLabel: "Scale:",

    // Content Tab
    currentContentTitle: "Current Poster Content",
    currentContentSub: "Poster updates in real-time with every keystroke",
    resetDynamicBtn: "Clear Fields",
    resetConfirmMsg: "Are you sure you want to clear current content fields? (Your Brand Kit settings will remain safely untouched)",
    resetSuccessMsg: "Fields cleared while preserving your Brand Kit! 🧹",

    // Image Uploader & Controls
    imageSectionTitle: "Smart Image & Advanced Controls",
    resetImageBtn: "Reset Image",
    dropZoneTitle: "Drag & drop image here or click to browse",
    dropZoneSub: "Supports instant clipboard paste (Ctrl + V)",
    zoomLabel: "Zoom (Scale)",
    panXLabel: "Horizontal Pan (X)",
    panYLabel: "Vertical Pan (Y)",
    rotateLabel: "Rotation (Degrees)",
    brightnessLabel: "Brightness",
    contrastLabel: "Contrast",
    fitModeLabel: "Contain Mode",
    shadowLabel: "Drop Shadow",
    borderLabel: "Accent Border",
    flipHLabel: "Flip Horizontal",
    flipVLabel: "Flip Vertical",

    // Templates Tab
    templatesTitle: "Smart Template Styles",
    templatesSub: "Pick the optimal template layout for your design purpose",
    allCategories: "All",
    catEcommerce: "E-Commerce",
    catEvents: "Events & Workshops",
    catPersonal: "Personal & Speaker",
    catContent: "Content Creators",
    catFood: "Food & Dining",
    catNews: "Announcements",
    catBusiness: "Business & Hiring",

    // Aspect Ratios
    sizesTitle: "Social Media Platform Sizes",
    sizesSub: "Intelligent auto-layout adaptation without cropping essential text",
    customSizeLabel: "Custom Dimensions",
    customWidthPlaceholder: "Width (px)",
    customHeightPlaceholder: "Height (px)",
    applyCustomSizeBtn: "Apply Custom Size",

    // Brand Kit Tab
    brandTitle: "Global Brand Kit",
    brandSub: "Saved in your browser and automatically applied to all templates",
    saveBrandBtn: "Save Brand Kit",
    brandLogoLabel: "Entity / Brand Logo (PNG)",
    noLogoText: "None",
    removeLogoBtn: "Remove Logo",
    logoHelpText: "Transparent PNG recommended (auto-compressed for fast local storage).",
    brandNameLabel: "Brand / Organization Name",
    brandNamePlaceholder: "e.g. Apex Tech Studio",
    brandSloganLabel: "Tagline / Slogan",
    brandSloganPlaceholder: "e.g. Excellence & Innovation in Every Detail",
    brandColorsTitle: "Brand Palette",
    primaryColorLabel: "Primary Color",
    secondaryColorLabel: "Secondary Color",
    accentColorLabel: "Accent Color",
    bgColorLabel: "Background Color",
    fontFamilyLabel: "Typography",
    footerTitle: "Persistent Footer Details",
    phoneLabel: "Phone / WhatsApp",
    phonePlaceholder: "+966 50 000 0000",
    socialLabel: "Social Handle / Website",
    socialPlaceholder: "@brand_studio",

    // Advanced Design Tab
    designToneTitle: "Poster Theme Tone",
    toneLight: "Light Poster Background",
    toneDark: "Dark Poster Background",
    bgTypeTitle: "Poster Background Style",
    bgSolid: "Solid Color",
    bgGradient: "Modern Gradient",
    bgPattern: "Geometric Pattern",
    overlayOpacityLabel: "Dark Overlay Opacity",

    // Presets & Backup Tab
    presetsTitle: "Saved Presets & Drafts",
    presetsSub: "Instant 1-click restore to edit previous poster contents",
    noPresetsText: "No saved presets yet.",
    noPresetsSub: "Save your active poster to easily recall and edit titles in seconds.",
    saveCurrentPresetPrompt: "Enter a title for this saved preset / draft:",
    loadPresetTitle: "Restore & Edit",
    deletePresetTitle: "Delete",
    backupTitle: "Backup & Restore",
    backupSub: "Export or import brand_backup.json to transfer your work across devices.",
    exportBackupBtn: "Export JSON Backup",
    importBackupBtn: "Import JSON Backup",

    // Workspace Toolbar
    liveBadge: "Live 60 FPS Real-time Preview",
    safeZonesBtn: "Story Safe Zones",
    zoomFitBtn: "Fit",
    themeToggleDark: "Dark UI",
    themeToggleLight: "Light UI",
    langToggle: "العربية"
  }
};

class StudioI18n {
  constructor() {
    this.currentLang = localStorage.getItem('sbps_lang') || 'ar';
  }

  t(key) {
    const dict = TRANSLATIONS[this.currentLang] || TRANSLATIONS.ar;
    return dict[key] !== undefined ? dict[key] : key;
  }

  setLanguage(lang) {
    if (lang !== 'ar' && lang !== 'en') return;
    this.currentLang = lang;
    localStorage.setItem('sbps_lang', lang);
    this.applyLanguage();
  }

  toggleLanguage() {
    this.setLanguage(this.currentLang === 'ar' ? 'en' : 'ar');
  }

  applyLanguage() {
    const html = document.documentElement;
    const isRtl = this.currentLang === 'ar';
    html.setAttribute('lang', this.currentLang);
    html.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    document.body.classList.toggle('lang-en', !isRtl);
    document.body.classList.toggle('lang-ar', isRtl);

    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });

    // Update all elements with data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.placeholder = this.t(key);
    });

    // Update all elements with data-i18n-title
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      el.title = this.t(key);
    });

    // Dispatch custom event for reactive rerenders
    window.dispatchEvent(new CustomEvent('studio-language-changed', { detail: { lang: this.currentLang } }));
  }
}

// Global instance
window.studioI18n = new StudioI18n();
