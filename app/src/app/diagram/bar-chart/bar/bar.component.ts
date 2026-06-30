import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CATEGORIES, CategoryKey } from '../../diagram.model';

/**
 * Ein einzelnes Balkensegment im gestapelten Diagramm.
 * Farbe ergibt sich aus der Kategorie; Eck-Rundung steuert der Parent
 * über `roundTop` / `roundBottom` (abhängig von der Position im Stack).
 */
@Component({
  selector: 'app-bar',
  templateUrl: './bar.component.html',
  styleUrl: './bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.bar--round-top]': 'roundTop()',
    '[class.bar--round-bottom]': 'roundBottom()',
    '[class.bar--fill]': 'fill()',
    '[style.background]': 'style().fill',
    '[style.border-color]': 'style().border',
    '[style.height.px]': 'fill() ? null : height()',
  },
})
export class BarComponent {
  readonly category = input.required<CategoryKey>();
  /** Höhe in px (ignoriert, wenn `fill` true ist). */
  readonly height = input<number>(0);
  /** Nimmt den verbleibenden Platz im Stack ein. */
  readonly fill = input(false);
  readonly roundTop = input(false);
  readonly roundBottom = input(false);

  protected readonly style = computed(() => CATEGORIES[this.category()]);
}
