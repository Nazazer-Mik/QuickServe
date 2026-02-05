export interface SessionLog {
  id: number;
  level: string;
  message: string;
  created_time: Date;
  session_id_fk: string;
}
