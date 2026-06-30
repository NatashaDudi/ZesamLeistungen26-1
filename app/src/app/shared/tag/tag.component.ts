import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Pill-förmiger Tag (z. B. "Pikett").
 */
@Component({
  selector: 'app-tag',
  templateUrl: './tag.component.html',
  styleUrl: './tag.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TagComponent {
  readonly label = input.required<string>();
  /** Hintergrundfarbe der Pill. */
  readonly color = input('#750092');
}
