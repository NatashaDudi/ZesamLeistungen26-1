import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  signal,
  viewChild,
} from '@angular/core';
import { AppWrapperComponent } from './wrappers/app-wrapper/app-wrapper.component';
import { ToolbarComponent } from './wrappers/toolbar/toolbar.component';
import { FabComponent } from './wrappers/fab/fab.component';
import { DiagramComponent } from './diagram/diagram.component';
import { DayListComponent } from './days/day-list/day-list.component';

@Component({
  selector: 'app-root',
  imports: [
    AppWrapperComponent,
    ToolbarComponent,
    FabComponent,
    DiagramComponent,
    DayListComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  /** Referenz auf die Diagram-Section – deren Unterkante ist die Schwelle. */
  private readonly diagram = viewChild.required('diagram', { read: ElementRef });

  /** Ob die kompakte (sticky) Toolbar sichtbar ist. */
  protected readonly compact = signal(false);

  protected onScroll(event: Event): void {
    const top = (event.target as HTMLElement).scrollTop;
    // Erst wenn man über die ganze Grafik hinausscrollt, erscheint die
    // kompakte Toolbar sticky oben.
    const threshold = this.diagram().nativeElement.offsetHeight;
    this.compact.set(top >= threshold);
  }
}
