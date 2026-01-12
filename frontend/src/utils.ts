export function capitilize(text?: string) {
  if (!text) return "";

  return text[0].toUpperCase() + text.slice(1);
}

export function copyText(text: string) {
  navigator.clipboard.writeText(text);
}
