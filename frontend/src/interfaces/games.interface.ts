export interface Game {
  id: number;
  name: string;
  max_players: number;
}

export type GameWithVersions = Game & { versions: string[] };
