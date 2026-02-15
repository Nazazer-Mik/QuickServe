export interface Game {
  id: number;
  name: string;
  maxPlayers: number;
}

export type GameWithVersions = Game & { versions: string[] };
