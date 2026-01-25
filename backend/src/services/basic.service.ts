import SessionData from '@/interfaces/sessions.interface';
import { Service } from 'typedi';

@Service()
export class BasicService {
  public static create(preferences: Omit<SessionData, 'title'>, sessionID: number | string): string {
    const obj = {
      type: 'CREATE',
      sessionID: Number(sessionID),
      body: preferences,
    };

    return JSON.stringify(obj);
  }

  public static start(sessionID: number | string): string {
    const obj = {
      type: 'START',
      sessionID: Number(sessionID),
    };

    return JSON.stringify(obj);
  }

  public static stop(sessionID: number | string): string {
    const obj = {
      type: 'STOP',
      sessionID: Number(sessionID),
    };

    return JSON.stringify(obj);
  }
}
