import { hash, compare } from 'bcrypt';
import { sign } from 'jsonwebtoken';
import { Service } from 'typedi';
import { SECRET_KEY } from '@config';
import pg from '@database';
import { HttpException } from '@exceptions/httpException';
import { DataStoredInToken } from '@interfaces/auth.interface';
import { User } from '@interfaces/users.interface';
import TokenService from './token.service';
import { Tokens } from '@/interfaces/tokens.interface';

const createCookie = (token: string, maxAge: number): string => {
  return `Authorization=${token}; HttpOnly; Max-Age=${maxAge};`;
};

@Service()
export class AuthService {
  public async signup(userData: User): Promise<void> {
    const { username, email, password } = userData;

    // Check email is free for allocation
    const { rows: findUser } = await pg.query(
      `
    SELECT EXISTS(
      SELECT
        "email"
      FROM
        users
      WHERE
        "email" = $1
    )`,
      [email],
    );
    if (findUser[0].exists) throw new HttpException(409, `This email ${userData.email} already exists`);

    // Paste data into DB
    const hashedPassword = await hash(password, 10);
    await pg.query(
      `
      INSERT INTO
        users(
          "username",
          "email",
          "password"
        )
      VALUES ($1, $2, $3)
      `,
      [username, email, hashedPassword],
    );
  }

  public async login(userData: User): Promise<{ cookie: string; loginData: User & { accessToken: string } }> {
    const { email, password } = userData;

    const { rows, rowCount } = await pg.query(
      `
      SELECT
        "email",
        "username",
        "password"
      FROM
        users
      WHERE
        "email" = $1
    `,
      [email],
    );
    if (!rowCount) throw new HttpException(409, `This email ${email} was not found`);

    const isPasswordMatching: boolean = await compare(password, rows[0].password);
    if (!isPasswordMatching) throw new HttpException(409, 'Incorrect password ');

    const { username } = rows[0];

    // Generating JWT tokens
    const tokens = TokenService.generateTokens({ username, email });
    await TokenService.saveToken(email, tokens.refreshToken);

    const cookie = createCookie(tokens.refreshToken, 60 * 60 * 24 * 7);
    return { cookie, loginData: { username, email, accessToken: tokens.accessToken } };
  }

  public async logout(userData: User): Promise<User> {
    const { email, password } = userData;

    const { rows, rowCount } = await pg.query(
      `
    SELECT
        "email",
        "password"
      FROM
        users
      WHERE
        "email" = $1
      AND
        "password" = $2
    `,
      [email, password],
    );
    if (!rowCount) throw new HttpException(409, "User doesn't exist");

    return rows[0];
  }
}
