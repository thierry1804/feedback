export type FeedbackType = 'idea' | 'problem' | 'question' | 'general';
export type FeedbackCategory = 'workplace' | 'communication' | 'management' | 'it' | 'hr' | 'other';
export type FeedbackPriority = 'low' | 'medium' | 'high';
export type FeedbackStatus = 'new' | 'in_progress' | 'resolved' | 'archived';

export interface HistoryEntry {
  timestamp: number;
  action: string;
  user: string;
  details?: string;
}

export interface Feedback {
  id: string;
  timestamp: number;
  type: FeedbackType;
  category: FeedbackCategory;
  zone: string;
  priority: FeedbackPriority;
  message: string;
  status: FeedbackStatus;
  internalNotes?: string;
  assignedTo?: string;
  history: HistoryEntry[];
}

export interface QRCode {
  id: string;
  zoneName: string;
  description?: string;
  color: string;
  url: string;
  scans: number;
  createdAt: number;
  isActive: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

