/**
 * Datenmodell für die "Today"-Section (Vorschlags-Chips).
 */

export interface Suggestion {
  /** Kleiner Titel (obere Zeile), z. B. "GenBank - ProjHel - PROJ-1234". */
  code: string;
  /** Beschreibung (untere Zeile), z. B. "Planung und Umsetzung". */
  title: string;
  /** Hintergrundfarbe des Chips. */
  background: string;
  /** Optionale linke Akzentleiste (border-left). */
  accent?: string;
}

/** Vorschlags-Chips aus dem Design – an mehreren Stellen wiederverwendet. */
export const SUGGESTIONS: Suggestion[] = [
  {
    code: 'GenBank - ProjHel - PROJ-1234',
    title: 'Planung und Umsetzung',
    background: '#b4d8f1',
    accent: '#006d9f',
  },
  { code: 'Admin - ADM-1234', title: 'Meetings', background: '#f0f5c4' },
  {
    code: 'Bank Agenta - CHM-1234',
    title: 'Neuer Wizard für Prozess XYZ',
    background: '#bad7ee',
    accent: '#004278',
  },
  { code: 'Bank Agenta - OPS-1234', title: 'Betrieb Agenta', background: '#c4c5ff' },
  { code: 'Bank Agenta - INM-1234', title: 'Ausfall  Service XY', background: '#afe9e8' },
];
