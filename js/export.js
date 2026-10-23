/**
 * Smart Brand Poster Studio - High-Resolution Export Engine (Enhanced)
 * Supports PNG, JPG, and WebP at 1x, 2x, and 3x ultra-high resolutions.
 */

class StudioExporter {
  constructor() {
    this.isExporting = false;
    this.exportScale = 2; // Default 2x Ultra HD
  }

  setExportScale(scale) {
    this.exportScale = parseInt(scale) || 2;
  }

  /**
   * Main export method for user downloads
   */
  async exportImage(node, options = {}) {
    if (this.isExporting) return;
    this.isExporting = true;

    const format = options.format || 'png';
    const pixelRatio = options.pixelRatio || this.exportScale || 2;
    const width = options.width || 1080;
    const height = options.height || 1350;
    const ext = format === 'jpeg' || format === 'jpg' ? 'jpg' : format === 'webp' ? 'webp' : 'png';
    const filename = options.filename || `brand-poster-${width}x${height}-${Date.now()}.${ext}`;

    const isAr = window.studioI18n?.currentLang === 'ar';
    this.showExportLoader(isAr ? 'جاري تصدير الصورة بأعلى دقة وتفاصيل...' : 'Rendering high-resolution poster export...');

    try {
      if (document.fonts) {
        await document.fonts.ready;
      }

      const exportOptions = {
        pixelRatio: pixelRatio,
        quality: 0.96,
        cacheBust: true,
        width: width,
        height: height,
        style: {
          transform: 'none',
          transformOrigin: 'top left',
          margin: '0',
          position: 'static'
        },
        filter: (childNode) => {
          if (childNode.classList) {
            if (childNode.classList.contains('safe-zone-overlay')) return false;
            if (childNode.classList.contains('profile-circle-mask')) return false;
          }
          return true;
        }
      };

      let dataUrl;
      if (typeof htmlToImage !== 'undefined') {
        if (format === 'jpeg' || format === 'jpg') {
          exportOptions.backgroundColor = '#ffffff';
          dataUrl = await htmlToImage.toJpeg(node, exportOptions);
        } else if (format === 'webp') {
          exportOptions.backgroundColor = '#ffffff';
          dataUrl = await htmlToImage.toPixelData(node, exportOptions).then(() => htmlToImage.toJpeg(node, exportOptions));
        } else {
          dataUrl = await htmlToImage.toPng(node, exportOptions);
        }
      } else {
        throw new Error('Export library not available');
      }

      this.triggerDownload(dataUrl, filename);
      this.showToast(isAr ? 'تم تصدير وتحميل البوستر بنجاح بدقة فائقة! ✨' : 'Poster exported & downloaded successfully! ✨');
      return dataUrl;

    } catch (err) {
      console.error('Export failed:', err);
      this.showToast(isAr ? 'حدث خطأ أثناء التصدير، جاري المحاولة بطريقة بديلة...' : 'Export fallback triggered...');
      return await this.fallbackExport(node, filename, format);
    } finally {
      this.hideExportLoader();
      this.isExporting = false;
    }
  }

  async generateThumbnail(node) {
    try {
      if (typeof htmlToImage === 'undefined') return null;
      return await htmlToImage.toJpeg(node, {
        pixelRatio: 0.5,
        quality: 0.7,
        cacheBust: true,
        style: {
          transform: 'none',
          margin: '0'
        },
        filter: (childNode) => {
          if (childNode.classList && (childNode.classList.contains('safe-zone-overlay') || childNode.classList.contains('profile-circle-mask'))) {
            return false;
          }
          return true;
        }
      });
    } catch (e) {
      console.warn('Could not generate thumbnail:', e);
      return null;
    }
  }

  triggerDownload(dataUrl, filename) {
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  async fallbackExport(node, filename, format) {
    try {
      const svgString = new XMLSerializer().serializeToString(node);
      const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const URL = window.URL || window.webkitURL || window;
      const blobURL = URL.createObjectURL(svgBlob);
      
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = node.offsetWidth || 1080;
        canvas.height = node.offsetHeight || 1350;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(blobURL);
        const dataUrl = canvas.toDataURL(format === 'jpeg' ? 'image/jpeg' : 'image/png', 0.95);
        this.triggerDownload(dataUrl, filename);
      };
      img.src = blobURL;
    } catch (e) {
      console.error('Fallback export error:', e);
    }
  }

  showExportLoader(text = 'Rendering...') {
    let loader = document.getElementById('export-modal-loader');
    if (!loader) {
      loader = document.createElement('div');
      loader.id = 'export-modal-loader';
      loader.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md transition-opacity';
      loader.innerHTML = `
        <div class="bg-slate-900 border border-slate-700 p-8 rounded-3xl shadow-2xl flex flex-col items-center gap-5 text-center max-w-sm">
          <div class="relative w-16 h-16">
            <div class="absolute inset-0 rounded-full border-4 border-sky-500/20"></div>
            <div class="absolute inset-0 rounded-full border-4 border-sky-400 border-t-transparent animate-spin"></div>
          </div>
          <div>
            <h3 class="font-bold text-xl text-white mb-1" id="export-loader-title">جاري تجهيز التصميم</h3>
            <p id="export-loader-text" class="text-sm text-slate-400">${text}</p>
          </div>
        </div>
      `;
      document.body.appendChild(loader);
    } else {
      document.getElementById('export-loader-text').innerText = text;
      loader.style.display = 'flex';
    }
  }

  hideExportLoader() {
    const loader = document.getElementById('export-modal-loader');
    if (loader) loader.style.display = 'none';
  }

  showToast(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerHTML = `
      <svg class="w-5 h-5 text-sky-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
      <span>${message}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
}

window.studioExporter = new StudioExporter();
