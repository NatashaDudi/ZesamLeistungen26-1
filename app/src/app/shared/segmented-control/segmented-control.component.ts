import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

export interface SegmentOption {
  /** Eindeutiger Wert des Segments. */
  value: string;
  /** Sichtbare Beschriftung. */
  label: string;
}

/**
 * Wiederverwendbares Segmented Control (z. B. "Liste / Kategorien").
 * Genutzt in Toolbar und Diagram-Legende.
 */
@Component({
  selector: 'app-segmented-control',
  templateUrl: './segmented-control.component.html',
  styleUrl: './segmented-control.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SegmentedControlComponent {
  readonly options = input.required<SegmentOption[]>();
  /** Aktuell aktiver Wert. */
  readonly value = input.required<string>();
  /** Emittiert den neu gewählten Wert. */
  readonly valueChange = output<string>();

  protected select(option: SegmentOption): void {
    if (option.value !== this.value()) {
      this.valueChange.emit(option.value);
    }
  }
}
