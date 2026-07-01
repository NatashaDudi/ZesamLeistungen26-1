/**
 * Datenmodell für die Tages-Liste (Endless Scroll).
 *
 * Jeder Tag hat einen Titel (Datum) und einen "Helper"-Bereich.
 * - Der oberste Tag wird schlank dargestellt (kein Arbeitszeit-Akkordeon,
 *   Inhalt immer offen).
 * - Alle weiteren Tage sind kompakt mit einem Arbeitszeit-Akkordeon
 *   (per Default geschlossen).
 */

/** Eingetragene Arbeitszeit eines Tages. */
export interface WorkTime {
  /** Beginn, z. B. "7:35". */
  start: string;
  /** Ende, z. B. "16:30" oder leer (noch offen). */
  end: string;
  /** Ist-Zeit, z. B. "8:00" oder leer. */
  actual: string;
  /** Soll-Zeit, z. B. "8.00h". */
  target: string;
}

export interface DayEntry {
  /** Anzeigetitel, z. B. "Heute, 02.07.2026", "Gestern, 01.07.2026", "30.06.2026". */
  title: string;
  /** ISO-artiges Datum als eindeutiger Key, z. B. "2026-07-02". */
  key: string;
  /** Erfasste Arbeitszeit; null => noch keine ("Startpunkt Arbeitszeit"). */
  workTime: WorkTime | null;
}

/** Beispiel-Arbeitszeiten (deterministisch rotiert für Tage mit Erfassung). */
const SAMPLE_WORKTIMES: WorkTime[] = [
  { start: '7:35', end: '16:30', actual: '8:00', target: '8.00h' },
  { start: '8:15', end: '17:00', actual: '7:45', target: '8.00h' },
  { start: '7:50', end: '16:20', actual: '7:30', target: '8.00h' },
];

/**
 * Erzeugt Tages-Daten für ~3 Wochen, beginnend beim 02.07.2026.
 *
 * Deterministisch (kein Date.now()/Math.random), damit die Liste stabil bleibt.
 * Der oberste Tag (heute) hat keine Arbeitszeit ("Startpunkt Arbeitszeit").
 * Ab dem zweiten Tag hat pseudo-zufällig ein Teil der Tage erfasste Zeiten.
 */
export function generateDays(): DayEntry[] {
  // Basisdatum 02.07.2026 (wie Vorlage). Danach rückwärts zählen.
  const base = { y: 2026, m: 7, d: 2 };
  const days: DayEntry[] = [];
  const TOTAL = 21;

  for (let i = 0; i < TOTAL; i++) {
    const date = subtractDays(base, i);
    const title = dayTitle(date, i);
    const key = `${date.y}-${pad(date.m)}-${pad(date.d)}`;

    // Heute: noch keine Zeit. Danach: rund 2/3 der Tage mit erfasster Zeit.
    let workTime: WorkTime | null = null;
    if (i > 0 && (i * 3 + 1) % 3 !== 0) {
      workTime = SAMPLE_WORKTIMES[i % SAMPLE_WORKTIMES.length];
    }

    days.push({ title, key, workTime });
  }

  return days;
}

function dayTitle(date: { y: number; m: number; d: number }, index: number): string {
  const dateStr = `${pad(date.d)}.${pad(date.m)}.${date.y}`;
  if (index === 0) return `Heute, ${dateStr}`;
  if (index === 1) return `Gestern, ${dateStr}`;
  return dateStr;
}

function subtractDays(
  base: { y: number; m: number; d: number },
  n: number,
): { y: number; m: number; d: number } {
  let { y, m, d } = base;
  d -= n;
  while (d < 1) {
    m -= 1;
    if (m < 1) {
      m = 12;
      y -= 1;
    }
    d += daysInMonth(y, m);
  }
  return { y, m, d };
}

function daysInMonth(y: number, m: number): number {
  return new Date(y, m, 0).getDate();
}

function pad(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}
