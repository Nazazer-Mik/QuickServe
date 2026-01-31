interface SessionData {
  game: string;
  version: string;
  title: string;
  password: string;
}

export default SessionData;

export type SessionStatusNegative = 'stopped' | 'stopping' | 'crashed';
export type SessionStatusPositive = 'creating' | 'starting' | 'online';
export type SessionStatus = SessionStatusNegative | SessionStatusPositive;

export type SessionAction = 'switch' | 'restart' | 'upload' | 'download' | 'delete';
