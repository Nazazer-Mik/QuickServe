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

export function downloadFile(blob: Blob, filename: string) {
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();

  a.remove();
  window.URL.revokeObjectURL(url);
}

export function dateStrToTimeStr(str: string) {
  return new Date(str).toTimeString().slice(0, 5);
}

export function dateStrToHumanFormat(str: string) {
  const date = new Date(str);

  return `${date.getDate()} ${date.toDateString().slice(3, 7)}, ${date.getFullYear()}`;
}
