import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CATEGORIES, CategoryKey } from '../../diagram.model';

/**
 * Ein Legendenelement: Farb-Quadrat + Beschriftung.
 * Farbe und Label stammen aus dem zentralen Farbschema (CATEGORIES).
 */
@Component({
  selector: 'app-legend-item',
  templateUrl: './legend-item.component.html',
  styleUrl: './legend-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegendItemComponent {
  readonly category = input.required<CategoryKey>();

  protected readonly style = computed(() => CATEGORIES[this.category()]);
}
