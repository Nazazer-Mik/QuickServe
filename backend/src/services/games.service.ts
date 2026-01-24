import { Service } from 'typedi';
import pg from '@database';
import Game from '@/interfaces/games.interface';
import Version from '@/interfaces/versions.interface';

@Service()
export class GamesService {
  public async getAllGames(): Promise<Game[]> {
    const { rows } = await pg.query('SELECT * FROM games;');
    return rows;
  }

  public async getAllVersions(): Promise<(Game & Version)[]> {
    const { rows } = await pg.query(`SELECT g.id, g.name, g.max_players, JSON_AGG(v.version) AS versions FROM games g
                                    INNER JOIN versions v ON v.game_id_fk = g.id
                                    GROUP BY g.id, g.name, g.max_players;`);
    return rows;
  }
}
