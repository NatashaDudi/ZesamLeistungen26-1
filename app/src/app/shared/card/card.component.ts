import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Generische weisse Card (abgerundeter Container).
 * Inhalt wird projiziert; Hervorhebung (z. B. "heute") via `highlighted`.
 */
@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.card--highlighted]': 'highlighted()',
  },
})
export class CardComponent {
  /** Grüne Hervorhebung (z. B. der heutige Tag). */
  readonly highlighted = input(false);
}
