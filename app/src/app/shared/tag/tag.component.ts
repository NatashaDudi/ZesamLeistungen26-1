import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Darstellungsvarianten eines Tags. */
export type TagVariant = 'pikett' | 'ferien' | 'ferien-abklaerung' | 'frei';

/**
 * Pill-förmiger Tag (Status neben dem Tagestitel).
 * - pikett: violett gefüllt, weisse Schrift.
 * - ferien: blau gefüllt (angenommen), weisse Schrift.
 * - ferien-abklaerung: weiss mit gestricheltem blauem Rand, blaue Schrift.
 * - frei: hellblau gefüllt, dunkelblaue Schrift (Absenz).
 */
@Component({
  selector: 'app-tag',
  templateUrl: './tag.component.html',
  styleUrl: './tag.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': '"tag--" + variant()',
  },
})
export class TagComponent {
  readonly label = input.required<string>();
  readonly variant = input<TagVariant>('pikett');
}
