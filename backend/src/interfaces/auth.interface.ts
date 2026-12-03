import type { Request } from 'express';
import type { AuthenticatedUser } from '@interfaces/users.interface';

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export interface RequestWithUser extends Request {
  user: AuthenticatedUser;
}
