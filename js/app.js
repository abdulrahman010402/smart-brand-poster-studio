/**
 * Smart Brand Poster Studio - Enhanced Main Application Controller (V2.1)
 * Fully cohesive Light & Dark theme support, Bilingual AR/EN, and Advanced Image Controls.
 */

const DEFAULT_BRAND_KIT = {
  brandName: 'متجر النخبة الذكي',
  brandNameEn: 'Apex Smart Studio',
  brandSlogan: 'الجودة والابتكار في كل تفصيل',
  brandSloganEn: 'Excellence & Precision in Every Detail',
  primaryColor: '#1E3A8A',
  secondaryColor: '#0284C7',
  accentColor: '#F59E0B',
  bgColor: '#FFFFFF',
  fontFamily: 'Cairo',
  contactPhone: '+966 50 123 4567',
  socialHandle: '@apex_studio_sa',
  logoBase64: null
};

const DEFAULT_ACTIVE_CANVAS = {
  templateId: 'product_ad',
  aspectRatio: '4:5',
  width: 1080,
  height: 1350,
  content: {
    headline: 'سماعة الرأس اللاسلكية الاحترافية Pro Max',
    subheadline: 'عزل صوتي فائق وبطارية تدوم حتى 40 ساعة متواصلة مع صوت نقي ثلاثي الأبعاد.',
    priceCurrent: '299 ر.س',
    priceOld: '450 ر.س',
    badgeText: 'خصم خاص 35%',
    speakerName: 'م. عبد الرحمن الشهري',
    speakerRole: 'خبير الذكاء الاصطناعي وعلم البيانات',
    eventDate: 'الأربعاء، 28 أكتوبر 2026',
    eventTime: '6:00 م - 8:30 م',
    eventLocation: 'المدرج الرئيسي - كلية الحاسب',
    bio: 'شغوفة بتمكين الكفاءات الوطنية وبناء حلول رقمية ذات أثر مستدام.'
  },
  imageConfig: {
    zoom: 1.0,
    panX: 0,
    panY: 0,
    rotate: 0,
    flipH: false,
    flipV: false,
    brightness: 100,
    contrast: 100,
    fitMode: 'contain',
    shadow: true,
    border: false
  },
  imageSrc: null
};

class PosterStudioApp {
  constructor() {
    this.brandKit = { ...DEFAULT_BRAND_KIT };
    this.activeCanvas = JSON.parse(JSON.stringify(DEFAULT_ACTIVE_CANVAS));
    this.currentTheme = localStorage.getItem('sbps_theme') || 'dark';
    this.activeCategory = 'all';
    this.zoomScale = 1;
    this.manualZoomFactor = 1.0;
    this.showSafeZones = false;
    this.activeTab = 'content';

    this.init();
  }

  async init() {
    this.loadStateFromStorage();
    this.cacheDOM();
    this.applyTheme(this.currentTheme);
    window.studioI18n.applyLanguage();
    this.bindEvents();
    this.renderDynamicFields();
    this.renderSavedPresetsList();
    this.applyBrandKitStyles();
    this.updateAspectRatioUI();
    this.renderPoster();
    this.setupResizeObserver();

    setTimeout(() => {
      const isAr = window.studioI18n.currentLang === 'ar';
      window.studioExporter?.showToast(isAr ? 'أهلاً بك في استوديو الهوية الموحدة الذكي 🎨' : 'Welcome to Smart Brand Poster Studio 🎨');
    }, 600);
  }

