import type { SessionStatus } from "./interfaces/servers.interface";

export function capitilize(text?: string) {
  if (!text) return "";

  return text[0].toUpperCase() + text.slice(1);
}

export function copyText(text: string) {
  navigator.clipboard.writeText(text);
}

export function isValueInArray<T>(val: T, arr: T[]) {
  return !!arr.filter((v) => v === val)[0];
}

export function isStatusPositive(status: SessionStatus) {
  return isValueInArray(status, ["creating", "starting", "online"]);
}
