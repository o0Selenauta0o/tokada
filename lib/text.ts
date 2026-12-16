/** "Bajo el Puente" → "BP". Para los huecos donde todavía no hay foto. */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter((word) => word.length > 2) // se salta "el", "de", "la"...
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}