  cacheDOM() {
    this.dom = {
      // Containers
      appContainer: document.getElementById('app-container'),
      workspace: document.getElementById('canvas-workspace'),
      viewportWrapper: document.getElementById('canvas-viewport-wrapper'),
      posterCanvas: document.getElementById('poster-canvas'),
      
      // Dynamic inputs & templates
      dynamicFieldsContainer: document.getElementById('dynamic-fields-container'),
      templateCardsContainer: document.getElementById('template-cards-container'),
      aspectRatioButtonsContainer: document.getElementById('aspect-ratio-buttons'),
      presetsListContainer: document.getElementById('presets-list-container'),
      categoryChipsContainer: document.getElementById('category-chips-container'),
      
      // Theme & Language toggles
      btnToggleTheme: document.getElementById('btn-toggle-theme'),
      btnToggleLang: document.getElementById('btn-toggle-lang'),

      // Brand Kit Form Elements
      brandNameInput: document.getElementById('brand-name-input'),
      brandSloganInput: document.getElementById('brand-slogan-input'),
      primaryColorInput: document.getElementById('primary-color-input'),
      primaryColorText: document.getElementById('primary-color-text'),
      secondaryColorInput: document.getElementById('secondary-color-input'),
      secondaryColorText: document.getElementById('secondary-color-text'),
      accentColorInput: document.getElementById('accent-color-input'),
      accentColorText: document.getElementById('accent-color-text'),
      bgColorInput: document.getElementById('bg-color-input'),
      bgColorText: document.getElementById('bg-color-text'),
      fontFamilySelect: document.getElementById('font-family-select'),
      contactPhoneInput: document.getElementById('contact-phone-input'),
      socialHandleInput: document.getElementById('social-handle-input'),
      logoFileInput: document.getElementById('logo-file-input'),
      logoPreviewImg: document.getElementById('logo-preview-img'),
      removeLogoBtn: document.getElementById('remove-logo-btn'),
      saveBrandKitBtn: document.getElementById('save-brand-kit-btn'),
      
      // Image Controls
      mainImageInput: document.getElementById('main-image-input'),
      imageDropZone: document.getElementById('image-drop-zone'),
      zoomSlider: document.getElementById('image-zoom-slider'),
      zoomValText: document.getElementById('image-zoom-val'),
      panXSlider: document.getElementById('image-pan-x-slider'),
      panXValText: document.getElementById('image-pan-x-val'),
      panYSlider: document.getElementById('image-pan-y-slider'),
      panYValText: document.getElementById('image-pan-y-val'),
      rotateSlider: document.getElementById('image-rotate-slider'),
      rotateValText: document.getElementById('image-rotate-val'),
      brightnessSlider: document.getElementById('image-brightness-slider'),
      brightnessValText: document.getElementById('image-brightness-val'),
      contrastSlider: document.getElementById('image-contrast-slider'),
      contrastValText: document.getElementById('image-contrast-val'),
      fitModeToggle: document.getElementById('image-fit-mode-toggle'),
      shadowToggle: document.getElementById('image-shadow-toggle'),
      borderToggle: document.getElementById('image-border-toggle'),
      btnFlipH: document.getElementById('btn-flip-h'),
      btnFlipV: document.getElementById('btn-flip-v'),
      resetImageControlsBtn: document.getElementById('reset-image-controls-btn'),

      // Custom Dimensions Inputs
      customWidthInput: document.getElementById('custom-width-input'),
      customHeightInput: document.getElementById('custom-height-input'),
      btnApplyCustomSize: document.getElementById('btn-apply-custom-size'),

      // Canvas Control Toolbar
      btnZoomIn: document.getElementById('btn-zoom-in'),
      btnZoomOut: document.getElementById('btn-zoom-out'),
      btnZoomReset: document.getElementById('btn-zoom-reset'),
      zoomPercentDisplay: document.getElementById('zoom-percent-display'),
      btnToggleSafeZones: document.getElementById('btn-toggle-safe-zones'),
      exportScaleSelect: document.getElementById('export-scale-select'),
      
      // Action Buttons
      btnExportPNG: document.getElementById('btn-export-png'),
      btnExportJPG: document.getElementById('btn-export-jpg'),
      btnExportWebP: document.getElementById('btn-export-webp'),
      btnSavePreset: document.getElementById('btn-save-preset'),
      btnResetDynamic: document.getElementById('btn-reset-dynamic'),
      btnExportBackup: document.getElementById('btn-export-backup'),
      importBackupInput: document.getElementById('import-backup-input')
    };
  }

