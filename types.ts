export enum Page {
  HOME = 'HOME',
  CHAT = 'CHAT',
  LIBRARY = 'LIBRARY'
}

export enum Sender {
  USER = 'USER',
  BOT = 'BOT'
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
}

export interface Remedy {
  name: string;
  originalName: string; // English name used by Bach
  group: string;
  description: string;
  keywords: string[];
}

export interface RemedyGroup {
  id: number;
  name: string;
  description: string;
  remedies: string[];
}