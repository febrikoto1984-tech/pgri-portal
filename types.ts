
export enum SchoolLevel {
  SLB = 'SLB',
  TK = 'TK',
  SD = 'SD',
  SLTP = 'SLTP',
  SLTA = 'SLTA'
}

export enum MemberStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export enum TransactionCategory {
  IURAN_WAJIB = 'IURAN_WAJIB',
  IURAN_POKOK = 'IURAN_POKOK',
  SOSIAL = 'SOSIAL',
  OPERASIONAL = 'OPERASIONAL',
  LAINNYA = 'LAINNYA'
}

export interface SocialMediaSettings {
  youtubeVideoId: string;
  instagramUrl: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  category: TransactionCategory;
  amount: number;
  date: string;
  description: string;
  memberId?: string;
  memberName?: string;
}

export interface Chairperson {
  name: string;
  nip: string;
  photoUrl?: string;
}

export interface BoardMember {
  position: string;
  name: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  image: string;
  category: string;
  content?: string;
}

export interface AgendaParticipant {
  memberId: string;
  memberFullName: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface AgendaItem {
  id: string;
  day: string;
  month: string;
  event: string;
  time: string;
  description?: string;
  syllabus?: { topic: string; hours: number }[];
  participants?: AgendaParticipant[];
}

export interface Certificate {
  id: string;
  certificateNumber: string;
  memberId: string;
  memberName: string;
  agendaId: string;
  agendaTitle: string;
  issueDate: string;
  hours: number; // Jam Pelajaran (JP)
  grade: string; // Predikat (Sangat Baik/Memuaskan)
  syllabus: { topic: string; hours: number }[];
}

export interface Member {
  id: string;
  fullName: string;
  email?: string;
  gender?: 'L' | 'P';
  birthPlace?: string;
  birthDate?: string;
  address?: string;
  nip: string;
  nuptk: string;
  schoolName: string;
  level: SchoolLevel;
  subject: string;
  phoneNumber: string;
  photoUrl?: string;
  registrationDate: string;
  status: MemberStatus;
}

export interface DocumentItem {
  id: string;
  title: string;
  size: string;
  url: string;
  category: string;
  uploadDate: string;
  visibility: 'public' | 'member';
}

export type ViewState = 'landing' | 'login' | 'dashboard' | 'registration' | 'list' | 'card' | 'reports' | 'settings' | 'management' | 'certificates' | 'certificate-view' | 'news-list' | 'news-detail';

export type UserRole = 'admin' | 'member' | 'treasurer' | null;

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  type: 'info' | 'success' | 'warning';
}