  bindEvents() {
    // Theme Switcher Toggle (Dark / Light)
    this.dom.btnToggleTheme?.addEventListener('click', () => {
      const nextTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
      this.applyTheme(nextTheme);
    });

    // Language Switcher Toggle (العربية / English)
    this.dom.btnToggleLang?.addEventListener('click', () => {
      window.studioI18n.toggleLanguage();
      this.dom.btnToggleLang.innerText = window.studioI18n.currentLang === 'ar' ? 'English' : 'العربية';
      this.applyTheme(this.currentTheme);
      this.renderDynamicFields();
      this.renderTemplateCards();
      this.renderSavedPresetsList();
      this.renderPoster();
    });

    window.addEventListener('studio-language-changed', () => {
      this.renderDynamicFields();
      this.renderTemplateCards();
      this.renderSavedPresetsList();
    });

    // Tab Switching
    document.querySelectorAll('[data-tab-target]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const target = e.currentTarget.getAttribute('data-tab-target');
        this.switchTab(target);
      });
    });

    // Category Chips Filtering
    document.querySelectorAll('.category-chip').forEach(chip => {
      chip.addEventListener('click', (e) => {
        document.querySelectorAll('.category-chip').forEach(c => c.classList.remove('active'));
        e.currentTarget.classList.add('active');
        this.activeCategory = e.currentTarget.getAttribute('data-category') || 'all';
        this.renderTemplateCards();
      });
    });

    // Brand Kit color pickers
    const bindColor = (input, textInput, key) => {
      if (!input) return;
      input.addEventListener('input', (e) => {
        const val = e.target.value;
        if (textInput) textInput.value = val;
        this.brandKit[key] = val;
        this.applyBrandKitStyles();
        this.saveBrandKitToStorage();
      });
      if (textInput) {
        textInput.addEventListener('change', (e) => {
          input.value = e.target.value;
          this.brandKit[key] = e.target.value;
          this.applyBrandKitStyles();
          this.saveBrandKitToStorage();
        });
      }
    };

    bindColor(this.dom.primaryColorInput, this.dom.primaryColorText, 'primaryColor');
    bindColor(this.dom.secondaryColorInput, this.dom.secondaryColorText, 'secondaryColor');
    bindColor(this.dom.accentColorInput, this.dom.accentColorText, 'accentColor');
    bindColor(this.dom.bgColorInput, this.dom.bgColorText, 'bgColor');

    this.dom.brandNameInput?.addEventListener('input', (e) => {
      this.brandKit.brandName = e.target.value;
      this.renderPoster();
      this.saveBrandKitToStorage();
    });

    this.dom.brandSloganInput?.addEventListener('input', (e) => {
      this.brandKit.brandSlogan = e.target.value;
      this.renderPoster();
      this.saveBrandKitToStorage();
    });

    this.dom.fontFamilySelect?.addEventListener('change', (e) => {
      this.brandKit.fontFamily = e.target.value;
      this.applyBrandKitStyles();
      this.renderPoster();
      this.saveBrandKitToStorage();
    });

    this.dom.contactPhoneInput?.addEventListener('input', (e) => {
      this.brandKit.contactPhone = e.target.value;
      this.renderPoster();
      this.saveBrandKitToStorage();
    });

    this.dom.socialHandleInput?.addEventListener('input', (e) => {
      this.brandKit.socialHandle = e.target.value;
      this.renderPoster();
      this.saveBrandKitToStorage();
    });

    this.dom.saveBrandKitBtn?.addEventListener('click', () => {
      this.saveBrandKitToStorage();
      const isAr = window.studioI18n.currentLang === 'ar';
      window.studioExporter?.showToast(isAr ? 'تم حفظ إعدادات الهوية بنجاح! 💾' : 'Brand Kit saved successfully! 💾');
    });

    // Logo Upload with 400px compression
    this.dom.logoFileInput?.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (file) {
        const base64 = await this.compressImage(file, 400);
        this.brandKit.logoBase64 = base64;
        this.updateLogoPreview();
        this.renderPoster();
        this.saveBrandKitToStorage();
      }
    });

    this.dom.removeLogoBtn?.addEventListener('click', () => {
      this.brandKit.logoBase64 = null;
      this.updateLogoPreview();
      this.renderPoster();
      this.saveBrandKitToStorage();
    });

    // Main Image Upload & Drag-Drop
    this.dom.mainImageInput?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) this.loadMainImageFile(file);
    });

    const dropZone = this.dom.imageDropZone;
    if (dropZone) {
      ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          dropZone.classList.add('border-sky-400', 'bg-sky-500/10');
        });
      });
      ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          dropZone.classList.remove('border-sky-400', 'bg-sky-500/10');
        });
      });
      dropZone.addEventListener('drop', (e) => {
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
          this.loadMainImageFile(file);
        }
      });
    }

    // Paste from Clipboard
    window.addEventListener('paste', (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          this.loadMainImageFile(file);
          window.studioExporter?.showToast('تم إدراج الصورة من الحافظة! 📋');
          break;
        }
      }
    });

    // Advanced Image Transformation Sliders
    this.dom.zoomSlider?.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      this.activeCanvas.imageConfig.zoom = val;
      if (this.dom.zoomValText) this.dom.zoomValText.innerText = val.toFixed(1) + 'x';
      this.renderPoster();
    });

    this.dom.panXSlider?.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      this.activeCanvas.imageConfig.panX = val;
      if (this.dom.panXValText) this.dom.panXValText.innerText = val + 'px';
      this.renderPoster();
    });

    this.dom.panYSlider?.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      this.activeCanvas.imageConfig.panY = val;
      if (this.dom.panYValText) this.dom.panYValText.innerText = val + 'px';
      this.renderPoster();
    });

    this.dom.rotateSlider?.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      this.activeCanvas.imageConfig.rotate = val;
      if (this.dom.rotateValText) this.dom.rotateValText.innerText = val + '°';
      this.renderPoster();
    });

    this.dom.brightnessSlider?.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      this.activeCanvas.imageConfig.brightness = val;
      if (this.dom.brightnessValText) this.dom.brightnessValText.innerText = val + '%';
      this.renderPoster();
    });

    this.dom.contrastSlider?.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      this.activeCanvas.imageConfig.contrast = val;
      if (this.dom.contrastValText) this.dom.contrastValText.innerText = val + '%';
      this.renderPoster();
    });

    this.dom.fitModeToggle?.addEventListener('change', (e) => {
      this.activeCanvas.imageConfig.fitMode = e.target.checked ? 'contain' : 'cover';
      this.renderPoster();
    });

    this.dom.shadowToggle?.addEventListener('change', (e) => {
      this.activeCanvas.imageConfig.shadow = e.target.checked;
      this.renderPoster();
    });

    this.dom.borderToggle?.addEventListener('change', (e) => {
      this.activeCanvas.imageConfig.border = e.target.checked;
      this.renderPoster();
    });

    this.dom.btnFlipH?.addEventListener('click', () => {
      this.activeCanvas.imageConfig.flipH = !this.activeCanvas.imageConfig.flipH;
      this.dom.btnFlipH.classList.toggle('bg-sky-500/20', this.activeCanvas.imageConfig.flipH);
      this.renderPoster();
    });

    this.dom.btnFlipV?.addEventListener('click', () => {
      this.activeCanvas.imageConfig.flipV = !this.activeCanvas.imageConfig.flipV;
      this.dom.btnFlipV.classList.toggle('bg-sky-500/20', this.activeCanvas.imageConfig.flipV);
      this.renderPoster();
    });

    this.dom.resetImageControlsBtn?.addEventListener('click', () => {
      this.resetImageControls();
    });

    // Custom Dimensions Application
    this.dom.btnApplyCustomSize?.addEventListener('click', () => {
      const w = parseInt(this.dom.customWidthInput.value);
      const h = parseInt(this.dom.customHeightInput.value);
      if (w >= 300 && w <= 4000 && h >= 300 && h <= 4000) {
        this.activeCanvas.width = w;
        this.activeCanvas.height = h;
        this.activeCanvas.aspectRatio = 'custom';
        this.dom.posterCanvas.style.width = `${w}px`;
        this.dom.posterCanvas.style.height = `${h}px`;
        this.updateCanvasScale();
        this.renderPoster();
        window.studioExporter?.showToast(`تم تطبيق المقاس المخصص: ${w}×${h} px`);
      } else {
        alert('يرجى إدخال أبعاد صحيحة بين 300px و 4000px');
      }
    });

    // Canvas Workspace Zoom
    this.dom.btnZoomIn?.addEventListener('click', () => {
      this.manualZoomFactor = Math.min(this.manualZoomFactor + 0.1, 2.5);
      this.updateCanvasScale();
    });
    this.dom.btnZoomOut?.addEventListener('click', () => {
      this.manualZoomFactor = Math.max(this.manualZoomFactor - 0.1, 0.3);
      this.updateCanvasScale();
    });
    this.dom.btnZoomReset?.addEventListener('click', () => {
      this.manualZoomFactor = 1.0;
      this.updateCanvasScale();
    });

    // Toggle Safe Zones
    this.dom.btnToggleSafeZones?.addEventListener('click', () => {
      this.showSafeZones = !this.showSafeZones;
      this.dom.posterCanvas.classList.toggle('show-safe-zones', this.showSafeZones);
      this.dom.btnToggleSafeZones.classList.toggle('bg-sky-500/30', this.showSafeZones);
      this.dom.btnToggleSafeZones.classList.toggle('text-sky-400', this.showSafeZones);
    });

    // Export Resolution Multiplier Select
    this.dom.exportScaleSelect?.addEventListener('change', (e) => {
      window.studioExporter?.setExportScale(e.target.value);
    });

    // State Isolation Rule: "تفريغ الحقول لتصميم جديد"
    this.dom.btnResetDynamic?.addEventListener('click', () => {
      this.resetDynamicContent();
    });

    // Save Preset to IndexedDB
    this.dom.btnSavePreset?.addEventListener('click', async () => {
      await this.saveCurrentPreset();
    });

    // Export Buttons
    this.dom.btnExportPNG?.addEventListener('click', () => {
      this.exportPoster('png');
    });
    this.dom.btnExportJPG?.addEventListener('click', () => {
      this.exportPoster('jpeg');
    });
    this.dom.btnExportWebP?.addEventListener('click', () => {
      this.exportPoster('webp');
    });

    // Backup JSON Export & Import
    this.dom.btnExportBackup?.addEventListener('click', () => {
      this.exportBackupJSON();
    });

    this.dom.importBackupInput?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) this.importBackupJSON(file);
    });
  }

  applyTheme(theme) {
    this.currentTheme = theme;
    localStorage.setItem('sbps_theme', theme);
    
    // Toggle on both html and body for Tailwind & Vanilla CSS
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.classList.toggle('light', !isDark);
    document.body.classList.toggle('dark-theme', isDark);
    document.body.classList.toggle('light-theme', !isDark);
    
    // Update theme toggle button label and icon
    if (this.dom.btnToggleTheme) {
      const isAr = window.studioI18n.currentLang === 'ar';
      if (isDark) {
        // In dark mode, button allows switching to light mode
        this.dom.btnToggleTheme.innerHTML = `
          <svg class="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"/>
          </svg>
          <span class="hidden md:inline">${isAr ? 'الوضع النهاري' : 'Light Mode'}</span>
        `;
        this.dom.btnToggleTheme.title = isAr ? 'التبديل إلى الوضع النهاري الفاتح' : 'Switch to Light Mode';
      } else {
        // In light mode, button allows switching to dark mode
        this.dom.btnToggleTheme.innerHTML = `
          <svg class="w-4 h-4 text-slate-700" fill="currentColor" viewBox="0 0 20 20">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>
          </svg>
          <span class="hidden md:inline">${isAr ? 'الوضع المظلم' : 'Dark Mode'}</span>
        `;
        this.dom.btnToggleTheme.title = isAr ? 'التبديل إلى الوضع الليلي الداكن' : 'Switch to Dark Mode';
      }
    }
    
    this.renderDynamicFields();
    this.renderTemplateCards();
    this.renderSavedPresetsList();
    this.updateAspectRatioUI();
  }

  switchTab(tabId) {
    this.activeTab = tabId;
    document.querySelectorAll('[data-tab-target]').forEach(btn => {
      const active = btn.getAttribute('data-tab-target') === tabId;
      btn.classList.toggle('active', active);
    });

    document.querySelectorAll('.tab-content').forEach(pane => {
      pane.classList.remove('active');
    });

    const activePane = document.getElementById(`tab-content-${tabId}`);
    if (activePane) activePane.classList.add('active');
  }

  applyBrandKitStyles() {
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', this.brandKit.primaryColor);
    root.style.setProperty('--brand-secondary', this.brandKit.secondaryColor);
    root.style.setProperty('--brand-accent', this.brandKit.accentColor);
    root.style.setProperty('--brand-bg', this.brandKit.bgColor);
    root.style.setProperty('--brand-font', `'${this.brandKit.fontFamily}', sans-serif`);

    if (this.dom.brandNameInput) this.dom.brandNameInput.value = this.brandKit.brandName || '';
    if (this.dom.brandSloganInput) this.dom.brandSloganInput.value = this.brandKit.brandSlogan || '';
    if (this.dom.primaryColorInput) this.dom.primaryColorInput.value = this.brandKit.primaryColor;
    if (this.dom.primaryColorText) this.dom.primaryColorText.value = this.brandKit.primaryColor;
    if (this.dom.secondaryColorInput) this.dom.secondaryColorInput.value = this.brandKit.secondaryColor;
    if (this.dom.secondaryColorText) this.dom.secondaryColorText.value = this.brandKit.secondaryColor;
    if (this.dom.accentColorInput) this.dom.accentColorInput.value = this.brandKit.accentColor;
    if (this.dom.accentColorText) this.dom.accentColorText.value = this.brandKit.accentColor;
    if (this.dom.bgColorInput) this.dom.bgColorInput.value = this.brandKit.bgColor;
    if (this.dom.bgColorText) this.dom.bgColorText.value = this.brandKit.bgColor;
    if (this.dom.fontFamilySelect) this.dom.fontFamilySelect.value = this.brandKit.fontFamily;
    if (this.dom.contactPhoneInput) this.dom.contactPhoneInput.value = this.brandKit.contactPhone || '';
    if (this.dom.socialHandleInput) this.dom.socialHandleInput.value = this.brandKit.socialHandle || '';

    this.updateLogoPreview();
  }

  updateLogoPreview() {
    if (this.brandKit.logoBase64) {
      this.dom.logoPreviewImg.src = this.brandKit.logoBase64;
      this.dom.logoPreviewImg.classList.remove('hidden');
      this.dom.removeLogoBtn?.classList.remove('hidden');
      document.getElementById('no-logo-text')?.classList.add('hidden');
    } else {
      this.dom.logoPreviewImg.src = '';
      this.dom.logoPreviewImg.classList.add('hidden');
      this.dom.removeLogoBtn?.classList.add('hidden');
      document.getElementById('no-logo-text')?.classList.remove('hidden');
    }
  }

  renderDynamicFields() {
    const config = window.StudioTemplates.CONFIGS[this.activeCanvas.templateId];
    if (!config || !this.dom.dynamicFieldsContainer) return;

    const isEn = window.studioI18n.currentLang === 'en';
    this.dom.dynamicFieldsContainer.innerHTML = '';

    config.fields.forEach(field => {
      const val = this.activeCanvas.content[field.id] || '';
      const label = isEn && field.labelEn ? field.labelEn : field.label;
      const placeholder = isEn && field.placeholderEn ? field.placeholderEn : field.placeholder;
      
      const div = document.createElement('div');
      div.className = 'mb-4';

      div.innerHTML = `
        <label class="block text-xs font-bold mb-1.5 flex items-center justify-between">
          <span>${label}</span>
          <span class="text-[10px] font-normal opacity-70">${isEn ? 'Live' : 'تحديث فوري'}</span>
        </label>
        ${field.type === 'textarea' ? `
          <textarea 
            id="field-${field.id}" 
            rows="3" 
            placeholder="${placeholder}"
            class="w-full px-3.5 py-2.5 rounded-xl transition focus:ring-1 focus:ring-sky-400 resize-none text-sm"
          >${val}</textarea>
        ` : `
          <input 
            type="text" 
            id="field-${field.id}" 
            value="${val}" 
            placeholder="${placeholder}"
            class="w-full px-3.5 py-2.5 rounded-xl transition focus:ring-1 focus:ring-sky-400 text-sm"
          />
        `}
      `;

      const input = div.querySelector(`#field-${field.id}`);
      input.addEventListener('input', (e) => {
        this.activeCanvas.content[field.id] = e.target.value;
        this.renderPoster();
        this.saveActiveCanvasToStorage();
      });

      this.dom.dynamicFieldsContainer.appendChild(div);
    });

    this.renderTemplateCards();
  }

  renderTemplateCards() {
    if (!this.dom.templateCardsContainer) return;
    this.dom.templateCardsContainer.innerHTML = '';

    const isEn = window.studioI18n.currentLang === 'en';

    Object.values(window.StudioTemplates.CONFIGS).forEach(tmpl => {
      if (this.activeCategory !== 'all' && tmpl.category !== this.activeCategory) {
        return;
      }

      const active = tmpl.id === this.activeCanvas.templateId;
      const card = document.createElement('div');
      card.className = `template-card p-3.5 rounded-2xl ${active ? 'active' : ''} flex items-center justify-between cursor-pointer transition`;
      
      const title = isEn && tmpl.nameEn ? tmpl.nameEn : tmpl.name;
      const catLabel = tmpl.categoryLabel;

      card.innerHTML = `
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white ${active ? 'bg-sky-500' : 'bg-slate-700'}">
            ${title.charAt(0)}
          </div>
          <div>
            <h4 class="font-bold text-sm leading-tight">${title}</h4>
            <span class="text-xs opacity-75">${catLabel}</span>
          </div>
        </div>
        ${active ? `<span class="w-3 h-3 rounded-full bg-sky-400 shadow-glow"></span>` : ''}
      `;

      card.addEventListener('click', () => {
        this.setTemplate(tmpl.id);
      });

      this.dom.templateCardsContainer.appendChild(card);
    });
  }

  setTemplate(templateId) {
    if (this.activeCanvas.templateId === templateId) return;
    this.activeCanvas.templateId = templateId;
    
    const config = window.StudioTemplates.CONFIGS[templateId];
    if (config) {
      const isEn = window.studioI18n.currentLang === 'en';
      if (!this.activeCanvas.content.badgeText) {
        this.activeCanvas.content.badgeText = isEn ? config.defaultBadgeEn : config.defaultBadge;
      }
    }

    this.renderDynamicFields();
    this.renderPoster();
    this.saveActiveCanvasToStorage();
  }

  updateAspectRatioUI() {
    const currentRatio = this.activeCanvas.aspectRatio;

    document.querySelectorAll('[data-aspect-ratio]').forEach(btn => {
      const ratio = btn.getAttribute('data-aspect-ratio');
      const active = ratio === currentRatio;
      btn.classList.toggle('active', active);
    });

    const info = window.StudioTemplates.ASPECT_RATIOS[currentRatio];
    if (info) {
      this.activeCanvas.width = info.width;
      this.activeCanvas.height = info.height;
      this.dom.posterCanvas.style.width = `${info.width}px`;
      this.dom.posterCanvas.style.height = `${info.height}px`;
      this.dom.posterCanvas.classList.toggle('is-circle-preview', currentRatio === '1:1-circle');
    }

    this.updateCanvasScale();
  }

  setAspectRatio(ratio) {
    if (!window.StudioTemplates.ASPECT_RATIOS[ratio]) return;
    this.activeCanvas.aspectRatio = ratio;
    this.updateAspectRatioUI();
    this.renderPoster();
    this.saveActiveCanvasToStorage();
  }

  renderPoster() {
    const html = window.StudioTemplates.renderPosterHTML(this.activeCanvas, this.brandKit);
    this.dom.posterCanvas.innerHTML = `
      ${html}
      <div class="safe-zone-overlay">
        <div class="safe-zone-top">Instagram / Story Top Safe Zone (180px)</div>
        <div class="safe-zone-bottom">Bottom Safe Zone (200px)</div>
      </div>
      <div class="profile-circle-mask"></div>
    `;
  }

  setupResizeObserver() {
    this.updateCanvasScale();
    window.addEventListener('resize', () => this.updateCanvasScale());
  }

  updateCanvasScale() {
    if (!this.dom.workspace || !this.dom.viewportWrapper) return;

    const availableWidth = this.dom.workspace.clientWidth - 48;
    const availableHeight = this.dom.workspace.clientHeight - 48;
    const targetWidth = this.activeCanvas.width || 1080;
    const targetHeight = this.activeCanvas.height || 1350;

    const fitScale = Math.min(
      availableWidth / targetWidth,
      availableHeight / targetHeight,
      0.95
    );

    this.zoomScale = Math.max(fitScale * this.manualZoomFactor, 0.12);

    this.dom.viewportWrapper.style.width = `${targetWidth}px`;
    this.dom.viewportWrapper.style.height = `${targetHeight}px`;
    this.dom.viewportWrapper.style.transform = `scale(${this.zoomScale})`;

    if (this.dom.zoomPercentDisplay) {
      this.dom.zoomPercentDisplay.innerText = `${Math.round(this.zoomScale * 100)}%`;
    }
  }

  loadMainImageFile(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      this.activeCanvas.imageSrc = e.target.result;
      this.renderPoster();
      this.saveActiveCanvasToStorage();
      const isAr = window.studioI18n.currentLang === 'ar';
      window.studioExporter?.showToast(isAr ? 'تم رفع الصورة بنجاح! 📸' : 'Image loaded successfully! 📸');
    };
    reader.readAsDataURL(file);
  }

  resetImageControls() {
    this.activeCanvas.imageConfig = {
      zoom: 1.0,
      panX: 0,
      panY: 0,
      rotate: 0,
      flipH: false,
      flipV: false,
      brightness: 100,
      contrast: 100,
      fitMode: 'contain',
      shadow: true,
      border: false
    };

    if (this.dom.zoomSlider) this.dom.zoomSlider.value = 1.0;
    if (this.dom.zoomValText) this.dom.zoomValText.innerText = '1.0x';
    if (this.dom.panXSlider) this.dom.panXSlider.value = 0;
    if (this.dom.panXValText) this.dom.panXValText.innerText = '0px';
    if (this.dom.panYSlider) this.dom.panYSlider.value = 0;
    if (this.dom.panYValText) this.dom.panYValText.innerText = '0px';
    if (this.dom.rotateSlider) this.dom.rotateSlider.value = 0;
    if (this.dom.rotateValText) this.dom.rotateValText.innerText = '0°';
    if (this.dom.brightnessSlider) this.dom.brightnessSlider.value = 100;
    if (this.dom.brightnessValText) this.dom.brightnessValText.innerText = '100%';
    if (this.dom.contrastSlider) this.dom.contrastSlider.value = 100;
    if (this.dom.contrastValText) this.dom.contrastValText.innerText = '100%';
    if (this.dom.fitModeToggle) this.dom.fitModeToggle.checked = true;
    if (this.dom.shadowToggle) this.dom.shadowToggle.checked = true;
    if (this.dom.borderToggle) this.dom.borderToggle.checked = false;

    this.renderPoster();
    this.saveActiveCanvasToStorage();
  }

  resetDynamicContent() {
    const isAr = window.studioI18n.currentLang === 'ar';
    const confirmed = confirm(window.studioI18n.t('resetConfirmMsg'));
    if (!confirmed) return;

    this.activeCanvas.content = {
      headline: '',
      subheadline: '',
      priceCurrent: '',
      priceOld: '',
      badgeText: '',
      speakerName: '',
      speakerRole: '',
      eventDate: '',
      eventTime: '',
      eventLocation: '',
      bio: ''
    };
    this.activeCanvas.imageSrc = null;

    this.resetImageControls();
    this.renderDynamicFields();
    this.renderPoster();
    this.saveActiveCanvasToStorage();
    window.studioExporter?.showToast(window.studioI18n.t('resetSuccessMsg'));
  }

  compressImage(file, maxWidth = 400) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/png'));
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async saveCurrentPreset() {
    const isAr = window.studioI18n.currentLang === 'ar';
    const defaultTitle = `${this.brandKit.brandName} - ${new Date().toLocaleTimeString(isAr ? 'ar-SA' : 'en-US')}`;
    const title = prompt(window.studioI18n.t('saveCurrentPresetPrompt'), defaultTitle);
    if (!title) return;

    const thumbnail = await window.studioExporter?.generateThumbnail(this.dom.posterCanvas);

    const preset = {
      id: 'preset_' + Date.now(),
      title: title,
      timestamp: new Date().toISOString(),
      templateId: this.activeCanvas.templateId,
      aspectRatio: this.activeCanvas.aspectRatio,
      thumbnail: thumbnail,
      data: JSON.parse(JSON.stringify(this.activeCanvas))
    };

    await window.studioDB.savePreset(preset);
    this.renderSavedPresetsList();
    window.studioExporter?.showToast(isAr ? 'تم حفظ التصميم في قائمة المفضلة بنجاح! ⭐' : 'Design saved to favorites! ⭐');
  }

  async renderSavedPresetsList() {
    if (!this.dom.presetsListContainer) return;
    const presets = await window.studioDB.getAllPresets();
    const isAr = window.studioI18n.currentLang === 'ar';

    if (presets.length === 0) {
      this.dom.presetsListContainer.innerHTML = `
        <div class="text-center py-8 opacity-60">
          <svg class="w-12 h-12 mx-auto mb-2 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/></svg>
          <p class="text-sm font-bold">${window.studioI18n.t('noPresetsText')}</p>
          <p class="text-xs opacity-70 mt-1">${window.studioI18n.t('noPresetsSub')}</p>
        </div>
      `;
      return;
    }

    this.dom.presetsListContainer.innerHTML = '';
    presets.forEach(p => {
      const card = document.createElement('div');
      card.className = 'p-3 rounded-2xl flex items-center justify-between gap-3 hover:border-sky-400 transition border';
      
      const dateStr = new Date(p.timestamp).toLocaleDateString(isAr ? 'ar-SA' : 'en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

      card.innerHTML = `
        <div class="flex items-center gap-3 overflow-hidden">
          <div class="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center border opacity-90">
            ${p.thumbnail ? `<img src="${p.thumbnail}" class="w-full h-full object-cover" />` : `<span class="text-xs">Preview</span>`}
          </div>
          <div class="overflow-hidden text-right">
            <h4 class="font-bold text-sm truncate">${p.title}</h4>
            <div class="flex items-center gap-2 text-[11px] opacity-70 mt-0.5">
              <span>${p.aspectRatio}</span>
              <span>•</span>
              <span>${dateStr}</span>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-1.5 flex-shrink-0">
          <button class="btn-load-preset p-2 rounded-xl bg-sky-500/20 text-sky-500 hover:bg-sky-500 hover:text-white transition" title="${window.studioI18n.t('loadPresetTitle')}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
          </button>
          <button class="btn-delete-preset p-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition" title="${window.studioI18n.t('deletePresetTitle')}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          </button>
        </div>
      `;

      card.querySelector('.btn-load-preset').addEventListener('click', () => {
        this.loadPreset(p);
      });

      card.querySelector('.btn-delete-preset').addEventListener('click', async () => {
        if (confirm(`Delete "${p.title}"?`)) {
          await window.studioDB.deletePreset(p.id);
          this.renderSavedPresetsList();
        }
      });

      this.dom.presetsListContainer.appendChild(card);
    });
  }

  loadPreset(preset) {
    this.activeCanvas = JSON.parse(JSON.stringify(preset.data));
    this.updateAspectRatioUI();
    this.renderDynamicFields();
    this.renderPoster();
    this.saveActiveCanvasToStorage();
    this.switchTab('content');
    window.studioExporter?.showToast(`Restored: "${preset.title}" 🚀`);
  }

  exportPoster(format = 'png') {
    const width = this.activeCanvas.width;
    const height = this.activeCanvas.height;
    const templateName = this.activeCanvas.templateId;
    const ext = format === 'jpeg' ? 'jpg' : format === 'webp' ? 'webp' : 'png';
    const filename = `brand-poster-${templateName}-${width}x${height}-${Date.now()}.${ext}`;

    window.studioExporter?.exportImage(this.dom.posterCanvas, {
      format: format,
      width: width,
      height: height,
      filename: filename
    });
  }

  async exportBackupJSON() {
    const presets = await window.studioDB.getAllPresets();
    const backupData = {
      app: 'Smart Brand Poster Studio',
      version: '2.1',
      exportDate: new Date().toISOString(),
      brandKit: this.brandKit,
      activeCanvas: this.activeCanvas,
      savedPresets: presets
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `brand_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    window.studioExporter?.showToast('brand_backup.json exported! 📦');
  }

  async importBackupJSON(file) {
    try {
      const text = await file.text();
      const data = JSON.parse(text);

      if (!data.brandKit) {
        throw new Error('Invalid format');
      }

      this.brandKit = { ...this.brandKit, ...data.brandKit };
      if (data.activeCanvas) {
        this.activeCanvas = { ...this.activeCanvas, ...data.activeCanvas };
      }

      this.saveBrandKitToStorage();
      this.saveActiveCanvasToStorage();
      this.applyBrandKitStyles();
      this.updateAspectRatioUI();
      this.renderDynamicFields();

      if (Array.isArray(data.savedPresets)) {
        for (const p of data.savedPresets) {
          await window.studioDB.savePreset(p);
        }
        this.renderSavedPresetsList();
      }

      this.renderPoster();
      window.studioExporter?.showToast('Backup restored successfully! 🎉');
    } catch (e) {
      alert('Failed to import backup file.');
      console.error(e);
    }
  }

  saveBrandKitToStorage() {
    try {
      localStorage.setItem('sbps_brandKit', JSON.stringify(this.brandKit));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }

  saveActiveCanvasToStorage() {
    try {
      const canvasCopy = JSON.parse(JSON.stringify(this.activeCanvas));
      if (canvasCopy.imageSrc && canvasCopy.imageSrc.length > 500000) {
        canvasCopy.imageSrc = null;
      }
      localStorage.setItem('sbps_activeCanvas', JSON.stringify(canvasCopy));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }

  loadStateFromStorage() {
    try {
      const savedKit = localStorage.getItem('sbps_brandKit');
      if (savedKit) {
        this.brandKit = { ...DEFAULT_BRAND_KIT, ...JSON.parse(savedKit) };
      }

      const savedCanvas = localStorage.getItem('sbps_activeCanvas');
      if (savedCanvas) {
        const parsed = JSON.parse(savedCanvas);
        this.activeCanvas = {
          ...DEFAULT_ACTIVE_CANVAS,
          ...parsed,
          content: { ...DEFAULT_ACTIVE_CANVAS.content, ...(parsed.content || {}) },
          imageConfig: { ...DEFAULT_ACTIVE_CANVAS.imageConfig, ...(parsed.imageConfig || {}) }
        };
      }
    } catch (e) {
      console.warn('LocalStorage read error:', e);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.posterStudio = new PosterStudioApp();
});
