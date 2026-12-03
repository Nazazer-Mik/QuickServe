import { hash, compare } from 'bcrypt';
import { Service } from 'typedi';
import { HttpException } from '@exceptions/httpException';
import { User } from '@interfaces/users.interface';
import TokenService from './token.service';
import db from '@/database/init';
import { users } from '@/database/schema';
import { eq, exists } from 'drizzle-orm';
import { AvatarService } from './avatar.service';
import { CreateUserDto } from '@/dtos/users.dto';

const createCookie = (token: string, maxAge: number): string => {
  return `Authorization=${token}; HttpOnly; Max-Age=${maxAge};`;
};

@Service()
export class AuthService {
  public async prepareJWT(userData: User) {
    const { username, email } = userData;

    const tokens = await TokenService.generateTokens({ username, email });
    await TokenService.saveToken(email, tokens.refreshToken);
    const cookie = createCookie(tokens.refreshToken, 60 * 60 * 24 * 7);
    return { tokens, cookie };
  }

  public async signup(userData: CreateUserDto): Promise<void> {
    const { username, email, password } = userData;

    // Check email is free for allocation
    const res = await db.select().from(users).where(eq(users.email, email));
    if (res.length > 0) throw new HttpException(409, `This email ${userData.email} already exists`);
    // Randomly allocating one of default avatars
    const avatarDir = AvatarService.allocateRandAvatar();

    // Paste data into DB
    const hashedPassword = await hash(password, 10);
    await db.insert(users).values({ username, email, password: hashedPassword, avatar: avatarDir });
  }

  public async login(userData: User): Promise<{ cookie: string; loginData: User & { accessToken: string } }> {
    const { email, password } = userData;

    if (!email || !password) throw new HttpException(400, 'Email and password are required');

    const user = await db.query.users.findFirst({ columns: { email: true, username: true, password: true }, where: eq(users.email, email) });
    if (!user) throw new HttpException(409, `This email ${email} was not found`);

    const isPasswordMatching: boolean = await compare(password, user.password);
    if (!isPasswordMatching) throw new HttpException(409, 'Incorrect password');

    const { username } = user;

    // Generating JWT tokens
    const { tokens, cookie } = await this.prepareJWT({ username, email });

    return { cookie, loginData: { username, email, accessToken: tokens.accessToken } };
  }

  public async logout(userData: User): Promise<void> {
    const { email } = userData;
    await TokenService.removeToken(email);
  }

  public async refresh(refreshToken: string): Promise<{ cookie: string; loginData: User & { accessToken: string } }> {
    const payload = await TokenService.validateRefreshToken(refreshToken);

    const user = await db.query.users.findFirst({ columns: { email: true, username: true }, where: eq(users.email, payload.email) });

    if (!payload || !user) {
      throw new HttpException(401, 'Incorrect refresh token!');
    }

    const { username, email } = user;
    const { tokens: newTokens, cookie } = await this.prepareJWT({ username, email });

    return { cookie, loginData: { username, email, accessToken: newTokens.accessToken } };
  }
}
