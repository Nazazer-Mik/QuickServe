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

export interface SessionData {
  game: string;
  version: string;
  title: string;
  max_players?: number;
}

export interface SessionDataWithTimes extends SessionData {
  uptime: number;
  created_time: string;
}

export type SessionStatusNegative = "stopped" | "stopping" | "crashed";
export type SessionStatusPositive = "creating" | "starting" | "online";
export type SessionStatus = SessionStatusNegative | SessionStatusPositive;
