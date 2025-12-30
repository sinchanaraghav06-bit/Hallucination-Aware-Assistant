
export interface Message {
  role: 'user' | 'assistant';
  content: string;
  citations?: string[];
  confidence?: number;
  thinking?: string;
}

export interface DocumentChunk {
  id: string;
  text: string;
  source: string;
  category: 'programming' | 'india' | 'general';
}

export interface RagResponse {
  answer: string;
  citations: string[];
  confidenceScore: number;
}
