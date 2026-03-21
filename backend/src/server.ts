import { App } from '@/app';
import { AuthRoute } from '@routes/auth.route';
import { ValidateEnv } from '@utils/validateEnv';
import { GamesRoute } from './routes/games.route';
import { SessionsRoute } from './routes/sessions.route';
import { UsersRoute } from './routes/users.route';

ValidateEnv();

const app = new App([new AuthRoute(), new GamesRoute(), new SessionsRoute(), new UsersRoute()]);

app.listen();

export default app;
