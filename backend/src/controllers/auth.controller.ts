import { NextFunction, Request, Response } from 'express';
import { Container } from 'typedi';
import { RequestWithUser } from '@interfaces/auth.interface';
import { User } from '@interfaces/users.interface';
import { AuthService } from '@services/auth.service';
import { CreateUserDto } from '@/dtos/users.dto';
import { validate } from 'class-validator';
import { ValidationException } from '@/exceptions/validationException';

export class AuthController {
  public auth = Container.get(AuthService);

  public registration = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userData: User = req.body;
      const userDTO = Object.assign(new CreateUserDto(), userData);

      // Completing data validation
      const errors = await validate(userDTO);
      if (errors.length) {
        throw new ValidationException(errors.map(e => Object.values(e.constraints).join('; ')).join('. '));
      }

      // Finishing registration and returning userData/tokens
      const signUpUserData: User = await this.auth.signup(userData);

      // res.status(201).json({ data: signUpUserData, message: 'signup' });
      res.send('Ok');
    } catch (error) {
      next(error);
    }
  };

  public logIn = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userData: User = req.body;
      const { cookie, findUser } = await this.auth.login(userData);

      res.setHeader('Set-Cookie', [cookie]);
      res.status(200).json({ data: findUser, message: 'login' });
    } catch (error) {
      next(error);
    }
  };

  public logOut = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userData: User = req.user;
      const logOutUserData: User = await this.auth.logout(userData);

      res.setHeader('Set-Cookie', ['Authorization=; Max-age=0']);
      res.status(200).json({ data: logOutUserData, message: 'logout' });
    } catch (error) {
      next(error);
    }
  };
}
