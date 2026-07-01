import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { ICON_PATHS } from '../../wrappers/icon-paths';
import { AccordionHeaderComponent } from '../../shared/accordion-header/accordion-header.component';
import { WorkTime } from '../days.model';

/**
 * Arbeitszeit-Bereich einer Tages-Card.
 *
 * Zustände:
 *  - Kein Wert erfasst → "Startpunkt Arbeitszeit"-Button (ersetzt den Chevron).
 *    Klick öffnet die Zeiteingabe (Beginn/Ende/Ist/Soll) und fokussiert "Beginn".
 *    Nur beim heutigen Tag wird die aktuelle Uhrzeit als Platzhalter vorgeschlagen
 *    (per Tab übernehmbar); an anderen Tagen bleibt "Beginn" leer.
 *  - Wert erfasst (via `workTime` oder Eingabe) → "Arbeitszeit"-Akkordeon-Header
 *    (Chevron), der die Zeit-Card auf-/zuklappt. Nur wenn `withChevron`.
 *
 * Verlässt der Fokus den Bereich ohne Eingabe (und ohne vorbefüllte Zeit),
 * klappt es zurück zum "Startpunkt Arbeitszeit"-Button.
 */
@Component({
  selector: 'app-worktime-helper',
  imports: [AccordionHeaderComponent],
  templateUrl: './worktime-helper.component.html',
  styleUrl: './worktime-helper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorktimeHelperComponent {
  protected readonly icons = ICON_PATHS;

  /** Aktuelle Uhrzeit als Vorschlag für "Beginn" (nur heute; sonst leer). */
  readonly suggestedStart = input<string>('');
  /** Vorbefüllte Arbeitszeit (null => Startpunkt-Zustand). */
  readonly workTime = input<WorkTime | null>(null);
  /**
   * Ob nach erfasster Zeit ein "Arbeitszeit"-Chevron-Header erscheint, der die
   * Zeit-Card klappen kann. Beim obersten (schlanken) Tag: false.
   */
  readonly withChevron = input(false);

  private readonly beginInput = viewChild<ElementRef<HTMLInputElement>>('beginInput');

  /** Ob die Zeit-Card sichtbar ist (Startpunkt-Button vs. Eingabe/Card). */
  protected readonly editing = signal(false);
  /** Ob ein Arbeitszeit-Wert erfasst wurde (=> Chevron statt Startpunkt-Button). */
  protected readonly hasEntry = signal(false);
  /** Zustand des "Arbeitszeit"-Akkordeons. */
  protected readonly cardOpen = signal(true);

  // Eingabewerte
  protected readonly begin = signal('');
  protected readonly end = signal('');

  /** Soll-Zeit (statisch bzw. aus workTime). */
  protected readonly target = computed(() => this.workTime()?.target ?? '8.00h');
  /** Ist-Zeit (aus workTime, sonst abgeleitet vom Beginn). */
  protected readonly actual = computed(
    () => this.workTime()?.actual ?? (this.begin() ? '8:00' : ''),
  );

  constructor() {
    // Vorbefüllte Arbeitszeit → Werte übernehmen, Chevron-Header zeigen,
    // Card standardmässig GESCHLOSSEN.
    effect(() => {
      const wt = this.workTime();
      if (wt) {
        this.begin.set(wt.start);
        this.end.set(wt.end);
        this.hasEntry.set(true);
        this.editing.set(true);
        this.cardOpen.set(false);
      }
    });
  }

  /** Öffnet die Eingabe und fokussiert "Beginn". */
  protected startEntry(): void {
    this.editing.set(true);
    this.cardOpen.set(true);
    queueMicrotask(() => this.beginInput()?.nativeElement.focus());
  }

  protected toggleCard(): void {
    this.cardOpen.update((v) => !v);
  }

  /** Tab im leeren Beginn-Feld übernimmt den Vorschlag. */
  protected onBeginKeydown(event: KeyboardEvent): void {
    if (event.key === 'Tab' && !event.shiftKey && !this.begin() && this.suggestedStart()) {
      event.preventDefault();
      this.begin.set(this.suggestedStart());
      this.hasEntry.set(true);
    }
  }

  protected onBeginInput(value: string): void {
    this.begin.set(value);
    if (value) this.hasEntry.set(true);
  }

  protected onEndInput(value: string): void {
    this.end.set(value);
    if (value) this.hasEntry.set(true);
  }

  /**
   * Verlässt der Fokus den ganzen Bereich und es wurde nichts eingegeben,
   * wird wieder der "Startpunkt"-Zustand angezeigt. Vorbefüllte Tage bleiben.
   */
  protected onFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    const host = event.currentTarget as HTMLElement | null;
    if (host && next && host.contains(next)) return; // Fokus bleibt intern

    if (!this.begin() && !this.end() && !this.workTime()) {
      this.editing.set(false);
      this.hasEntry.set(false);
    }
  }
}
