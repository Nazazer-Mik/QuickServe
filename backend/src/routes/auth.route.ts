import { Router } from 'express';
import { AuthController } from '@controllers/auth.controller';
import { CreateUserDto } from '@dtos/users.dto';
import { Routes } from '@interfaces/routes.interface';
import { AuthMiddleware, withAuthenticatedUser } from '@middlewares/auth.middleware';
import { ValidationMiddleware } from '@middlewares/validation.middleware';

export class AuthRoute implements Routes {
  public router = Router();
  public auth = new AuthController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.post('/registration', /*ValidationMiddleware(CreateUserDto),*/ this.auth.registration);
    this.router.post('/login', /*ValidationMiddleware(CreateUserDto),*/ this.auth.logIn);
    this.router.post('/logout', AuthMiddleware, withAuthenticatedUser(this.auth.logOut));
    this.router.post('/check', AuthMiddleware, withAuthenticatedUser(this.auth.check));
    this.router.get('/refresh-auth', this.auth.refresh);
    this.router.put('/change', AuthMiddleware, withAuthenticatedUser(this.auth.change));
  }
}
