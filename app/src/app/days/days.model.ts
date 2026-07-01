/**
 * Datenmodell für die Tages-Liste (Endless Scroll).
 *
 * Jeder Tag hat einen Titel (Datum), optionale Status-Tags und einen
 * "Helper"-Bereich.
 * - Der oberste Tag (heute/gewählter Tag) wird schlank dargestellt.
 * - Alle weiteren Tage (auch zukünftige) sind kompakt.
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

/** Art eines Status-Tags am Tagestitel (bestimmt Farbe/Stil). */
export type TagKind = 'pikett' | 'ferien' | 'ferien-abklaerung' | 'frei';

export interface DayTag {
  label: string;
  kind: TagKind;
}

export interface DayEntry {
  /** Anzeigetitel, z. B. "Heute, 02.07.2026", "Gestern, 01.07.2026", "30.06.2026". */
  title: string;
  /** ISO-artiges Datum als eindeutiger Key, z. B. "2026-07-02". */
  key: string;
  /** Status-Tags neben dem Titel (Pikett, Ferien, Frei …). */
  tags: DayTag[];
  /** Erfasste Arbeitszeit; null => noch keine ("Startpunkt Arbeitszeit"). */
  workTime: WorkTime | null;
}

interface Ymd {
  y: number;
  m: number;
  d: number;
}

/** Beispiel-Arbeitszeiten (deterministisch rotiert für Tage mit Erfassung). */
const SAMPLE_WORKTIMES: WorkTime[] = [
  { start: '7:35', end: '16:30', actual: '8:00', target: '8.00h' },
  { start: '8:15', end: '17:00', actual: '7:45', target: '8.00h' },
  { start: '7:50', end: '16:20', actual: '7:30', target: '8.00h' },
];

/** Heute / gewählter Tag = Donnerstag 02.07.2026 (wie Diagram-Vorlage). */
const TODAY: Ymd = { y: 2026, m: 7, d: 2 };

/**
 * Vergangene Tage ab heute (02.07.2026) rückwärts, für ~3 Wochen.
 *
 * Deterministisch (kein Date.now()/Math.random), damit die Liste stabil bleibt.
 * - Pikett am Dienstag (30.06.) und am Samstag davor-Muster (analog Diagram):
 *   hier am jeweiligen Di/Sa der Wochen.
 * - Eine ganze Woche weiter zurück (ausserhalb der Grafik-Woche) hat Ferien,
 *   gemischt "angenommen" / "in Abklärung".
 * - Tage ohne erfasste Zeit (und ohne Ferien) erhalten den Tag "Frei".
 */
export function generateDays(): DayEntry[] {
  const days: DayEntry[] = [];
  const TOTAL = 21;

  for (let i = 0; i < TOTAL; i++) {
    days.push(buildDay(subtractDays(TODAY, i), i));
  }

  return days;
}

/**
 * Die drei zukünftigen Tage der aktuellen Woche (Fr 03. / Sa 04. / So 05.07.),
 * absteigend (05., 04., 03.), damit sie über "Heute" eingefügt werden können.
 * Verhalten wie normale (kompakte) Tage – kein Erster-Tag-Spezialfall.
 */
export function futureDays(): DayEntry[] {
  return [3, 2, 1].map((offset) => buildDay(addDays(TODAY, offset), -offset));
}

function buildDay(date: Ymd, index: number): DayEntry {
  const title = dayTitle(date, index);
  const key = `${date.y}-${pad(date.m)}-${pad(date.d)}`;
  const weekday = weekdayOf(date);
  const tags: DayTag[] = [];

  // Ferienwoche: eine ganze Woche vor der aktuellen KW (22.06.–28.06.2026),
  // gemischt angenommen / in Abklärung.
  const inFerienWeek = key >= '2026-06-22' && key <= '2026-06-28';
  if (inFerienWeek) {
    // erste Wochenhälfte angenommen, zweite in Abklärung
    tags.push(
      date.d <= 25
        ? { label: 'Ferien', kind: 'ferien' }
        : { label: 'Ferien in Abklärung', kind: 'ferien-abklaerung' },
    );
  }

  // Pikett am Dienstag und Samstag (wie in der Diagram-Vorlage).
  if (weekday === 2 || weekday === 6) {
    tags.push({ label: 'Pikett', kind: 'pikett' });
  }

  // Arbeitszeit: heute noch keine; Ferientage keine; sonst ~2/3 erfasst.
  let workTime: WorkTime | null = null;
  const isToday = index === 0;
  if (!isToday && !inFerienWeek && (index * 3 + 1) % 3 !== 0) {
    workTime = SAMPLE_WORKTIMES[((index % 3) + 3) % 3];
  }

  // "Frei" = Absenz an vergangenen Tagen ohne erfasste Zeit und ohne Ferien.
  if (!isToday && index > 0 && !workTime && !inFerienWeek) {
    tags.push({ label: 'Frei', kind: 'frei' });
  }

  return { title, key, tags, workTime };
}

function dayTitle(date: Ymd, index: number): string {
  const dateStr = `${pad(date.d)}.${pad(date.m)}.${date.y}`;
  if (index === 0) return `Heute, ${dateStr}`;
  if (index === 1) return `Gestern, ${dateStr}`;
  return dateStr;
}

/** Wochentag 0=So … 6=Sa. */
function weekdayOf(date: Ymd): number {
  return new Date(date.y, date.m - 1, date.d).getDay();
}

function subtractDays(base: Ymd, n: number): Ymd {
  return shift(base, -n);
}

function addDays(base: Ymd, n: number): Ymd {
  return shift(base, n);
}

function shift(base: Ymd, delta: number): Ymd {
  const dt = new Date(base.y, base.m - 1, base.d + delta);
  return { y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate() };
}

function pad(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}
