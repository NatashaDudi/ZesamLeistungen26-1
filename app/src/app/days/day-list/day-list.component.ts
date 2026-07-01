import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  computed,
  signal,
  viewChild,
} from '@angular/core';
import { DayEntryComponent } from '../day-entry/day-entry.component';
import { MonthDividerComponent } from '../../today/month-divider/month-divider.component';
import { futureDays, generateDays } from '../days.model';

/** Wie viele Tage initial und pro Nachladen sichtbar werden. */
const PAGE_SIZE = 5;

/**
 * Endless-Scroll-Liste der Tage. Zeigt zunächst einige Einträge und lädt beim
 * Scrollen ans Ende weitere nach (IntersectionObserver), bis alle ~3 Wochen da
 * sind. Der oberste (heutige) Eintrag wird schlank dargestellt.
 *
 * Über den Trenner "Zukünftige Tage anzeigen" lassen sich einmalig die drei
 * zukünftigen Tage der Woche oberhalb von "Heute" einblenden (Prototyp – danach
 * ist der Trenner deaktiviert; es werden keine weiteren Zukunftsdaten erzeugt).
 */
@Component({
  selector: 'app-day-list',
  imports: [DayEntryComponent, MonthDividerComponent],
  templateUrl: './day-list.component.html',
  styleUrl: './day-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DayListComponent implements AfterViewInit, OnDestroy {
  private readonly sentinel = viewChild<ElementRef<HTMLElement>>('sentinel');

  private readonly pastDays = generateDays();
  private readonly future = futureDays();

  /** Ob die zukünftigen Tage bereits eingeblendet wurden. */
  protected readonly futureShown = signal(false);

  /** Anzahl aktuell sichtbarer vergangener Tage. */
  private readonly visibleCount = signal(Math.min(PAGE_SIZE, this.pastDays.length));

  /** Sichtbare Tage: ggf. zukünftige oben, dann die vergangenen. */
  protected readonly days = computed(() => {
    const past = this.pastDays.slice(0, this.visibleCount());
    return this.futureShown() ? [...this.future, ...past] : past;
  });

  /** Index des "Heute"-Eintrags (schlanke Variante) in `days()`. */
  protected readonly leanIndex = computed(() => (this.futureShown() ? this.future.length : 0));

  protected readonly hasMore = computed(() => this.visibleCount() < this.pastDays.length);

  /** Aktuelle Uhrzeit als Beginn-Vorschlag (einmalig bei Konstruktion). */
  protected readonly suggestedStart: string;

  private observer?: IntersectionObserver;

  constructor() {
    const now = new Date();
    const minutes = `${now.getMinutes()}`.padStart(2, '0');
    this.suggestedStart = `${now.getHours()}:${minutes}`;
  }

  /** Blendet einmalig die zukünftigen Tage ein (Prototyp). */
  protected showFuture(): void {
    if (!this.futureShown()) this.futureShown.set(true);
  }

  ngAfterViewInit(): void {
    const el = this.sentinel()?.nativeElement;
    if (!el) return;
    this.observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting) && this.hasMore()) {
        this.visibleCount.update((c) => Math.min(c + PAGE_SIZE, this.pastDays.length));
      }
    });
    this.observer.observe(el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
