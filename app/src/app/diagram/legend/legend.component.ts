import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { LegendItemComponent } from './legend-item/legend-item.component';
import { IconTextButtonComponent } from '../../shared/icon-text-button/icon-text-button.component';
import {
  SegmentedControlComponent,
  SegmentOption,
} from '../../shared/segmented-control/segmented-control.component';
import { CategoryKey } from '../diagram.model';
import { ICON_PATHS } from '../../wrappers/icon-paths';

/**
 * Legende + Ansicht-Steuerung unter dem Diagramm.
 */
@Component({
  selector: 'app-legend',
  imports: [LegendItemComponent, IconTextButtonComponent, SegmentedControlComponent],
  templateUrl: './legend.component.html',
  styleUrl: './legend.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegendComponent {
  protected readonly icons = ICON_PATHS;

  protected readonly categories: CategoryKey[] = [
    'ops',
    'incident',
    'change',
    'projekt',
    'admin',
  ];

  protected readonly viewOptions: SegmentOption[] = [
    { value: 'liste', label: 'Liste' },
    { value: 'kategorien', label: 'Kategorien' },
  ];
  protected readonly view = signal('liste');
}
