import { App } from '@/app';
import { AuthRoute } from '@routes/auth.route';
import { UserRoute } from '@routes/users.route';
import { ValidateEnv } from '@utils/validateEnv';
import { GamesRoute } from './routes/games.route';
import { SessionsRoute } from './routes/sessions.route';
import { ServersRoute } from './routes/servers.route';

ValidateEnv();

const app = new App([new AuthRoute(), new UserRoute(), new GamesRoute(), new SessionsRoute(), new ServersRoute()]);

app.listen();

export default app;
