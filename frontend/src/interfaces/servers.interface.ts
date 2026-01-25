import type { Game } from "./games.interface";

export type ServerStatus =
  | "creating"
  | "starting"
  | "online"
  | "stopped"
  | "stopping"
  | "crashed";

export interface ServersShort extends Game {
  version: string;
  players: number;
  status: ServerStatus;
}
