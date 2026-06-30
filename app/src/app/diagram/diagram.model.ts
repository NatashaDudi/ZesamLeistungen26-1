/**
 * Datenmodell + Farbschema für die Diagram-Seite.
 *
 * Die Balkenfarben und die Legende teilen sich dieselbe Quelle (CATEGORIES),
 * damit Diagramm und Legende nie auseinanderlaufen.
 */

export type CategoryKey = 'ops' | 'incident' | 'change' | 'projekt' | 'admin';

export interface CategoryStyle {
  /** Füllfarbe des Balkens / des Legenden-Quadrats. */
  fill: string;
  /** Randfarbe (border). */
  border: string;
  /** Beschriftung in der Legende. */
  label: string;
}

/** Farbschema je Kategorie – einzige Quelle der Wahrheit. */
export const CATEGORIES: Record<CategoryKey, CategoryStyle> = {
  ops: { fill: '#c4c5ff', border: '#3d3fff', label: 'OPS' },
  incident: { fill: '#afe9e8', border: '#007777', label: 'Incident' },
  change: { fill: '#004278', border: '#004278', label: 'Change' },
  projekt: { fill: '#006d9f', border: '#006d9f', label: 'Projekt' },
  admin: { fill: '#f0f5c4', border: '#565f00', label: 'Admin' },
};

/**
 * Ab diesem (oder grösserem) Stundendefizit wird die Kopfzeile fett und rot
 * dargestellt. Negatives Vorzeichen = Defizit.
 */
export const DEFICIT_THRESHOLD_HOURS = 1;

/** Akzentfarbe für ein Defizit über der Schwelle. */
export const DEFICIT_COLOR = '#c82118';

/** Ein einzelnes Balkensegment im gestapelten Diagramm. */
export interface BarSegment {
  category: CategoryKey;
  /** Höhe in px (aus dem Design übernommen). 'fill' = nimmt restlichen Platz. */
  height: number | 'fill';
}

/** Eine Wochentag-Karte. */
export interface WeekdayData {
  /** Wochentag, z. B. "Montag". */
  label: string;
  /** Datum, z. B. "29.06.". */
  date: string;
  /**
   * Stunden-Delta als Zahl, z. B. -0.25, 0, -4.75.
   * Quelle der Wahrheit für Anzeige UND Defizit-Logik (Fettung/Rotfärbung).
   * `null` => keine Stundenangabe (z. B. freie Tage ohne Wert).
   */
  hours: number | null;
  /** Optionaler Tag (Pill) am Wochentag, z. B. "Pikett". */
  tag?: string;
  /** Fusszeile unter dem Diagramm, z. B. "7.75 von 8h". */
  footer?: string;
  /** Balkensegmente; leer => freier Tag (zeigt stattdessen "Frei"). */
  bars: BarSegment[];
  /** Markiert den heutigen Tag (grüne Hervorhebung). */
  today?: boolean;
  /** Freier Tag: zeigt "Frei" statt Balken. */
  free?: boolean;
}
