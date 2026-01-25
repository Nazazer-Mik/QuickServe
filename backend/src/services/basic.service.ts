import SessionData from '@/interfaces/sessions.interface';
import { Service } from 'typedi';

@Service()
export class BasicService {
  public static create(preferences: Omit<SessionData, 'title'>, sessionID: string): string {
    const obj = {
      type: 'CREATE',
      sessionID: sessionID,
      body: preferences,
    };

    return JSON.stringify(obj);
  }

  public static start(sessionID: string): string {
    const obj = {
      type: 'START',
      sessionID: sessionID,
    };

    return JSON.stringify(obj);
  }

  public static stop(sessionID: string): string {
    const obj = {
      type: 'STOP',
      sessionID: sessionID,
    };

    return JSON.stringify(obj);
  }
}
