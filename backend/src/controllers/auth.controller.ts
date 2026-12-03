import { NextFunction, Request, Response } from 'express';
import { Container } from 'typedi';
import { RequestWithUser } from '@interfaces/auth.interface';
import { User } from '@interfaces/users.interface';
import { AuthService } from '@services/auth.service';
import { CreateUserDto } from '@/dtos/users.dto';
import { validate, validateSync } from 'class-validator';
import { ValidationException } from '@/exceptions/validationException';
import { HttpException } from '@/exceptions/httpException';
import db from '@/database/init';
import { users } from '@/database/schema';
import { eq } from 'drizzle-orm';
import { hash, compare } from 'bcrypt';

export class AuthController {
  public auth = Container.get(AuthService);

  public registration = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userData: User = req.body;
      const userDTO = Object.assign(new CreateUserDto(), userData);

      // Completing data validation
      const errors = await validate(userDTO);
      if (errors.length) {
        throw new ValidationException(errors.map(e => Object.values(e.constraints ?? {}).join('; ')).join('. '));
      }

      // Finishing registration and returning userData/tokens
      await this.auth.signup(userData);

      res.status(201).send('Success');
    } catch (error) {
      next(error);
    }
  };

  public logIn = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userData: User = req.body;
      const { cookie, loginData } = await this.auth.login(userData);

      res.setHeader('Set-Cookie', [cookie]);
      res.status(200).json(loginData);
    } catch (error) {
      next(error);
    }
  };

  public logOut = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userData: User = req.body;
      await this.auth.logout(userData);

      res.setHeader('Set-Cookie', ['Authorization=; Max-age=0']);
      res.status(200).send('Ok');
    } catch (error) {
      next(error);
    }
  };

  public check = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { type } = req.body as { type: 'password' | 'username' | 'email' };
      const userId = Number(req.user.id);

      switch (type) {
        case 'password':
          const { password } = req.body;
          const user = await db.query.users.findFirst({
            where: eq(users.id, userId),
          });

          if (!user) {
            throw new HttpException(400, 'User not found');
          }

          const isPasswordValid = await compare(password, user.password);
          if (!isPasswordValid) {
            throw new HttpException(400, 'Incorrect password');
          }

          break;
      }

      res.status(200).send('Ok');
    } catch (error) {
      next(error);
    }
  };

  public refresh = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const refreshToken = req.cookies['Authorization'];

      if (!refreshToken) {
        throw new HttpException(401, 'Refresh token is missing');
      }

      const { cookie, loginData } = await this.auth.refresh(refreshToken);

      res.setHeader('Set-Cookie', [cookie]);
      res.status(200).json(loginData);
    } catch (error) {
      next(error);
    }
  };

  public change = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    type ChangeType = 'username' | 'email' | 'password';

    try {
      const { type } = req.body as { type: ChangeType };
      const userId = Number(req.user.id);

      const validateParam = (param: string, paramType: ChangeType) => {
        const userDTO = Object.assign(new CreateUserDto(), { [paramType]: param });

        const errors = validateSync(userDTO).filter(e => e.property === paramType);
        if (errors.length) {
          throw new ValidationException(errors.map(e => Object.values(e.constraints ?? {}).join('; ')).join('. '));
        }
      };

      switch (type) {
        case 'username':
          const { username } = req.body;
          validateParam(username, type);

          await db.update(users).set({ username }).where(eq(users.id, userId));
          break;
        case 'email':
          const { email } = req.body;
          validateParam(email, type);

          await db.update(users).set({ email }).where(eq(users.id, userId));

          // Generate new cookies
          const authInstance = Container.get(AuthService);
          const { cookie } = await authInstance.prepareJWT({ username: req.user.username, email });
          res.setHeader('Set-Cookie', [cookie]);
          break;
        case 'password':
          const { password } = req.body;
          validateParam(password, type);

          const hashedPassword = await hash(password, 10);
          await db.update(users).set({ password: hashedPassword }).where(eq(users.id, userId));
          break;
        default:
          throw new HttpException(400, 'Wrong type of details supplied. Available types: username, email, password.');
      }

      res.send('Ok');
    } catch (error) {
      next(error);
    }
  };
}
