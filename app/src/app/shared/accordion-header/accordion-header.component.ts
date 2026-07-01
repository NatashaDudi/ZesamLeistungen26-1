import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ICON_PATHS } from '../../wrappers/icon-paths';

/**
 * Klickbarer Akkordeon-Header: Chevron (auf/zu) + Label.
 * Das Chevron zeigt geschlossen nach unten, geöffnet nach oben.
 */
@Component({
  selector: 'app-accordion-header',
  templateUrl: './accordion-header.component.html',
  styleUrl: './accordion-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccordionHeaderComponent {
  readonly label = input.required<string>();
  readonly open = input(false);
  readonly toggled = output<void>();

  protected readonly icons = ICON_PATHS;
}
