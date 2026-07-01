import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { WorktimeHelperComponent } from '../worktime-helper/worktime-helper.component';
import { AccordionHeaderComponent } from '../../shared/accordion-header/accordion-header.component';
import { SuggestionListComponent } from '../../today/suggestion-list/suggestion-list.component';
import { TagComponent } from '../../shared/tag/tag.component';
import { DayEntry } from '../days.model';
import { ICON_PATHS } from '../../wrappers/icon-paths';

/**
 * Ein Tages-Eintrag: Titel + Card.
 *
 * - `lean = true` (oberster Tag): kein äusseres Akkordeon, Inhalt immer offen.
 *   Arbeitszeit als "Startpunkt Arbeitszeit"-Button (ohne Chevron) + Aktions-
 *   Buttons (Leistung/Pikett/Zuschlag).
 * - `lean = false`: die ganze Card steckt hinter einem "Stunden und Leistungen"-
 *   Akkordeon (default geschlossen). Öffnet man es, erscheint der Inhalt inkl.
 *   Arbeitszeit-Bereich (mit "Arbeitszeit"-Chevron, sobald Zeit erfasst).
 */
@Component({
  selector: 'app-day-entry',
  imports: [
    NgTemplateOutlet,
    WorktimeHelperComponent,
    AccordionHeaderComponent,
    SuggestionListComponent,
    TagComponent,
  ],
  templateUrl: './day-entry.component.html',
  styleUrl: './day-entry.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DayEntryComponent {
  readonly day = input.required<DayEntry>();
  /** Schlanke Variante ohne äusseres Akkordeon (nur oberster Tag). */
  readonly lean = input(false);
  /** Aktuelle Uhrzeit als Beginn-Vorschlag. */
  readonly suggestedStart = input<string>('');

  protected readonly icons = ICON_PATHS;

  /** Zustand des äusseren "Stunden und Leistungen"-Akkordeons. Default: zu. */
  protected readonly open = signal(false);

  protected toggleOpen(): void {
    this.open.update((v) => !v);
  }
}
