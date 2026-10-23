/**
 * Smart Brand Poster Studio - IndexedDB Storage Manager
 * Handles persistent storage for full presets and high-res images beyond LocalStorage limits.
 */

const DB_NAME = 'SmartBrandStudioDB';
const DB_VERSION = 1;
const STORE_PRESETS = 'savedPresets';

class StudioDB {
  constructor() {
    this.db = null;
    this.readyPromise = this.init();
  }

  init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_PRESETS)) {
          const store = db.createObjectStore(STORE_PRESETS, { keyPath: 'id' });
          store.createIndex('timestamp', 'timestamp', { unique: false });
          store.createIndex('templateId', 'templateId', { unique: false });
        }
      };

      request.onsuccess = (event) => {
        this.db = event.target.result;
        resolve(this.db);
      };

      request.onerror = (event) => {
        console.error('IndexedDB error:', event.target.error);
        reject(event.target.error);
      };
    });
  }

  async savePreset(preset) {
    await this.readyPromise;
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([STORE_PRESETS], 'readwrite');
      const store = tx.objectStore(STORE_PRESETS);
      
      const record = {
        id: preset.id || 'preset_' + Date.now(),
        title: preset.title || 'تصميم محفوظ ' + new Date().toLocaleDateString('ar-SA'),
        timestamp: preset.timestamp || new Date().toISOString(),
        templateId: preset.templateId,
        aspectRatio: preset.aspectRatio,
        thumbnail: preset.thumbnail || null,
        data: preset.data // complete activeCanvas snapshot
      };

      const request = store.put(record);
      request.onsuccess = () => resolve(record);
      request.onerror = (e) => reject(e.target.error);
    });
  }

  async getAllPresets() {
    await this.readyPromise;
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([STORE_PRESETS], 'readonly');
      const store = tx.objectStore(STORE_PRESETS);
      const request = store.getAll();

      request.onsuccess = () => {
        // Return sorted by timestamp descending
        const items = request.result || [];
        items.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        resolve(items);
      };
      request.onerror = (e) => reject(e.target.error);
    });
  }

  async getPreset(id) {
    await this.readyPromise;
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([STORE_PRESETS], 'readonly');
      const store = tx.objectStore(STORE_PRESETS);
      const request = store.get(id);

      request.onsuccess = () => resolve(request.result);
      request.onerror = (e) => reject(e.target.error);
    });
  }

  async deletePreset(id) {
    await this.readyPromise;
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([STORE_PRESETS], 'readwrite');
      const store = tx.objectStore(STORE_PRESETS);
      const request = store.delete(id);

      request.onsuccess = () => resolve(true);
      request.onerror = (e) => reject(e.target.error);
    });
  }

  async clearAll() {
    await this.readyPromise;
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([STORE_PRESETS], 'readwrite');
      const store = tx.objectStore(STORE_PRESETS);
      const request = store.clear();
      request.onsuccess = () => resolve(true);
      request.onerror = (e) => reject(e.target.error);
    });
  }
}

// Global instance for studio app
window.studioDB = new StudioDB();
