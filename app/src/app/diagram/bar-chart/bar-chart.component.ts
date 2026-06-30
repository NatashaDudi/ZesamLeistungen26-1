import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BarComponent } from './bar/bar.component';
import { WeekdayData } from '../diagram.model';

/**
 * Diagramm-Card eines Wochentags: Kopfzeile (Datum + Stunden) und darunter
 * entweder der gestapelte Balken oder – bei freien Tagen – der Text "Frei".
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
}
