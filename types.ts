
export interface SentimentPoint {
  name: string;
  sentiment: number;
}

export interface WordCloudItem {
  text: string;
  value: number;
}

export interface ReviewAnalysisResult {
  sentimentTrend: number[];
  wordCloud: WordCloudItem[];
  summary: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
