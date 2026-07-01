import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Suggestion } from '../../today.model';
import { ICON_PATHS } from '../../../wrappers/icon-paths';

/**
 * Ein farbiger Vorschlags-Chip: zweizeiliger Text (Code + Titel) und ein
 * "+"-Button zum Hinzufügen. Optionale linke Akzentleiste.
 */
@Component({
  selector: 'app-suggestion-chip',
  templateUrl: './suggestion-chip.component.html',
  styleUrl: './suggestion-chip.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SuggestionChipComponent {
  readonly suggestion = input.required<Suggestion>();
  protected readonly icons = ICON_PATHS;
}
