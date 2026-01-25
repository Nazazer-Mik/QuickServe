import type { Game } from "./games.interface";

export type ServerStatus = "creating" | "online" | "offline";

export interface ServersShort extends Game {
  version: string;
  players: number;
  status: ServerStatus;
}
