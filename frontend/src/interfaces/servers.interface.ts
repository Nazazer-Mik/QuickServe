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
  maxPlayers?: number;
}

export interface SessionDataWithTimes extends SessionData {
  uptime: number;
  createdTime: string;
}

export type SessionStatusNegative = "stopped" | "stopping" | "crashed";
export type SessionStatusPositive = "creating" | "starting" | "online";
export type SessionStatus = SessionStatusNegative | SessionStatusPositive;
