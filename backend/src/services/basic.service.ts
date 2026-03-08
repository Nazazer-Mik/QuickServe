import SessionData from '@/interfaces/sessions.interface';
import { Service } from 'typedi';

@Service()
export class BasicService {
  public static create(preferences: Omit<SessionData, 'title'>, sessionID: string): string {
    const obj = {
      type: 'CREATE',
      sessionID,
      body: preferences,
    };

    return JSON.stringify(obj);
  }

  public static start(sessionID: string): string {
    const obj = {
      type: 'START',
      sessionID,
    };

    return JSON.stringify(obj);
  }

  public static stop(sessionID: string): string {
    const obj = {
      type: 'STOP',
      sessionID,
    };

    return JSON.stringify(obj);
  }

  public static remove(sessionID: string): string {
    const obj = {
      type: 'REMOVE',
      sessionID,
    };

    return JSON.stringify(obj);
  }

  public static restart(sessionID: string): string {
    const obj = {
      type: 'RESTART',
      sessionID,
    };

    return JSON.stringify(obj);
  }

  public static ping(): string {
    return JSON.stringify({ type: 'PING' });
  }
}
