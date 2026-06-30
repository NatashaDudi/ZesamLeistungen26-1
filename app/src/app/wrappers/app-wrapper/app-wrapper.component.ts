import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ICON_PATHS } from '../icon-paths';

/**
 * Oberste Header-Zeile ("Base Header" im Figma-Export).
 * Bleibt beim Scrollen immer oben sichtbar (position: sticky; top: 0).
 */
@Component({
  selector: 'app-wrapper',
  templateUrl: './app-wrapper.component.html',
  styleUrl: './app-wrapper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppWrapperComponent {
  protected readonly icons = ICON_PATHS;
}
