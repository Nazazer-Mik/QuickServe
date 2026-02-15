import { Service } from 'typedi';
import Game from '@/interfaces/games.interface';
import db from '@/database/init';
import { games, versions } from '@/database/schema';
import { eq, sql } from 'drizzle-orm';

@Service()
export class GamesService {
  public async getAllGames(): Promise<Game[]> {
    const games = await db.query.games.findMany({ with: null });
    return games;
  }

  public async getAllVersions(): Promise<(Game & { versions: unknown })[]> {
    const gameVersions = await db
      .select({ id: games.id, name: games.name, maxPlayers: games.maxPlayers, versions: sql`JSON_AGG(versions.version)` })
      .from(games)
      .innerJoin(versions, eq(games.id, versions.gameId))
      .groupBy(games.id, games.name, games.maxPlayers);

    return gameVersions;
  }
}
