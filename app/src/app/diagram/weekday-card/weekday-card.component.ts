import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CardComponent } from '../../shared/card/card.component';
import { TagComponent } from '../../shared/tag/tag.component';
import { BarChartComponent } from '../bar-chart/bar-chart.component';
import { WeekdayData } from '../diagram.model';

/**
 * Spalte eines Wochentags: Label (+ optionaler Tag), Diagramm-Card, Fusszeile.
 */
@Component({
  selector: 'app-weekday-card',
  imports: [CardComponent, TagComponent, BarChartComponent],
  templateUrl: './weekday-card.component.html',
  styleUrl: './weekday-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeekdayCardComponent {
  readonly day = input.required<WeekdayData>();
}
