import { Member, Transaction, NewsItem, AgendaItem, Certificate, DocumentItem, SocialMediaSettings, Chairperson } from '../types';

const API_BASE = '/api';

// Generic Fetchers moved outside to avoid 'this' typing issues in object literal
async function fetchListData<T>(sheet: string): Promise<T[]> {
  const res = await fetch(`${API_BASE}/${sheet.toLowerCase()}`);
  if (!res.ok) throw new Error(`Failed to fetch ${sheet}`);
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

async function postData<T>(sheet: string, data: any): Promise<T> {
  const res = await fetch(`${API_BASE}/${sheet.toLowerCase()}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    if (errData.error === 'DUPLICATE_ENTRY') {
      throw new Error('DUPLICATE_ENTRY');
    }
    throw new Error(`Failed to save to ${sheet}`);
  }
  return res.json();
}

async function patchData<T>(sheet: string, id: string, updates: any): Promise<T> {
  const res = await fetch(`${API_BASE}/${sheet.toLowerCase()}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, ...updates }),
  });
  if (!res.ok) throw new Error(`Failed to update ${sheet}`);
  return res.json();
}

async function deleteData(sheet: string, id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/${sheet.toLowerCase()}/${id}`, {
    method: 'DELETE'
  });
  if (!res.ok) throw new Error(`Failed to delete from ${sheet}`);
}

export const apiService = {
  // Members
  async getMembers(): Promise<Member[]> {
    return fetchListData<Member>('members');
  },
  async addMember(member: Partial<Member>): Promise<Member> {
    return postData<Member>('members', member);
  },
  async updateMember(id: string, updates: Partial<Member>): Promise<Member> {
    return patchData<Member>('members', id, updates);
  },

  // Finance
  async getTransactions(): Promise<Transaction[]> {
    return fetchListData<Transaction>('transactions');
  },
  async addTransaction(tx: Partial<Transaction>): Promise<Transaction> {
    return postData<Transaction>('transactions', tx);
  },
  async deleteTransaction(id: string): Promise<void> {
    return deleteData('transactions', id);
  },

  // News
  async getNews(): Promise<NewsItem[]> {
    return fetchListData<NewsItem>('news');
  },
  async addNews(news: Partial<NewsItem>): Promise<NewsItem> {
    return postData<NewsItem>('news', news);
  },
  async updateNews(id: string, updates: Partial<NewsItem>): Promise<NewsItem> {
    return patchData<NewsItem>('news', id, updates);
  },
  async deleteNews(id: string): Promise<void> {
    return deleteData('news', id);
  },

  // Agenda
  async getAgenda(): Promise<AgendaItem[]> {
    return fetchListData<AgendaItem>('agenda');
  },
  async addAgenda(agenda: Partial<AgendaItem>): Promise<AgendaItem> {
    return postData<AgendaItem>('agenda', agenda);
  },
  async updateAgenda(id: string, updates: Partial<AgendaItem>): Promise<AgendaItem> {
    return patchData<AgendaItem>('agenda', id, updates);
  },
  async deleteAgenda(id: string): Promise<void> {
    return deleteData('agenda', id);
  },

  // Documents
  async getDocuments(): Promise<DocumentItem[]> {
    return fetchListData<DocumentItem>('documents');
  },
  async addDocument(doc: Partial<DocumentItem>): Promise<DocumentItem> {
    return postData<DocumentItem>('documents', doc);
  },
  async updateDocument(id: string, updates: Partial<DocumentItem>): Promise<DocumentItem> {
    return patchData<DocumentItem>('documents', id, updates);
  },
  async deleteDocument(id: string): Promise<void> {
    return deleteData('documents', id);
  },

  // Certificates
  async getCertificates(): Promise<Certificate[]> {
    return fetchListData<Certificate>('certificates');
  },
  async addCertificate(cert: Partial<Certificate>): Promise<Certificate> {
    return postData<Certificate>('certificates', cert);
  },
  async updateCertificate(id: string, updates: Partial<Certificate>): Promise<Certificate> {
    return patchData<Certificate>('certificates', id, updates);
  },
  async deleteCertificate(id: string): Promise<void> {
    return deleteData('certificates', id);
  },

  // Settings
  async getSettings(): Promise<any[]> {
    return fetchListData<any>('settings');
  },
  async addSetting(setting: any): Promise<any> {
    return postData<any>('settings', setting);
  },
  async updateSetting(id: string, updates: any): Promise<any> {
    return patchData<any>('settings', id, updates);
  },

  // File Upload to Drive
  async uploadFile(file: File): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${API_BASE}/upload`, {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) throw new Error('Gagal mengunggah file ke Google Drive');
    return res.json();
  },

  async checkCloudStatus(): Promise<{ googleConfigured: boolean, serviceAccountEmail?: string, folderId?: string, folderStatus?: string }> {
    try {
      const res = await fetch(`${API_BASE}/health`);
      if (!res.ok) return { googleConfigured: false };
      return res.json();
    } catch {
      return { googleConfigured: false };
    }
  }
};
