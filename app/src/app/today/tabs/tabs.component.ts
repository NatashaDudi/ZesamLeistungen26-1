import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

/**
 * Tab-Leiste innerhalb der Today-Card (Suchen / Zuletzt / Favoriten / …).
 * Der aktive Tab bekommt eine grüne Unterstreichung und fette, grüne Schrift.
 */
@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsComponent {
  protected readonly tabs = ['Suchen', 'Zuletzt', 'Favoriten', 'Kalender', 'Tickets'];
  protected readonly active = signal('Zuletzt');
}
