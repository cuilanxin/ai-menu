export type ChatRole = "ai" | "user";

export interface ChatMessage {
  id: number;
  role: ChatRole;
  text: string;
  typing: boolean;
  cursor: boolean;
}