import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WeekdayCardComponent } from './weekday-card/weekday-card.component';
import { WeekSummaryComponent } from './week-summary/week-summary.component';
import { LegendComponent } from './legend/legend.component';
import { ToolbarComponent } from '../wrappers/toolbar/toolbar.component';
import { WeekdayData } from './diagram.model';

/**
 * Diagram-Seite: Wochenübersicht mit Balkendiagrammen je Tag, rechter
 * Stunden-Zusammenfassung und darunter der Legende.
 *
 * Die Wochendaten sind aus dem Figma-Export übernommen. Statt 7× dupliziertem
 * Markup werden die Cards datengetrieben gerendert.
 */
@Component({
  selector: 'app-diagram',
  imports: [WeekdayCardComponent, WeekSummaryComponent, LegendComponent, ToolbarComponent],
  templateUrl: './diagram.component.html',
  styleUrl: './diagram.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiagramComponent {
  protected readonly week: WeekdayData[] = [
    {
      label: 'Montag',
      date: '29.06.',
      hours: -0.25,
      footer: '7.75 von 8h',
      bars: [
        { category: 'ops', height: 56 },
        { category: 'incident', height: 24 },
        { category: 'change', height: 24 },
      ],
    },
    {
      label: 'Dienstag',
      date: '30.06.',
      hours: 0,
      tag: 'Pikett',
      footer: '8 von 8h, Bereitschaft 24h',
      bars: [
        { category: 'ops', height: 56 },
        { category: 'change', height: 'fill' },
      ],
    },
    {
      label: 'Mittwoch',
      date: '01.07.',
      hours: -4.75,
      footer: '3.25 von 8h',
      bars: [
        { category: 'ops', height: 32 },
        { category: 'admin', height: 32 },
      ],
    },
    {
      label: 'Donnerstag',
      date: '02.07.',
      hours: -2,
      today: true,
      footer: '6 von 8h',
      bars: [
        { category: 'change', height: 24 },
        { category: 'projekt', height: 50 },
        { category: 'admin', height: 32 },
      ],
    },
    {
      label: 'Freitag',
      date: '03.07.',
      hours: null,
      free: true,
      footer: '0h',
      bars: [],
    },
    {
      label: 'Samstag',
      date: '04.07.',
      hours: null,
      tag: 'Pikett',
      free: true,
      footer: 'Bereitschaft 24h',
      bars: [],
    },
    {
      label: 'Sonntag',
      date: '05.07.',
      hours: null,
      free: true,
      footer: '0h',
      bars: [],
    },
  ];
}
