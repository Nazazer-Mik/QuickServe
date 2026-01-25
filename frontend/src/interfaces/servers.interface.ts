import type { Game } from "./games.interface";

export type ServerStatus =
  | "creating"
  | "starting"
  | "online"
  | "stopped"
  | "stopping"
  | "crashed";

export interface ServersShort extends Omit<Game, "id"> {
  id: string;
  title: string;
  version: string;
  players: number;
  status: ServerStatus;
}
