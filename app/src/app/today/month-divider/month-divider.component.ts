import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ICON_PATHS } from '../../wrappers/icon-paths';

/**
 * Trenner mit Linien links/rechts und einem klickbaren Button in der Mitte
 * ("Zukünftige Tage anzeigen"), mit nach unten zeigendem Accordeon-Chevron.
 */
@Component({
  selector: 'app-month-divider',
  templateUrl: './month-divider.component.html',
  styleUrl: './month-divider.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MonthDividerComponent {
  readonly label = input.required<string>();
  protected readonly icons = ICON_PATHS;
}
