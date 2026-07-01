import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ICON_PATHS } from '../../wrappers/icon-paths';

/**
 * Trenner mit Linien links/rechts und einem klickbaren Button in der Mitte
 * ("Zukünftige Tage anzeigen"), mit nach oben zeigendem Accordeon-Chevron.
 * Kann deaktiviert werden (z. B. nachdem die zukünftigen Tage geladen wurden).
 */
@Component({
  selector: 'app-month-divider',
  templateUrl: './month-divider.component.html',
  styleUrl: './month-divider.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MonthDividerComponent {
  readonly label = input.required<string>();
  readonly disabled = input(false);
  readonly activated = output<void>();

  protected readonly icons = ICON_PATHS;

  protected onClick(): void {
    if (!this.disabled()) this.activated.emit();
  }
}
