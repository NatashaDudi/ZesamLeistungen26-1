import { ChangeDetectionStrategy, Component } from '@angular/core';

interface SummaryRow {
  label: string;
  value: string;
}

/**
 * Rechte Stunden-Zusammenfassung der Woche (KW-Summe / Aktuell / Ende).
 */
@Component({
  selector: 'app-week-summary',
  templateUrl: './week-summary.component.html',
  styleUrl: './week-summary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeekSummaryComponent {
  // Werte aus dem Design (statisch übernommen).
  protected readonly rows: SummaryRow[] = [
    { label: '40.00h', value: '+0.00h' },
    { label: 'Aktuell', value: '+10.67h' },
    { label: 'Ende 26', value: '-7.05h' },
  ];
}
