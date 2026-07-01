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
import { generateDays } from '../days.model';

/** Wie viele Tage initial und pro Nachladen sichtbar werden. */
const PAGE_SIZE = 5;

/**
 * Endless-Scroll-Liste der Tage. Zeigt zunächst einige Einträge und lädt beim
 * Scrollen ans Ende weitere nach (IntersectionObserver), bis alle ~3 Wochen da
 * sind. Der oberste Eintrag wird schlank dargestellt.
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

  private readonly allDays = generateDays();

  /** Anzahl aktuell sichtbarer Tage. */
  private readonly visibleCount = signal(Math.min(PAGE_SIZE, this.allDays.length));

  protected readonly days = computed(() => this.allDays.slice(0, this.visibleCount()));
  protected readonly hasMore = computed(() => this.visibleCount() < this.allDays.length);

  /** Aktuelle Uhrzeit als Beginn-Vorschlag (einmalig bei Konstruktion). */
  protected readonly suggestedStart: string;

  private observer?: IntersectionObserver;

  constructor() {
    const now = new Date();
    const minutes = `${now.getMinutes()}`.padStart(2, '0');
    this.suggestedStart = `${now.getHours()}:${minutes}`;
  }

  ngAfterViewInit(): void {
    const el = this.sentinel()?.nativeElement;
    if (!el) return;
    this.observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting) && this.hasMore()) {
        this.visibleCount.update((c) => Math.min(c + PAGE_SIZE, this.allDays.length));
      }
    });
    this.observer.observe(el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
