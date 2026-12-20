/** Tiny formatting helpers for the CLI output. */

export function tag(name: string): string {
  return `[${name}]`;
}

export function field(label: string, value: string | number): string {
  return `${label}: ${value}`;
}

export function pad(value: string | number, width = 4): string {
  return String(value).padStart(width, " ");
}
