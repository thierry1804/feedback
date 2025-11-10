import type { Feedback, QRCode } from '@/types';

const STORAGE_KEYS = {
  FEEDBACKS: 'feedback_hub_feedbacks',
  QR_CODES: 'feedback_hub_qr_codes',
  AUTH: 'feedback_hub_auth',
  THEME: 'feedback_hub_theme',
} as const;

export const storage = {
  // Feedbacks
  getFeedbacks: (): Feedback[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FEEDBACKS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveFeedbacks: (feedbacks: Feedback[]): void => {
    localStorage.setItem(STORAGE_KEYS.FEEDBACKS, JSON.stringify(feedbacks));
  },

  addFeedback: (feedback: Feedback): void => {
    const feedbacks = storage.getFeedbacks();
    feedbacks.push(feedback);
    storage.saveFeedbacks(feedbacks);
  },

  updateFeedback: (id: string, updates: Partial<Feedback>): void => {
    const feedbacks = storage.getFeedbacks();
    const index = feedbacks.findIndex(f => f.id === id);
    if (index !== -1) {
      feedbacks[index] = { ...feedbacks[index], ...updates };
      storage.saveFeedbacks(feedbacks);
    }
  },

  deleteFeedback: (id: string): void => {
    const feedbacks = storage.getFeedbacks();
    storage.saveFeedbacks(feedbacks.filter(f => f.id !== id));
  },

  // QR Codes
  getQRCodes: (): QRCode[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.QR_CODES);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveQRCodes: (qrCodes: QRCode[]): void => {
    localStorage.setItem(STORAGE_KEYS.QR_CODES, JSON.stringify(qrCodes));
  },

  addQRCode: (qrCode: QRCode): void => {
    const qrCodes = storage.getQRCodes();
    qrCodes.push(qrCode);
    storage.saveQRCodes(qrCodes);
  },

  updateQRCode: (id: string, updates: Partial<QRCode>): void => {
    const qrCodes = storage.getQRCodes();
    const index = qrCodes.findIndex(q => q.id === id);
    if (index !== -1) {
      qrCodes[index] = { ...qrCodes[index], ...updates };
      storage.saveQRCodes(qrCodes);
    }
  },

  deleteQRCode: (id: string): void => {
    const qrCodes = storage.getQRCodes();
    storage.saveQRCodes(qrCodes.filter(q => q.id !== id));
  },

  incrementQRScan: (zoneName: string): void => {
    const qrCodes = storage.getQRCodes();
    const qrCode = qrCodes.find(q => q.zoneName === zoneName);
    if (qrCode) {
      qrCode.scans += 1;
      storage.saveQRCodes(qrCodes);
    }
  },

  // Auth
  getAuth: (): { email: string; name: string } | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.AUTH);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  setAuth: (user: { email: string; name: string }): void => {
    localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(user));
  },

  clearAuth: (): void => {
    localStorage.removeItem(STORAGE_KEYS.AUTH);
  },

  // Theme
  getTheme: (): 'light' | 'dark' => {
    try {
      const theme = localStorage.getItem(STORAGE_KEYS.THEME);
      return (theme === 'dark' || theme === 'light') ? theme : 'light';
    } catch {
      return 'light';
    }
  },

  setTheme: (theme: 'light' | 'dark'): void => {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  },
};

