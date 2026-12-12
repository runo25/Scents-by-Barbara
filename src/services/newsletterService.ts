import { readStorage, STORAGE_KEYS, writeStorage } from './storage';

interface NewsletterRecord {
  email: string;
  subscribedAt: string;
}

export const newsletterService = {
  async getSubscription(): Promise<NewsletterRecord | null> {
    return readStorage<NewsletterRecord | null>(STORAGE_KEYS.NEWSLETTER, null);
  },

  async subscribe(email: string): Promise<NewsletterRecord> {
    const record: NewsletterRecord = {
      email: email.trim().toLowerCase(),
      subscribedAt: new Date().toISOString(),
    };
    writeStorage(STORAGE_KEYS.NEWSLETTER, record);
    return record;
  },
};
