import { Service } from 'typedi';
import pg from '@database';
import Game from '@/interfaces/games.interface';

interface ServersShort extends Game {
  version: string;
  players: number;
  status: string;
}

@Service()
export class ServersService {
  public async getServers(userId: number): Promise<ServersShort[]> {
    const query = `
    SELECT s.id, g.name, v.version, s.players, g.max_players, s.status FROM sessions s
    INNER JOIN games g ON g.id = game_id_fk
    INNER JOIN versions v ON v.id = version_id_fk
    WHERE admin_id_fk = $1;
    `;
    const { rows } = await pg.query(query, [userId]);
    return rows;
  }
}
