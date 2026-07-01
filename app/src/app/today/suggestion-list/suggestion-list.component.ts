import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SuggestionChipComponent } from './suggestion-chip/suggestion-chip.component';
import { Suggestion, SUGGESTIONS } from '../today.model';
import { ICON_PATHS } from '../../wrappers/icon-paths';

/**
 * Liste der Vorschlags-Chips inkl. "Mehr laden"-Chip und Filter-Icon.
 */
@Component({
  selector: 'app-suggestion-list',
  imports: [SuggestionChipComponent],
  templateUrl: './suggestion-list.component.html',
  styleUrl: './suggestion-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SuggestionListComponent {
  protected readonly icons = ICON_PATHS;
  protected readonly suggestions: Suggestion[] = SUGGESTIONS;
}
