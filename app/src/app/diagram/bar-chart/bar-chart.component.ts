import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BarComponent } from './bar/bar.component';
import { WeekdayData, DEFICIT_THRESHOLD_HOURS, DEFICIT_COLOR } from '../diagram.model';

/**
 * Diagramm-Card eines Wochentags: Kopfzeile (Datum + Stunden) und darunter
 * entweder der gestapelte Balken (am Boden ausgerichtet) oder – bei freien
 * Tagen – der Text "Frei".
 */
@Component({
  selector: 'app-bar-chart',
  imports: [BarComponent],
  templateUrl: './bar-chart.component.html',
  styleUrl: './bar-chart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BarChartComponent {
  readonly day = input.required<WeekdayData>();

  /** Formatierter Stundentext, z. B. "-0.25h", "+0h". Leer, wenn kein Wert. */
  protected readonly hoursLabel = computed(() => {
    const h = this.day().hours;
    if (h === null) return '';
    const sign = h < 0 ? '-' : '+';
    return `${sign}${Math.abs(h)}h`;
  });

  /** True, wenn das Defizit die Schwelle erreicht (=> Kopfzeile fett & rot). */
  protected readonly isDeficit = computed(() => {
    const h = this.day().hours;
    return h !== null && h <= -DEFICIT_THRESHOLD_HOURS;
  });

  protected readonly deficitColor = DEFICIT_COLOR;
}
