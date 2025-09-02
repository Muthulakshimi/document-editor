export interface Document {
  id: string;
  title: string;
  content: any; // JSON content from TipTap
  created_at: string;
  updated_at?: string;
}

export interface CalloutAttrs {
  type: 'info' | 'warning';
}
