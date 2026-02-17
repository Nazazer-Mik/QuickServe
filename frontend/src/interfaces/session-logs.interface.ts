export interface SessionLog {
  id: number;
  level: string;
  message: string;
  createdTime: string;
  sessionId?: string;
}
