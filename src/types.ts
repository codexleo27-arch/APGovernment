export type SchemeCategory = 
  | 'all'
  | 'agriculture'
  | 'women'
  | 'youth'
  | 'healthcare'
  | 'pension'
  | 'welfare'
  | 'housing';

export interface APScheme {
  id: string;
  name: string;
  teluguName: string;
  category: SchemeCategory;
  categoryLabel: string;
  shortDescription: string;
  benefits: string;
  eligibility: string;
  department: string;
  annualBudget?: string;
  popular?: boolean;
  tag: string;
}

export interface SubmissionFormState {
  fullName: string;
  phoneNumber: string;
  schemeId: string;
}

export interface FormErrors {
  fullName?: string;
  phoneNumber?: string;
  schemeId?: string;
}

export interface SubmissionRecord {
  referenceId: string;
  fullName: string;
  phoneNumber: string;
  schemeId: string;
  schemeName: string;
  teluguName: string;
  timestamp: string;
  formattedDate: string;
  telegramSent: boolean;
  notes?: string;
}

export interface SubmissionApiResponse {
  success: boolean;
  message: string;
  data?: SubmissionRecord;
  error?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'citizen' | 'support' | 'system';
  text: string;
  teluguText?: string;
  timestamp: string;
  status?: 'sending' | 'sent' | 'delivered';
  ticketId?: string;
  telegramSent?: boolean;
}

export interface SupportChatRequest {
  citizenName?: string;
  phoneNumber?: string;
  schemeName?: string;
  category?: string;
  message: string;
  ticketId?: string;
}

export interface SupportChatResponse {
  success: boolean;
  ticketId: string;
  reply: string;
  teluguReply: string;
  telegramSent: boolean;
  notes?: string;
  error?: string;
}

