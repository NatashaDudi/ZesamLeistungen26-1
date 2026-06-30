import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ICON_PATHS } from '../icon-paths';
import { IconTextButtonComponent } from '../../shared/icon-text-button/icon-text-button.component';
import {
  SegmentedControlComponent,
  SegmentOption,
} from '../../shared/segmented-control/segmented-control.component';

/**
 * Toolbar-Zeile unter dem App-Wrapper.
 *
 * Hat zwei Darstellungsvarianten mit identischem Inhalt:
 *  - expanded (`compact = false`): grosser Titel (28px), Layout "Title Today".
 *  - compact  (`compact = true`):  kleiner Titel (16px) + Ansicht/Segmented-Control.
 *
 * Die Komponente ist "dumm": sie kennt keine Scroll-Logik, sondern wird
 * ausschliesslich über das `compact`-Input gesteuert. Den Wechsel beim
 * Scrollen entscheidet der Parent.
 */
@Component({
  selector: 'app-toolbar',
  imports: [NgTemplateOutlet, IconTextButtonComponent, SegmentedControlComponent],
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToolbarComponent {
  /** Steuert die Darstellung: kompakt (true) oder gross (false). */
  readonly compact = input(false);

  protected readonly icons = ICON_PATHS;

  protected readonly viewOptions: SegmentOption[] = [
    { value: 'liste', label: 'Liste' },
    { value: 'kategorien', label: 'Kategorien' },
  ];
  protected readonly view = signal('kategorien');
}
