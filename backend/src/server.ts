import { App } from '@/app';
import { AuthRoute } from '@routes/auth.route';
import { UserRoute } from '@routes/users.route';
import { ValidateEnv } from '@utils/validateEnv';
import { GamesRoute } from './routes/games.route';

ValidateEnv();

const app = new App([new AuthRoute(), new UserRoute(), new GamesRoute()]);

app.listen();
