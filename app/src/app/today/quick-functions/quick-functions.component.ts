import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconTextButtonComponent } from '../../shared/icon-text-button/icon-text-button.component';
import { ICON_PATHS } from '../../wrappers/icon-paths';

/**
 * Schnellfunktionen-Zeile innerhalb der Today-Card:
 * links der "Startpunkt Arbeitszeit"-Helper, rechts die Aktions-Buttons
 * (Leistung, Pikett, Zuschlag) sowie der Splitbutton "Freier Tag".
 */
@Component({
  selector: 'app-quick-functions',
  imports: [IconTextButtonComponent],
  templateUrl: './quick-functions.component.html',
  styleUrl: './quick-functions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuickFunctionsComponent {
  protected readonly icons = ICON_PATHS;
  protected readonly actions = ['Leistung', 'Pikett', 'Zuschlag'];
}
