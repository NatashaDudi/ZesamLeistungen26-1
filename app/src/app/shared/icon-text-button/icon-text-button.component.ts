import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Wiederverwendbarer Button mit Icon + Text (z. B. "Ansicht").
 * Das Icon wird als projizierter Inhalt übergeben (<svg> via ng-content),
 * damit der Button unabhängig vom konkreten Icon bleibt.
 */
@Component({
  selector: 'app-icon-text-button',
  templateUrl: './icon-text-button.component.html',
  styleUrl: './icon-text-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconTextButtonComponent {
  readonly label = input.required<string>();
  /** Eckenradius in px (Design nutzt 8 für die Toolbar, 4 für Today). */
  readonly radius = input(8);
}
