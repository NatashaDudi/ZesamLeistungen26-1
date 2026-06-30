import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ICON_PATHS } from '../icon-paths';

/**
 * Floating Action Button ("Heute" mit Pfeil-nach-oben).
 * Fixiert unten rechts (position: fixed), unabhängig vom Scroll-Verhalten.
 */
@Component({
  selector: 'app-fab',
  templateUrl: './fab.component.html',
  styleUrl: './fab.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FabComponent {
  protected readonly icons = ICON_PATHS;
}
